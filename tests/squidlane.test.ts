// SquidLane, avec un faux serveur (aucun appel réel) : l'accès aux formations, puis les ventes des tunnels payées en une
// fois. Les formes viennent de sa documentation (27/12/2026), pas de messages mesurés. Base en mémoire.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

process.env.RESEND_API_KEY = 're_essai';
process.env.MAIL_FROM = 'Shop <shop@example.com>';
process.env.SITE_URL = 'https://shop.example.com';

import { q, one } from '../src/lib/db';
import { recevoirSquidlane, signerSquidlane, verifierCleSquidlane } from '../src/lib/paiements/squidlane';
import { finaliserSession, passerCommande, verifierCaisse, type Commande, type Visiteur } from '../src/lib/studio/ventes/caisse';
import { offresHorsSquidlane } from '../src/lib/studio/ventes/catalogue';
import { caisseParJeton, type Caisse } from '../src/lib/studio/ventes/jeton';
import { accepterOffre } from '../src/lib/studio/ventes/offre';
import { executerRemboursement, rembourser } from '../src/lib/studio/ventes/remboursements';
import { ecrireReglagesVentes } from '../src/lib/studio/ventes/reglages';
import { recevoirSquidlaneVentes } from '../src/lib/studio/ventes/webhook';

type Objet = Record<string, any>;
const CLE = 'jeton_squidlane_essai_0000', SECRET = 'secret_squidlane_essai';
let n = 0;

class FauxSquidlane {
  commandes = new Map<string, Objet>(); demandes: Objet[] = []; rendus: Objet[] = []; litiges: Objet[] = [];
  lectureSeule = false; prixFixe: number | null = null; panne: string | null = null;
  payer(ref: string): Objet {
    const o = this.commandes.get(ref)!, ttc = o.items[0].amount as number, ht = Math.round((ttc / 1.2) * 100) / 100;
    o.payments.push({ uuid: `pay_t_${++n}`, status: 'succeeded', paid_at: new Date().toISOString(), amount_excl_tax: ht.toFixed(2), amount_incl_tax: ttc.toFixed(2), currency: o.currency, refund_status: null, refunded_amount_excl_tax: null, remaining_refundable_amount_excl_tax: ht.toFixed(2) });
    o.intent_status = 'succeeded'; o.items[0].is_fulfillable = true; o.updated_at = new Date(Date.now() + ++n).toISOString();
    return o;
  }
  rendre(p: Objet, ht?: number) {
    const reste = Number(p.remaining_refundable_amount_excl_tax), x = ht ?? reste;
    if (x > reste + 0.001) return { statut: 422, corps: { success: false, error_code: 'refund_amount_above_remaining' } };
    p.status = 'refunded'; p.refund_status = 'confirmed'; p.refunded_amount_excl_tax = (Number(p.refunded_amount_excl_tax ?? 0) + x).toFixed(2); p.remaining_refundable_amount_excl_tax = (reste - x).toFixed(2);
    return { corps: { success: true, payment: p } };
  }
  repondre(methode: string, chemin: string, corps: Objet, h: Headers): { statut?: number; corps: Objet } {
    if (h.get('authorization') !== `Bearer ${CLE}`) return { statut: 401, corps: { message: 'Unauthenticated.' } };
    const p = chemin.split('/').filter(Boolean);
    if (chemin === '/accounts') return { corps: { success: true, accounts: [] } };
    if (methode === 'POST' && this.lectureSeule) return { statut: 403, corps: { message: 'read only' } };
    if (chemin === '/orders') {
      if (!corps.offer) return { statut: 422, corps: { success: false, error_code: 'offer_validation_failed' } };
      this.demandes.push(corps);
      const uuid = `ordr_t_${++n}`;
      this.commandes.set(uuid, { uuid, intent_status: 'started', mode: corps.mode, currency: corps.currency, external_id: corps.external_id, payments: [], updated_at: new Date().toISOString(),
        items: [{ id: ++n, product_uuid: 'prod_flex', offer_uuid: corps.offer, amount: this.prixFixe ?? corps.amount, is_fulfillable: false }] });
      return { corps: { success: true, order: { uuid, checkout_access_url: `https://www.squidlane.com/checkout/${uuid}?signature=x` } } };
    }
    if (p[0] === 'order') { const o = this.commandes.get(p[1]); return o ? { corps: { success: true, order: structuredClone(o) } } : { statut: 404, corps: {} }; }
    const pay = [...this.commandes.values()].flatMap((o) => o.payments as Objet[]).find((x) => x.uuid === p[1]);
    if (p[2] === 'gateway-data') return { corps: { success: true, disputes: this.litiges } };
    if (p[2] === 'refund' && pay) {
      this.rendus.push({ paiement: p[1], ...corps });
      if (this.panne === 'refusee') return { statut: 502, corps: { success: false, error_code: 'gateway_refund_failed' } };
      const r = this.rendre(pay, corps.amount_excl_tax);
      return this.panne === 'inconnue' ? { statut: 502, corps: { success: false, error_code: 'refund_outcome_unknown' } } : r;
    }
    throw new Error(`Faux SquidLane : ${methode} ${chemin}`);
  }
}
let faux: FauxSquidlane | null = null;
const mails: string[] = [];
globalThis.fetch = (async (entree: string | URL | Request, init?: RequestInit) => {
  const url = new URL(String(entree instanceof Request ? entree.url : entree));
  if (url.hostname === 'api.resend.com') { mails.push(...(JSON.parse(String(init!.body)).to as string[])); return Response.json({ id: randomUUID() }); }
  if (url.hostname === 'www.squidlane.com' && faux) {
    const r = faux.repondre(init?.method ?? 'GET', url.pathname.replace('/api/v1', ''), init?.body ? JSON.parse(String(init.body)) : {}, new Headers(init?.headers));
    return Response.json(r.corps, { status: r.statut ?? 200 });
  }
  throw new Error(`Unexpected request: ${url.href}`);
}) as typeof fetch;

