// Les ventes du studio par SquidLane, avec un faux serveur (aucun appel réel) : la page de paiement, l'upsell sur la carte
// utilisée juste avant, une page abandonnée puis payée, un double paiement, les remboursements, les litiges et les
// événements. Base en mémoire.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

process.env.RESEND_API_KEY = 're_essai';
process.env.MAIL_FROM = 'Shop <shop@example.com>';
process.env.SITE_URL = 'https://shop.example.com';

import { q, one } from '../src/lib/db';
import { fournisseur } from '../src/lib/paiements';
import { signerSquidlane } from '../src/lib/paiements/squidlane';
import { finaliserSession, passerCommande, verifierCaisse, type Commande, type Visiteur } from '../src/lib/studio/ventes/caisse';
import { caisseParJeton, type Caisse } from '../src/lib/studio/ventes/jeton';
import { accepterOffre } from '../src/lib/studio/ventes/offre';
import { executerRemboursement, rembourser } from '../src/lib/studio/ventes/remboursements';
import { lignesDuDebit } from '../src/lib/studio/ventes/lignes';
import { cleSquidlane, ecrireReglagesVentes } from '../src/lib/studio/ventes/reglages';
import { recevoirSquidlaneVentes } from '../src/lib/studio/ventes/webhook';
import { verifierCleSquidlane, verifierOffreSquidlane } from '../src/lib/studio/ventes/fournisseurs/squidlane-api';

type Objet = Record<string, unknown>;
interface Paiement { uuid: string; status: string; amount_excl_tax: string; amount_tax: string; amount_incl_tax: string; currency: string; refunded_amount_excl_tax: string | null; refunded_amount_incl_tax: string | null }
interface Ordre { uuid: string; intent_status: string | null; allowed_installment_count: number | null; metadata: Objet; payments: Paiement[]; envoi: Objet }
const CLE = '12|cleSquidlaneEssai0000000000', LECTURE = '13|cleQuiNeFaitQueLire00000000', OFFRE = 'offr_fve_Essai1', SECRET = 'secret-des-evenements-1234';
let compteur = 0;

class FauxSquidlane {
  ordres: Ordre[] = []; envois: { chemin: string; corps: Objet }[] = [];
  /** La réponse du prochain remboursement se perd, alors que SquidLane l'a fait. */
  perdre = false;
  /** Le refus du prochain remboursement. */
  refus: { statut: number; code: string } | null = null;
  fois: number | null = null;
  repondre(methode: string, chemin: string, corps: Objet, h: Headers): { statut?: number; corps: unknown } {
    const non = (statut: number, error_code: string | null, message = 'No.') => ({ statut, corps: { success: false, message, error_code } });
    const cle = h.get('authorization')?.replace('Bearer ', '');
    if (cle !== CLE && cle !== LECTURE) return non(401, null, 'Unauthenticated.');
    const p = chemin.split('/').filter(Boolean);
    if (methode === 'GET' && p[0] === 'order') { const o = this.ordres.find((x) => x.uuid === p[1]); return o ? { corps: { success: true, order: { ...o, envoi: undefined } } } : non(404, null); }
    if (cle === LECTURE) return non(403, null, 'Invalid ability provided.');
    this.envois.push({ chemin, corps });
    if (chemin === '/orders') {
      if (corps.offer === 'offr_sta_Fixe') return non(422, 'bump_not_found');
      if (corps.offer === 'offr_fve_Attente') return non(422, 'lane_not_verified');
      if (corps.offer !== OFFRE) return non(404, null, 'Offer not found or inactive');
      if (typeof corps.amount !== 'number' || corps.amount < 1 || !['EUR', 'USD', 'GBP'].includes(String(corps.currency)) || corps.is_tax_incl !== true || corps.mode !== 'one_off') return non(422, 'offer_validation_failed');
      const o: Ordre = { uuid: `ordr_abc_${String(++compteur).padStart(6, 'x')}`, intent_status: null, allowed_installment_count: this.fois, metadata: corps.metadata as Objet, payments: [], envoi: corps };
      this.ordres.push(o);
      return { corps: { success: true, order: { uuid: o.uuid, checkout_access_url: `https://www.squidlane.com/checkout/${o.uuid}?signature=x`, embed_url: 'https://www.squidlane.com/x' } } };
    }
    if (p[0] === 'payment' && p[2] === 'refund') {
      const x = this.ordres.flatMap((o) => o.payments).find((y) => y.uuid === p[1])!;
      if (this.refus) { const r = this.refus; this.refus = null; return non(r.statut, r.code); }
      this.rendre(x, corps.amount_excl_tax as number | undefined);
      if (this.perdre) { this.perdre = false; throw new TypeError('fetch failed'); }
      return { corps: { success: true, payment: x } };
    }
    throw new Error(`Faux SquidLane : ${methode} ${chemin}`);
  }
  rendre(x: Paiement, hors?: number) {
    const deja = Number(x.refunded_amount_excl_tax ?? 0), total = deja + (hors ?? Number(x.amount_excl_tax) - deja);
    assert.ok(total <= Number(x.amount_excl_tax) + 0.001, 'refunded more than the payment');
    x.refunded_amount_excl_tax = total.toFixed(2);
    x.refunded_amount_incl_tax = (total * (Number(x.amount_incl_tax) / Number(x.amount_excl_tax))).toFixed(2);
    x.status = 'refunded';
  }
  /** L'acheteur paie la page, avec 20 % de taxe comprise dans le prix. */
  payer(o: Ordre, montant = Number(o.envoi.amount)) {
    const hors = montant / 1.2;
    o.intent_status = 'succeeded';
    o.payments.push({ uuid: `pay_abc_${++compteur}`, status: 'succeeded', amount_excl_tax: hors.toFixed(2), amount_tax: (montant - hors).toFixed(2), amount_incl_tax: montant.toFixed(2), currency: String(o.envoi.currency), refunded_amount_excl_tax: null, refunded_amount_incl_tax: null });
  }
  get dernier() { return this.ordres[this.ordres.length - 1]; }
}