async function avec(fn: (s: FauxSquidlane) => Promise<void>): Promise<void> {
  const s = faux = new FauxSquidlane();
  Object.assign(process.env, { SQUIDLANE_API_KEY: CLE, SQUIDLANE_OFFER: 'offr_t_flexible', SQUIDLANE_WEBHOOK_SECRET: SECRET });
  await ecrireReglagesVentes({ fournisseur: 'squidlane', devise: 'EUR', un_clic_minutes: 60 });
  try { await fn(s); } finally {
    faux = null; delete process.env.SQUIDLANE_API_KEY; delete process.env.SQUIDLANE_OFFER; delete process.env.SQUIDLANE_WEBHOOK_SECRET;
    await ecrireReglagesVentes({ fournisseur: 'test', devise: 'USD', un_clic_minutes: 60 });
  }
}
const signe = (corps: string, secret = SECRET) => new Headers({ 'x-signature-256': signerSquidlane(secret, corps) });
const message = (order: Objet) => JSON.stringify({ event: 'order.updated', order });
const annoncer = (o: Objet) => { const c = message(o); return recevoirSquidlaneVentes(c, signe(c)); };
const espace = (o: Objet, secret = SECRET) => { const c = message(o); return recevoirSquidlane(new Request('http://x/api/paiements/squidlane', { method: 'POST', body: c, headers: signe(c, secret) })); };

// ── L'accès aux formations ──────────────────────────────────────────────────────────────────────────────────
const acces = async (uuid: string) => (await one<Objet>(`select o.*, (select bool_or(is_fulfillable) from order_items i where i.order_uuid = o.uuid) as acces from orders o where uuid = $1`, [uuid]));

test('SquidLane : un abonnement ouvre la formation, se résilie, se ferme ; un vieux message ne la rouvre pas', async () => {
  process.env.SQUIDLANE_WEBHOOK_SECRET = SECRET;
  try {
    await q(`insert into products (slug, title, payment_ref, published) values ('sl', 'SL', 'offr_t_cours', true)`);
    const h = (m: number) => new Date(Date.now() + m * 60_000).toISOString(), fin = new Date(Date.now() + 20 * 86400e3).toISOString().slice(0, 10);
    const o: Objet = { uuid: 'ordr_t_abo', mode: 'subscription', interval: 'month', intent_status: 'started', subscription_status: null, currency: 'EUR', amount_excl_tax: 40, updated_at: h(0), first_paid_at: null,
      customer_order_url: 'https://www.squidlane.com/order/x', billingAddress: { email: 'sl@example.com', firstname: 'Ada', lastname: 'Example' },
      items: [{ id: 7, product_uuid: 'prod_t_cours', offer_uuid: 'offr_t_cours', title: 'SL', is_fulfillable: false }], payments: [] };
    assert.equal((await espace(o, 'mauvais_secret')).statut, 401);
    assert.equal((await espace(o)).corps.gardee, false);
    assert.equal(await acces('sl_ordr_t_abo'), null);
    const paye = { ...o, intent_status: 'succeeded', subscription_status: 'active', current_period_ends_at: fin, first_paid_at: h(1), updated_at: h(1), items: [{ ...o.items[0], is_fulfillable: true }],
      payments: [{ uuid: 'pay_t_abo', status: 'succeeded', paid_at: h(1), amount_excl_tax: '40.00', amount_incl_tax: '48.00', currency: 'EUR' }] };
    assert.equal((await espace(paye)).corps.gardee, true);
    assert.equal((await espace(paye)).corps.doublon, true);
    let c = await acces('sl_ordr_t_abo');
    assert.deepEqual([c!.acces, c!.mode, c!.interval, c!.subscription_status, c!.expires_at, c!.manage_url], [true, 'subscription', 'month', 'active', null, 'https://www.squidlane.com/order/x']);
    assert.equal(mails.filter((m) => m === 'sl@example.com').length, 1);
    await espace({ ...paye, subscription_status: 'canceling', updated_at: h(2) });
    c = await acces('sl_ordr_t_abo');
    assert.deepEqual([c!.acces, new Date(c!.expires_at).toISOString()], [true, `${fin}T23:59:59.000Z`]);
    await espace({ ...paye, subscription_status: 'expired', updated_at: h(3), items: o.items, payments: [{ ...paye.payments[0], status: 'refunded', refunded_amount_excl_tax: '40.00', remaining_refundable_amount_excl_tax: '0.00' }] });
    assert.equal((await acces('sl_ordr_t_abo'))!.acces, false);
    await espace({ ...paye, note: 'late' });
    assert.equal((await acces('sl_ordr_t_abo'))!.acces, false);
  } finally { delete process.env.SQUIDLANE_WEBHOOK_SECRET; }
});

test('SquidLane : avec la clé, la commande est relue ; un accès offert n\'est pas un revenu ; un remboursement partiel laisse l\'accès', () => avec(async (s) => {
  await q(`insert into products (slug, title, payment_ref, published) values ('sl2', 'SL2', 'prod_t_2', true)`);
  const o: Objet = { uuid: 'ordr_t_don', mode: 'one_off', intent_status: 'succeeded', currency: 'EUR', amount_excl_tax: 0, updated_at: new Date().toISOString(), access_granted_at: new Date().toISOString(), first_paid_at: new Date().toISOString(),
    billingAddress: { email: 'don@example.com' }, items: [{ id: 1, product_uuid: 'prod_t_2', offer_uuid: 'offr_x', title: 'SL2', is_fulfillable: true }], payments: [] };
  s.commandes.set('ordr_t_don', o);
  await espace({ ...o, items: [{ ...o.items[0], is_fulfillable: false }] });
  const c = await acces('sl_ordr_t_don');
  assert.deepEqual([c!.acces, c!.first_paid_at, Boolean(c!.access_granted_at)], [true, null, true]);
  const p = { ...o, uuid: 'ordr_t_part', access_granted_at: null, billingAddress: { email: 'part@example.com' }, payments: [{ uuid: 'pay_t_part', status: 'refunded', paid_at: o.updated_at, amount_excl_tax: '100', amount_incl_tax: '120', refunded_amount_excl_tax: '30', remaining_refundable_amount_excl_tax: '70', currency: 'EUR' }] };
  s.commandes.set('ordr_t_part', p); await espace(p);
  assert.equal((await acces('sl_ordr_t_part'))!.acces, true);
  assert.deepEqual((await one(`select status, refunded_amount_excl_tax::int as r from payments where uuid = 'pay_t_part'`)), { status: 'succeeded', r: 30 });
}));