let faux: FauxSquidlane | null = null;
globalThis.fetch = (async (entree: string | URL | Request, init?: RequestInit) => {
  const url = new URL(String(entree instanceof Request ? entree.url : entree));
  if (url.hostname === 'api.resend.com') return Response.json({ id: `mail_${randomUUID()}` });
  if (url.hostname === 'www.squidlane.com' && faux) {
    const r = faux.repondre(init?.method ?? 'GET', url.pathname.replace('/api/v1', ''), init?.body ? (JSON.parse(String(init.body)) as Objet) : {}, new Headers(init?.headers));
    return Response.json(r.corps, { status: r.statut ?? 200 });
  }
  throw new Error(`Unexpected request: ${url.href}`);
}) as typeof fetch;

async function avec(fn: (s: FauxSquidlane) => Promise<void>): Promise<void> {
  const s = faux = new FauxSquidlane();
  Object.assign(process.env, { SQUIDLANE_API_KEY: CLE, SQUIDLANE_OFFER: OFFRE, SQUIDLANE_WEBHOOK_SECRET: SECRET });
  await ecrireReglagesVentes({ fournisseur: 'squidlane', devise: 'EUR', un_clic_minutes: 60 });
  try { await fn(s); } finally {
    faux = null;
    for (const k of ['SQUIDLANE_API_KEY', 'SQUIDLANE_OFFER', 'SQUIDLANE_WEBHOOK_SECRET']) delete process.env[k];
    await ecrireReglagesVentes({ fournisseur: 'test', devise: 'USD', un_clic_minutes: 60 });
  }
}

// ── De quoi vendre ──────────────────────────────────────────────────────────────────────────────────────────
const cours = async () => (await one<{ id: string }>(`insert into products (slug, title) values ($1, 'Course') returning id`, [`sl-${++compteur}`]))!.id;
async function prix(o: { cents?: number; type?: string; cours?: string; nom?: string; devise?: string } = {}): Promise<string> {
  const id = (await one<{ id: string }>(`insert into offers (name, grants) values ($1, $2::text::jsonb) returning id`, [o.nom ?? 'Offer', JSON.stringify(o.cours ? { courses: [o.cours] } : {})]))!.id;
  const type = o.type ?? 'one_time';
  return (await one<{ id: string }>(`insert into prices (offer_id, label, type, amount_cents, currency, interval, interval_count, trial_days, setup_fee_cents) values ($1,'',$2,$3,$4,$5,1,0,0) returning id`,
    [id, type, o.cents ?? 10000, o.devise ?? 'EUR', type === 'one_time' ? null : 'month']))!.id;
}
interface Monde { caisse: string; upsell: string }
async function tunnel(principal: string, bumps: string[] = [], up?: string): Promise<Monde> {
  const n = ++compteur;
  const f = (await one<{ id: string }>(`insert into funnels (name, slug) values ($1, $1) returning id`, [`sl${n}`]))!.id;
  const etape = async (kind: string, position: number, publiee = true) => (await one<{ id: string }>(`insert into funnel_steps (funnel_id, kind, name, slug, position, published) values ($1,$2,$2,$2,$3,$4) returning id`, [f, kind, position, publiee]))!.id;
  const caisse = await etape('checkout', 1), upsell = await etape('upsell', 2, Boolean(up));
  await etape('thankyou', 3);
  await q(`insert into step_prices (step_id, price_id, role) values ($1,$2,'main')`, [caisse, principal]);
  for (const b of bumps) await q(`insert into step_prices (step_id, price_id, role) values ($1,$2,'bump')`, [caisse, b]);
  if (up) await q(`insert into step_prices (step_id, price_id, role) values ($1,$2,'main')`, [upsell, up]);
  return { caisse, upsell };
}
const VISITEUR: Visiteur = { contact: null, affilieId: null, touch: null, avant: null };
const bon = (m: Monde, prixId: string, total: number, bumps: string[] = []): Commande => ({ etapeId: m.caisse, cle: (randomUUID() + randomUUID()).replace(/-/g, '').slice(0, 43), prixId, bumps, code: null, total, email: `sl${++compteur}@example.com`, prenom: 'Ada', nom: 'Example', adresse: null });
const pageDe = (o: Ordre) => String(o.metadata.page);
async function commander(s: FauxSquidlane, c: Commande): Promise<{ caisse: Caisse; ordre: Ordre; page: string }> {
  const r = await passerCommande(c, VISITEUR);
  assert.ok(r.ok, r.ok ? '' : r.erreur);
  const ordre = s.dernier;
  assert.equal(r.url, `https://www.squidlane.com/checkout/${ordre.uuid}?signature=x`);
  return { caisse: (await caisseParJeton(r.jeton))!, ordre, page: pageDe(ordre) };
}
const relire = async (c: Caisse): Promise<Caisse> => ({ ...c, ...(await one<Caisse>(`select c.customer_ref, c.payment_method_ref, c.status, c.one_click_until, s.status as statut_vente from checkouts c join sales s on s.id = c.sale_id where c.id = $1`, [c.id]))! });
const debits = (saleId: string) => q<{ id: string; amount_cents: number; refunded_cents: number; status: string; kind: string; provider_ref: string; dispute_status: string | null; failure: string | null }>(`select id, amount_cents, refunded_cents, status, kind, provider_ref, dispute_status, failure from charges where sale_id = $1 order by at`, [saleId]);
const reussis = async (saleId: string) => (await debits(saleId)).filter((d) => d.status !== 'failed').map((d) => d.amount_cents);
const ouvert = async (email: string, coursId: string) => Boolean(await one(`select 1 from orders o join order_items i on i.order_uuid = o.uuid and i.is_fulfillable where o.email = $1 and i.product_uuid = $2 and o.provider = 'studio'`, [email, `formation:${coursId}`]));
const evenement = (o: Ordre, secret = SECRET) => { const corps = JSON.stringify({ event: 'order.updated', order: { ...o, envoi: undefined } }); return recevoirSquidlaneVentes(corps, signerSquidlane(corps, secret)); };