test('SquidLane : la clé collée doit pouvoir écrire', () => avec(async (s) => {
  assert.equal(await verifierCleSquidlane(CLE), null);
  assert.equal(await verifierCleSquidlane('un_autre_jeton_0000000000'), 'SquidLane rejected this token.');
  s.lectureSeule = true;
  assert.match((await verifierCleSquidlane(CLE))!, /read only/);
}));

// ── Les tunnels ─────────────────────────────────────────────────────────────────────────────────────────────
async function prix(cents = 10000, o: { type?: string; cours?: string; devise?: string; nom?: string } = {}): Promise<string> {
  const id = (await one<{ id: string }>(`insert into offers (name, grants) values ($1, $2::text::jsonb) returning id`, [o.nom ?? 'Offer', JSON.stringify(o.cours ? { courses: [o.cours] } : {})]))!.id, type = o.type ?? 'one_time';
  return (await one<{ id: string }>(`insert into prices (offer_id, label, type, amount_cents, currency, interval, interval_count, trial_days, setup_fee_cents) values ($1,'',$2,$3,$4,$5,1,0,0) returning id`, [id, type, cents, o.devise ?? 'EUR', type === 'one_time' ? null : 'month']))!.id;
}
async function tunnel(principal: string, bumps: string[] = [], up?: string): Promise<{ caisse: string; upsell: string }> {
  const nom = `sq${++n}`, f = (await one<{ id: string }>(`insert into funnels (name, slug) values ($1, $1) returning id`, [nom]))!.id;
  const etape = async (kind: string, position: number, publiee = true) => (await one<{ id: string }>(`insert into funnel_steps (funnel_id, kind, name, slug, position, published) values ($1,$2,$2,$2,$3,$4) returning id`, [f, kind, position, publiee]))!.id;
  const caisse = await etape('checkout', 1), upsell = await etape('upsell', 2, Boolean(up)); await etape('thankyou', 3);
  for (const [e, p, role] of [[caisse, principal, 'main'], ...bumps.map((b) => [caisse, b, 'bump']), ...(up ? [[upsell, up, 'main']] : [])]) await q(`insert into step_prices (step_id, price_id, role) values ($1,$2,$3)`, [e, p, role]);
  return { caisse, upsell };
}
const VISITEUR: Visiteur = { contact: null, affilieId: null, touch: null, avant: null };
const bon = (etapeId: string, prixId: string, total: number, bumps: string[] = []): Commande => ({ etapeId, cle: (randomUUID() + randomUUID()).replace(/-/g, '').slice(0, 43), prixId, bumps, code: null, total, email: `sq${++n}@example.com`, prenom: 'Ada', nom: 'Example', adresse: null });
async function commander(c: Commande, v = VISITEUR): Promise<{ caisse: Caisse; ref: string; session: string }> {
  const r = await passerCommande(c, v);
  assert.ok(r.ok, r.ok ? '' : r.erreur);
  const ref = r.url.match(/^https:\/\/www\.squidlane\.com\/checkout\/(ordr_t_\d+)/)![1];
  return { caisse: (await caisseParJeton(r.jeton))!, ref, session: (await one<{ id: string }>(`select id from squidlane_pages where order_ref = $1`, [ref]))!.id };
}
const debits = (saleId: string) => q<Objet>(`select id, amount_cents, refunded_cents, status, provider_ref, dispute_status from charges where sale_id = $1 and status <> 'failed' order by at`, [saleId]);
const ouvert = async (email: string, cours: string) => Boolean(await one(`select 1 from orders o join order_items i on i.order_uuid = o.uuid and i.is_fulfillable where o.email = $1 and i.product_uuid = $2`, [email, `formation:${cours}`]));