// ── Les réglages ────────────────────────────────────────────────────────────────────────────────────────────
test('SquidLane : le jeton et l\'offre sont vérifiés sans rien créer', () => avec(async (s) => {
  assert.equal(await verifierCleSquidlane(CLE), null);
  assert.match((await verifierCleSquidlane(LECTURE))!, /full access/);
  assert.match((await verifierCleSquidlane('99|inconnue'))!, /rejected/);
  assert.equal(await verifierOffreSquidlane(OFFRE), null);
  assert.match((await verifierOffreSquidlane('offr_sta_Fixe'))!, /flexible/);
  assert.match((await verifierOffreSquidlane('offr_fve_Attente'))!, /isn’t verified/);
  assert.match((await verifierOffreSquidlane('offr_fve_Autre'))!, /doesn’t know/);
  assert.equal(s.ordres.length, 0);
  // Jeton et offre collés ensemble : l'offre se vérifie avec le jeton qui n'est pas encore enregistré.
  delete process.env.SQUIDLANE_API_KEY;
  assert.equal(await cleSquidlane(), null);
  const champ = fournisseur('squidlane')!.reglages.find((r) => r.nom === 'SQUIDLANE_OFFER')!;
  assert.match((await champ.verifier!(OFFRE, {}))!, /Paste your SquidLane API token/);
  assert.equal(await champ.verifier!(OFFRE, { SQUIDLANE_API_KEY: CLE }), null);
}));

// ── Le bon de commande ──────────────────────────────────────────────────────────────────────────────────────
test('SquidLane : une commande avec le bump, un seul débit, une seule livraison', () => avec(async (s) => {
  const c1 = await cours(), p = await prix({ cours: c1, nom: 'Course' }), b = await prix({ cents: 1999 });
  const m = await tunnel(p, [b]), c = bon(m, p, 11999, [b]);
  const { caisse, ordre, page } = await commander(s, c);
  const e = ordre.envoi;
  assert.deepEqual([e.amount, e.currency, e.is_tax_incl, e.mode, e.email, e.firstname, e.title], [119.99, 'EUR', true, 'one_off', c.email, 'Ada', 'Course + 1 more']);
  assert.equal(e.success_url, `https://shop.example.com/paiement/retour?session_id=${page}`);
  assert.equal(e.processSavedPaymentMethod, undefined);
  // Le même formulaire renvoyé rend la même page.
  assert.equal((await commander(s, c)).page, page);
  assert.equal(s.ordres.length, 1);
  assert.equal((await finaliserSession(page)).etat, 'ouverte');
  ordre.intent_status = 'processing';
  assert.equal((await finaliserSession(page)).etat, 'en_cours');
  s.payer(ordre);
  await Promise.all([finaliserSession(page), evenement(ordre), finaliserSession(page)]);
  await evenement(ordre);
  const d = await debits(caisse.sale_id);
  assert.deepEqual(d.map((x) => [x.amount_cents, x.status, x.provider_ref]), [[11999, 'succeeded', ordre.uuid]]);
  assert.deepEqual((await lignesDuDebit(d[0].id)).map((l) => l.amount_cents), [10000, 1999]);
  assert.ok(await ouvert(c.email, c1));
  // Rien à vendre ensuite : la carte n'est pas proposée pour autre chose.
  assert.equal((await relire(caisse)).payment_method_ref, null);
}));

test('SquidLane : un montant différent ne livre rien', () => avec(async (s) => {
  const p = await prix(), { caisse, ordre, page } = await commander(s, bon(await tunnel(p), p, 10000));
  s.payer(ordre, 95);
  await assert.rejects(finaliserSession(page), /9500 received, 10000 expected/);
  assert.deepEqual(await reussis(caisse.sale_id), []);
}));

test('SquidLane : ni abonnement, ni devise inconnue, ni offre en plusieurs fois', () => avec(async (s) => {
  const refuse = async (prixId: string, cents: number, motif: RegExp) => { const r = await passerCommande(bon(await tunnel(prixId), prixId, cents), VISITEUR); assert.ok(!r.ok && motif.test(r.erreur), JSON.stringify(r)); };
  await refuse(await prix({ type: 'subscription', cents: 4900 }), 4900, /can’t be ordered right now/);
  await refuse(await prix({ devise: 'CAD' }), 10000, /in this currency/);
  assert.equal(s.ordres.length, 0);
  s.fois = 3;
  await refuse(await prix(), 10000, /isn’t taking orders yet/);
  s.fois = null;
  // Le même bon de commande marche une fois l'offre corrigée.
  const p = await prix();
  await commander(s, bon(await tunnel(p), p, 10000));
}));