test('SquidLane : un paiement avec le bump, une seule livraison, puis l\'offre en un clic sur la carte gardée', () => avec(async (s) => {
  const cours = (await one<{ id: string }>(`insert into products (slug, title) values ('sq-c', 'C') returning id`))!.id;
  const p = await prix(10000, { cours }), b = await prix(1999), u = await prix(5000), m = await tunnel(p, [b], u), c = bon(m.caisse, p, 11999, [b]);
  const { caisse, ref, session } = await commander(c);
  assert.equal((await commander(c)).ref, ref);
  const d = s.demandes[0];
  assert.deepEqual([d.amount, d.currency, d.mode, d.is_tax_incl, d.email, d.billing_email_locked, d.success_url, d.processSavedPaymentMethod], [119.99, 'EUR', 'one_off', true, c.email, true, `https://shop.example.com/paiement/retour?session_id=${session}`, undefined]);
  assert.equal((await finaliserSession(session)).etat, 'ouverte');
  const o = s.payer(ref);
  await Promise.all([finaliserSession(session), annoncer(o), finaliserSession(session)]);
  assert.deepEqual((await debits(caisse.sale_id)).map((x) => x.amount_cents), [11999]);
  assert.ok(await ouvert(c.email, cours));
  const apres = (await one<Caisse>(`select c.*, s.currency, k.email, s.status as statut_vente, false as livraison from checkouts c join sales s on s.id = c.sale_id join contacts k on k.id = s.contact_id where c.id = $1`, [caisse.id]))!;
  const r = await accepterOffre(m.upsell, apres, { prixId: u, montantVu: 5000 });
  assert.ok(r.ok && r.url.startsWith('https://www.squidlane.com/checkout/'));
  assert.deepEqual([s.demandes[1].amount, s.demandes[1].processSavedPaymentMethod, s.demandes[1].savedPaymentMethodFallback], [50, true, 'checkout']);
  await annoncer(s.payer([...s.commandes.keys()].at(-1)!));
  assert.deepEqual((await debits(caisse.sale_id)).map((x) => x.amount_cents), [11999, 5000]);
  assert.equal(s.rendus.length, 0);
}));

test('SquidLane : ni abonnement, ni petite somme, ni autre devise, ni offre à prix fixe', () => avec(async (s) => {
  const mois = await prix(4900, { type: 'subscription', nom: 'Monthly' }), petit = await prix(200, { nom: 'Tiny' }), yen = await prix(9000, { devise: 'CAD', nom: 'Canada' }), bien = await prix(9000, { nom: 'Fine' });
  const essayer = async (p: string, total: number) => { const r = await passerCommande(bon((await tunnel(p)).caisse, p, total), VISITEUR); return r.ok ? 'ok' : r.erreur; };
  assert.match(await essayer(mois, 4900), /can’t be bought here/);
  assert.match(await essayer(petit, 200), /too small/);
  assert.match(await essayer(yen, 9000), /this currency/);
  assert.equal(s.demandes.length, 0);
  s.prixFixe = 5;
  assert.match(await essayer(bien, 9000), /haven’t been charged/);
  const l = await offresHorsSquidlane();
  assert.ok(['Monthly', 'Tiny', 'Canada'].every((x) => l.includes(x)) && !l.includes('Fine'));
}));

test('SquidLane : une page expirée ici puis payée livre la vente ; un second paiement est rendu', () => avec(async (s) => {
  const p = await prix(), m = await tunnel(p), c = bon(m.caisse, p, 10000);
  const un = await commander(c);
  await q(`update squidlane_pages set expires_at = now() - interval '1 minute' where id = $1`, [un.session]);
  await verifierCaisse(un.caisse.id, 1);
  assert.equal((await one<Objet>(`select status from sales where id = $1`, [un.caisse.sale_id]))!.status, 'failed');
  // Le même formulaire repart sur une nouvelle page, puis les deux sont payées.
  const deux = await commander(c);
  assert.notEqual(deux.ref, un.ref);
  await annoncer(s.payer(un.ref));
  assert.equal((await debits(un.caisse.sale_id)).length, 1);
  s.payer(deux.ref);
  assert.equal((await finaliserSession(deux.session)).etat, 'remboursee');
  await annoncer(s.commandes.get(deux.ref)!);
  assert.equal((await debits(un.caisse.sale_id)).length, 1);
  assert.deepEqual(s.rendus.map((r) => r.paiement), [s.commandes.get(deux.ref)!.payments[0].uuid]);
}));

test('SquidLane : remboursements en deux fois, sans jamais rendre deux fois, et ceux faits chez lui', () => avec(async (s) => {
  const p = await prix(), { caisse, ref, session } = await commander(bon((await tunnel(p)).caisse, p, 10000));
  const o = s.payer(ref); await finaliserSession(session);
  const [d] = await debits(caisse.sale_id), ligne = (await one<{ id: string }>(`select id from sale_items where sale_id = $1`, [caisse.sale_id]))!.id;
  s.panne = 'refusee';
  await assert.rejects(rembourser(d.id, [{ sale_item_id: ligne, amount_cents: 3000 }], null, null), /Nothing was refunded/);
  // La réponse est incertaine : SquidLane a rendu l'argent, et la reprise ne le rend pas une seconde fois.
  s.panne = 'inconnue';
  await assert.rejects(rembourser(d.id, [{ sale_item_id: ligne, amount_cents: 3000 }], null, null), /tried again/);
  s.panne = null;
  const envois = s.rendus.length;
  await executerRemboursement((await one<{ id: string }>(`select id from refunds where charge_id = $1 and status = 'pending'`, [d.id]))!.id);
  assert.equal(s.rendus.length, envois);
  assert.equal(s.rendus.at(-1)!.amount_excl_tax, 25);
  await annoncer(o);
  assert.equal((await debits(caisse.sale_id))[0].refunded_cents, 3000);
  s.rendre(o.payments[0], 10); o.updated_at = 'a'; await annoncer(o);
  assert.equal((await debits(caisse.sale_id))[0].refunded_cents, 4200);
  await rembourser(d.id, [{ sale_item_id: ligne, amount_cents: 5800 }], null, null);
  assert.equal(s.rendus.at(-1)!.amount_excl_tax, undefined);
  o.updated_at = 'b'; await annoncer(o);
  const [f] = await debits(caisse.sale_id);
  assert.deepEqual([f.refunded_cents, f.status], [10000, 'refunded']);
}));

test('SquidLane : une contestation ferme l\'accès, gagnée elle le rend', () => avec(async (s) => {
  const cours = (await one<{ id: string }>(`insert into products (slug, title) values ('sq-l', 'L') returning id`))!.id;
  const p = await prix(10000, { cours }), c = bon((await tunnel(p)).caisse, p, 10000), { ref, session } = await commander(c);
  const o = s.payer(ref); await finaliserSession(session);
  assert.ok(await ouvert(c.email, cours));
  o.payments[0].status = 'chargeback'; s.litiges = [{ id: 'disp_1', status: 'OPENED' }]; await annoncer(o);
  assert.ok(!(await ouvert(c.email, cours)));
  o.payments[0].status = 'succeeded'; s.litiges = [{ id: 'disp_1', status: 'WON' }]; await annoncer(o);
  assert.ok(await ouvert(c.email, cours));
}));