// ── L'upsell ────────────────────────────────────────────────────────────────────────────────────────────────
test('SquidLane : l\'upsell part sur la carte gardée, ou sur une autre si l\'acheteur le demande', () => avec(async (s) => {
  const p = await prix(), u = await prix({ cents: 5000, nom: 'More' }), m = await tunnel(p, [], u);
  const acheter = async () => { const a = await commander(s, bon(m, p, 10000)); s.payer(a.ordre); await finaliserSession(a.page); return relire(a.caisse); };
  const c = await acheter();
  assert.ok(c.customer_ref && c.payment_method_ref);
  const r = await accepterOffre(m.upsell, c, { prixId: u, montantVu: 5000 });
  assert.ok(r.ok && r.url.startsWith('https://www.squidlane.com/checkout/'));
  const o = s.dernier;
  assert.deepEqual([o.envoi.amount, o.envoi.title, o.envoi.processSavedPaymentMethod], [50, 'More', true]);
  // Un second clic retombe sur la même page.
  const encore = await accepterOffre(m.upsell, c, { prixId: u, montantVu: 5000 });
  assert.deepEqual(encore, r);
  s.payer(o);
  const fini = await finaliserSession(pageDe(o));
  assert.deepEqual([fini.etat, Boolean(fini.ligneId)], ['payee', true]);
  assert.deepEqual(await reussis(c.sale_id), [10000, 5000]);

  const autre = await acheter();
  assert.ok((await accepterOffre(m.upsell, autre, { prixId: u, montantVu: 5000, autreCarte: true })).ok);
  assert.equal(s.dernier.envoi.processSavedPaymentMethod, undefined);
}));

// ── Les pages abandonnées ───────────────────────────────────────────────────────────────────────────────────
test('SquidLane : page abandonnée, la place se rend ; payée ensuite, la vente est livrée', () => avec(async (s) => {
  const c1 = await cours(), p = await prix({ cours: c1 }), c = bon(await tunnel(p), p, 10000);
  const { caisse, ordre, page } = await commander(s, c);
  await verifierCaisse(caisse.id, 1);
  const statut = async () => (await one<{ status: string }>(`select status from sales where id = $1`, [caisse.sale_id]))!.status;
  assert.equal(await statut(), 'failed');
  assert.equal((await finaliserSession(page)).etat, 'expiree');
  s.payer(ordre);
  const r = await finaliserSession(page);
  assert.deepEqual([r.etat, r.saleId], ['payee', caisse.sale_id]);
  assert.equal(await statut(), 'paid');
  assert.ok(await ouvert(c.email, c1));
  await evenement(ordre);
  assert.deepEqual(await reussis(caisse.sale_id), [10000]);
}));

test('SquidLane : deux pages payées pour la même commande, le second paiement se voit sur la vente', () => avec(async (s) => {
  const p = await prix(), c = bon(await tunnel(p), p, 10000);
  for (const dansLOrdre of [true, false]) {
    const d = { ...c, cle: bon({ caisse: '', upsell: '' }, p, 0).cle };
    const a = await commander(s, d);
    await verifierCaisse(a.caisse.id, 1);
    const b = await commander(s, d);
    assert.equal(b.caisse.sale_id, a.caisse.sale_id);
    assert.notEqual(b.page, a.page);
    const [x, y] = dansLOrdre ? [b, a] : [a, b];
    s.payer(x.ordre); await evenement(x.ordre);
    s.payer(y.ordre); await evenement(y.ordre); await finaliserSession(y.page);
    const l = await debits(a.caisse.sale_id);
    assert.deepEqual(l.map((z) => [z.provider_ref, z.status]).sort(), [[x.ordre.uuid, 'succeeded'], [y.ordre.uuid, 'failed']].sort());
    assert.match(l.find((z) => z.status === 'failed')!.failure!, /Refund it in SquidLane/);
  }
}));

// ── Remboursements et litiges ───────────────────────────────────────────────────────────────────────────────
async function vendue(s: FauxSquidlane) {
  const c1 = await cours(), p = await prix({ cours: c1 }), c = bon(await tunnel(p), p, 10000);
  const a = await commander(s, c);
  s.payer(a.ordre); await finaliserSession(a.page);
  const d = (await debits(a.caisse.sale_id))[0], ligne = (await one<{ sale_item_id: string }>(`select sale_item_id from charge_items where charge_id = $1`, [d.id]))!.sale_item_id;
  return { ...a, c, c1, d, rendre: (cents: number) => rembourser(d.id, [{ sale_item_id: ligne, amount_cents: cents }], null, null), etat: async () => (await debits(a.caisse.sale_id))[0] };
}
test('SquidLane : remboursement partiel puis total, sans jamais rendre deux fois', () => avec(async (s) => {
  const v = await vendue(s);
  await v.rendre(3000);
  assert.equal(s.envois.filter((e) => e.chemin.endsWith('/refund')).at(-1)!.corps.amount_excl_tax, 25);
  assert.equal(v.ordre.payments[0].refunded_amount_incl_tax, '30.00');
  await evenement(v.ordre);
  assert.deepEqual([(await v.etat()).refunded_cents, (await v.etat()).status], [3000, 'partially_refunded']);
  assert.ok(await ouvert(v.c.email, v.c1));

  // La réponse se perd : la reprise voit que SquidLane l'a fait, et ne le redemande pas.
  s.perdre = true;
  await assert.rejects(v.rendre(2000), /tried again in a minute/);
  const envois = s.envois.length;
  const enAttente = (await one<{ id: string }>(`select id from refunds where status = 'pending' and charge_id = $1`, [v.d.id]))!;
  await executerRemboursement(enAttente.id);
  assert.equal(s.envois.length, envois);
  assert.equal((await v.etat()).refunded_cents, 5000);

  await v.rendre(5000);
  assert.equal(s.envois.at(-1)!.corps.amount_excl_tax, undefined);
  assert.equal((await v.etat()).status, 'refunded');
  assert.equal(await ouvert(v.c.email, v.c1), false);
  await evenement(v.ordre);
  assert.equal((await v.etat()).refunded_cents, 10000);
}));

test('SquidLane : un remboursement refusé ne change rien, un remboursement fait chez lui arrive ici', () => avec(async (s) => {
  const v = await vendue(s);
  s.refus = { statut: 422, code: 'not_refundable' };
  await assert.rejects(v.rendre(3000), /refused this refund/);
  assert.equal((await v.etat()).refunded_cents, 0);
  s.rendre(v.ordre.payments[0], 25);
  await evenement(v.ordre); await evenement(v.ordre);
  assert.equal((await v.etat()).refunded_cents, 3000);
  // Le suivant, d'ici, part bien : celui fait là-bas n'est pas pris pour le nôtre.
  await v.rendre(3000);
  assert.equal(v.ordre.payments[0].refunded_amount_incl_tax, '60.00');
  assert.equal((await v.etat()).refunded_cents, 6000);
}));

test('SquidLane : un litige ferme l\'accès, un litige gagné le rend', () => avec(async (s) => {
  const v = await vendue(s);
  v.ordre.payments[0].status = 'chargeback';
  await evenement(v.ordre);
  assert.equal((await v.etat()).dispute_status, 'open');
  assert.equal(await ouvert(v.c.email, v.c1), false);
  v.ordre.payments[0].status = 'succeeded';
  await evenement(v.ordre);
  assert.equal((await v.etat()).dispute_status, 'won');
  assert.ok(await ouvert(v.c.email, v.c1));
}));

// ── Les événements ──────────────────────────────────────────────────────────────────────────────────────────
test('SquidLane : seul un événement signé compte, et l\'état se relit toujours chez lui', () => avec(async (s) => {
  const p = await prix(), { caisse, ordre } = await commander(s, bon(await tunnel(p), p, 10000));
  assert.equal(await evenement(ordre, 'un-autre-secret-0000'), null);
  assert.equal(await recevoirSquidlaneVentes('{}', null), null);
  // Le corps dit « payé », SquidLane non : rien n'est livré.
  const menti = structuredClone(ordre);
  s.payer(menti);
  assert.equal((await evenement(menti))!.statut, 200);
  assert.deepEqual(await reussis(caisse.sale_id), []);
  // Une commande passée ailleurs avec le même compte.
  const r = await evenement({ ...ordre, uuid: 'ordr_abc_ailleurs', metadata: {} });
  assert.deepEqual(r, { statut: 200, corps: { recu: true, ignore: true } });
}));
