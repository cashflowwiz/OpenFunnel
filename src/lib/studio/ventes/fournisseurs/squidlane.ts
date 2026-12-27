// Les ventes du studio par SquidLane : les achats payés en une fois, bumps et offres en un clic compris.
//
// - Une commande SquidLane par passage en caisse, au montant du récapitulatif, sur l'offre « flexible » notée dans les
//   réglages : les prix restent ici. L'acheteur paie sur la page de SquidLane, puis revient.
// - Offre en un clic : SquidLane ne débite jamais une carte sans l'acheteur. Une seconde commande l'envoie chez SquidLane,
//   qui débite la carte du premier achat (même navigateur, dans les deux heures) après l'accord de sa banque, ou lui
//   montre le formulaire de carte.
// - Ni abonnement ni paiement en plusieurs fois : le studio ne pourrait pas débiter les échéances.
// - SquidLane ne sait pas fermer une commande impayée : sa page reste payable sept jours. Une page fermée ici puis payée
//   quand même est reprise par ../caisse.ts (paiementTardif) : la vente, ou un remboursement si elle a déjà été payée.
import 'server-only';
import { randomBytes } from 'node:crypto';
import { siteUrl } from '../../../config';
import { one, q } from '../../../db';
import { lireReglage } from '../../../reglages';
import { ErreurSquidlane, lireCommandeSquidlane, nb, objets, squidlaneApi, txt, estObj, type Obj } from '../../../paiements/squidlane';
import { cleSquidlane } from '../reglages';
import { FERME } from './essai';
import { ErreurVente, type FournisseurVentes, type LigneAPayer, type SessionLue } from './types';

export const DEVISES_SQUIDLANE = ['EUR', 'USD', 'GBP'];
export const MIN_SQUIDLANE = 300;
const MAX = 5_000_000;
const CARTE_GARDEE = 'saved';
const cents = (v: unknown): number => Math.round((nb(v) ?? 0) * 100);

export interface PageSquidlane {
  id: string; sale_id: string; sale_item_id: string | null; amount_cents: number; currency: string; contenu: string;
  order_ref: string | null; url: string | null; payment_ref: string | null; ferme: boolean; expire: boolean;
}
const PAGE = `select id, sale_id, sale_item_id, amount_cents, currency, contenu, order_ref, url, payment_ref, closed_at is not null as ferme, expires_at <= now() as expire from squidlane_pages`;
export const estPageSquidlane = (v: unknown): v is string => typeof v === 'string' && /^sq_[A-Za-z0-9_-]{32}$/.test(v);
export const lirePageSquidlane = async (id: unknown): Promise<PageSquidlane | null> => (estPageSquidlane(id) ? one<PageSquidlane>(`${PAGE} where id = $1`, [id]) : null);

/** Ce qu'une page fait payer, ligne par ligne : dit si la vente a changé depuis qu'elle s'est ouverte. */
export async function contenuDe(venteId: string, ligneId: string | null): Promise<string> {
  const r = await one<{ c: string | null }>(
    `select string_agg(price_id::text || ':' || (amount_cents - discount_cents), ',' order by price_id::text) as c from sale_items
     where sale_id = $1 and case when $2::uuid is null then role in ('main','bump') else id = $2::uuid end`, [venteId, ligneId]);
  return r?.c ?? '';
}

async function ouvrirPage(d: { cle: string; venteId: string; ligneId?: string; lignes: LigneAPayer[]; total: number; devise: string; email: string; retour: string; expire: Date; carteGardee: boolean }): Promise<{ url: string; session: string }> {
  if (!(await cleSquidlane())) throw new ErreurVente(FERME);
  if (!DEVISES_SQUIDLANE.includes(d.devise)) throw new ErreurVente('This order can’t be paid in this currency. You haven’t been charged.');
  if (d.total < MIN_SQUIDLANE) throw new ErreurVente('This amount is too small to be paid by card. You haven’t been charged.');
  if (d.total > MAX) throw new ErreurVente('This amount is too large to be paid by card here. You haven’t been charged.');
  await q(`insert into squidlane_pages (id, cle, sale_id, sale_item_id, amount_cents, currency, contenu, expires_at) values ($1,$2,$3,$4,$5,$6,$7,$8) on conflict (cle) do nothing`,
    [`sq_${randomBytes(24).toString('base64url')}`, d.cle, d.venteId, d.ligneId ?? null, d.total, d.devise, await contenuDe(d.venteId, d.ligneId ?? null), d.expire.toISOString()]);
  const p = (await one<PageSquidlane>(`${PAGE} where cle = $1`, [d.cle]))!;
  if (p.url) return { url: p.url, session: p.id };

  const a = (await one<Record<string, string | null>>(
    `select coalesce(c.buyer->>'first_name', k.first_name) as prenom, coalesce(c.buyer->>'last_name', k.last_name) as nom, s.shipping->>'line1' as line1, s.shipping->>'line2' as line2,
       s.shipping->>'city' as city, s.shipping->>'zip' as zip, s.shipping->>'state' as state, s.shipping->>'country' as country
     from sales s join contacts k on k.id = s.contact_id left join checkouts c on c.sale_id = s.id where s.id = $1`, [d.venteId])) ?? {};
  const acheteur = Object.fromEntries(Object.entries({ firstname: a.prenom, lastname: a.nom, line1: a.line1, line2: a.line2, city: a.city, postal_code: a.zip, state: a.state, country: a.country }).filter(([, v]) => v));
  const payees = d.lignes.filter((l) => l.montant_cents > 0), titre = payees[0]?.titre ?? 'Order';
  let r: Obj;
  try {
    r = await squidlaneApi('/orders', { corps: {
      offer: await lireReglage('SQUIDLANE_OFFER'), amount: d.total / 100, currency: d.devise, is_tax_incl: true, mode: 'one_off', quantity: 1,
      title: payees.length > 1 ? `${titre.slice(0, 80)} + ${payees.length - 1} more` : titre.slice(0, 100), description: payees.map((l) => l.titre).join(', ').slice(0, 250),
      email: d.email, billing_email_locked: true, ...acheteur, external_id: p.id, metadata: { sale: d.venteId },
      success_url: `${siteUrl()}/paiement/retour?session_id=${p.id}`, cancel_url: d.retour.startsWith('/') ? `${siteUrl()}${d.retour}` : d.retour,
      ...(d.carteGardee ? { processSavedPaymentMethod: true, savedPaymentMethodFallback: 'checkout' } : {}),
    } });
  } catch (e) {
    if (e instanceof ErreurSquidlane && e.statut < 500) console.error('[ventes squidlane]', e.message);
    throw e;
  }
  const o = estObj(r.order) ? r.order : {}, ref = txt(o.uuid), url = txt(o.checkout_access_url);
  if (!ref || !url || new URL(url).protocol !== 'https:') throw new Error('SquidLane returned no payment page.');
  // Une offre « statique » collée dans les réglages garderait son propre prix : l'acheteur ne paie que le montant affiché ici.
  const lue = await lireCommandeSquidlane(ref);
  const prix = objets(lue.items).reduce((s, i) => s + cents(i.amount), 0);
  if (Math.abs(prix - d.total) > 1 || txt(lue.currency)?.toUpperCase() !== d.devise || lue.mode !== 'one_off') {
    throw new Error(`SquidLane order ${ref}: ${prix} ${txt(lue.currency)} instead of ${d.total} ${d.devise}. The offer in Sales › Payments › SquidLane must be a flexible one.`);
  }
  await q(`update squidlane_pages set order_ref = $2, url = $3 where id = $1`, [p.id, ref, url]);
  return { url, session: p.id };
}

const PAYES = new Set(['succeeded', 'refunded', 'chargeback']);
const paiementDe = (o: Obj): Obj | null => objets(o.payments).find((p) => PAYES.has(txt(p.status) ?? '') && txt(p.uuid)) ?? null;

export async function lirePage(id: string): Promise<SessionLue> {
  const vide = { montant_cents: 0, devise: null, reference: null, client: null, moyen: null };
  const p = await lirePageSquidlane(id);
  if (!p?.order_ref) return { etat: 'expiree', ...vide };
  const o = await lireCommandeSquidlane(p.order_ref), paye = paiementDe(o);
  if (paye) {
    const ref = txt(paye.uuid)!, devise = txt(paye.currency)?.toUpperCase() ?? null;
    await q(`update squidlane_pages set payment_ref = $2 where id = $1 and payment_ref is distinct from $2`, [p.id, ref]);
    // Le montant de la commande a été fixé et relu à sa création : un écart vient d'une taxe ou d'un code promo de SquidLane.
    if (Math.abs(cents(paye.amount_incl_tax) - p.amount_cents) > 1) console.error(`[ventes squidlane] ${ref}: ${cents(paye.amount_incl_tax)} paid, ${p.amount_cents} expected.`);
    return { etat: 'payee', montant_cents: p.amount_cents, devise, reference: ref, client: null, moyen: null };
  }
  const statut = txt(o.intent_status);
  if (statut === 'processing' || statut === 'succeeded' || objets(o.payments).some((x) => txt(x.status) === 'processing')) return { etat: 'en_cours', ...vide };
  return { etat: p.ferme || p.expire || statut === 'canceled' ? 'expiree' : 'ouverte', ...vide };
}

async function fermerPage(id: string): Promise<boolean> {
  const s = await lirePage(id);
  if (s.etat === 'payee' || s.etat === 'en_cours') return false;
  await q(`update squidlane_pages set closed_at = coalesce(closed_at, now()) where id = $1`, [id]);
  return true;
}

/** La page d'une commande SquidLane, si elle vient de nos ventes. */
export async function pageDeCommande(commande: Obj): Promise<PageSquidlane | null> {
  const ref = txt(commande.uuid);
  return ref ? one<PageSquidlane>(`${PAGE} where order_ref = $1`, [ref]) : null;
}

async function relirePaiement(debit: string): Promise<Obj> {
  const p = await one<{ order_ref: string }>(`select order_ref from squidlane_pages where payment_ref = $1`, [debit]);
  const lu = p && objets((await lireCommandeSquidlane(p.order_ref)).payments).find((x) => txt(x.uuid) === debit);
  if (!lu) throw new Error(`SquidLane payment ${debit} not found.`);
  return lu;
}

// SquidLane n'a pas de clé d'idempotence : avant chaque remboursement, le cumul déjà rendu est noté. Une demande rejouée
// compare ce cumul à celui d'aujourd'hui, et ne rembourse jamais deux fois.
async function rembourserUneFois(id: string, debit: string, ht: number | null, motif: string): Promise<void> {
  const lu = await relirePaiement(debit), deja = nb(lu.refunded_amount_excl_tax) ?? 0, reste = nb(lu.remaining_refundable_amount_excl_tax) ?? 0;
  const voulu = ht === null ? reste : Math.min(ht, reste);
  const neuf = await one(`insert into squidlane_refunds (id, payment_ref, before_excl, amount_excl) values ($1,$2,$3,$4) on conflict (id) do nothing returning id`, [id, debit, deja, voulu]);
  if (!neuf) {
    const d = (await one<{ before_excl: string; amount_excl: string }>(`select before_excl, amount_excl from squidlane_refunds where id = $1`, [id]))!;
    if (deja >= Number(d.before_excl) + Number(d.amount_excl) - 0.011) {
      if (txt(lu.refund_status) === 'pending') throw new Error(`SquidLane refund on ${debit} is still being settled.`);
      return;
    }
  }
  if (voulu <= 0) throw new ErreurVente('This payment is already refunded at SquidLane.');
  try {
    await squidlaneApi(`/payment/${encodeURIComponent(debit)}/refund`, { corps: { ...(voulu >= reste ? {} : { amount_excl_tax: voulu }), reason: motif } });
  } catch (e) {
    if (!(e instanceof ErreurSquidlane)) throw e;
    if (e.code === 'refund_already_running') { await q(`delete from squidlane_refunds where id = $1`, [id]); throw new ErreurVente('Another refund of this payment is still running. Try again in a minute.'); }
    // Dans ces deux cas, SquidLane garantit que rien n'est parti ; toute autre réponse 5xx laisse un doute, et se relit.
    const rien = e.statut < 500 || e.code === 'gateway_refund_failed' || e.code === 'gateway_unreachable';
    if (!rien) throw e;
    await q(`delete from squidlane_refunds where id = $1`, [id]);
    console.error('[ventes squidlane]', e.message);
    throw new ErreurVente('SquidLane refused this refund. Nothing was refunded. Check the payment in your SquidLane dashboard.');
  }
}

/** Un achat payé deux fois : la seconde est rendue en entier. */
export async function rendreDouble(p: PageSquidlane, debit: string): Promise<void> {
  try { await rembourserUneFois(`double:${p.id}`, debit, null, 'Paid twice for the same order'); }
  catch (e) { if (!(e instanceof ErreurVente) || (nb((await relirePaiement(debit)).remaining_refundable_amount_excl_tax) ?? 0) > 0) throw e; }
}

export const squidlane: FournisseurVentes = {
  id: 'squidlane',
  uneFois: true,

  async payer(d) {
    return { etat: 'rediriger', ...(await ouvrirPage({ cle: `caisse:${d.caisseId}:${d.tentative}`, venteId: d.venteId, lignes: d.lignes, total: d.total_cents, devise: d.devise, email: d.email, retour: d.retour, expire: d.expire, carteGardee: false })) };
  },
  // La carte gardée se débite sur la page de SquidLane, l'acheteur présent : jamais d'ici.
  async debiter(d) { return d.montant_cents === 0 ? { etat: 'paye', reference: '' } : { etat: 'carte', reference: CARTE_GARDEE }; },
  async pageDeSecours(d, commence) {
    return ouvrirPage({ cle: `offre:${d.ligneId}:${d.tentative}`, venteId: d.venteId, ligneId: d.ligneId, lignes: [{ titre: d.titre, montant_cents: d.montant_cents }], total: d.montant_cents,
      devise: d.devise, email: d.email, retour: d.retour, expire: d.expire, carteGardee: commence === CARTE_GARDEE });
  },
  pages: { lire: lirePage, fermer: fermerPage },

  async rembourser(d) {
    const c = await one<{ amount_cents: number; refunded_cents: number }>(`select amount_cents, refunded_cents from charges where provider_ref = $1`, [d.reference]);
    if (!c) throw new ErreurVente('Unknown payment.');
    // SquidLane compte hors taxes, et rend la taxe avec : la même part du paiement, dans son compte à lui.
    const total = nb((await relirePaiement(d.reference)).amount_excl_tax) ?? 0;
    const tout = c.refunded_cents + d.montant_cents >= c.amount_cents;
    await rembourserUneFois(d.remboursementId, d.reference, tout ? null : Math.round((total * 100 * d.montant_cents) / c.amount_cents) / 100, 'Refunded from the shop');
    return { reference: `squidlane_${d.remboursementId}` };
  },
  async ouvrirAbonnement() { throw new Error('SquidLane only takes one-time payments here.'); },
  async resilier() { /* aucun abonnement par ce moyen */ },
  async pageCarte() { return null; },

  // SquidLane ne donne que le total rendu : ce que le studio ne connaît pas encore a été rendu ailleurs.
  async remboursements(debit) {
    const lu = await relirePaiement(debit);
    const c = await one<{ amount_cents: number; connus: number }>(
      `select c.amount_cents, (select coalesce(sum(r.amount_cents), 0)::int from refunds r where r.charge_id = c.id and r.status in ('pending','succeeded')) as connus from charges c where c.provider_ref = $1`, [debit]);
    const total = cents(lu.amount_excl_tax), rendu = cents(lu.refunded_amount_excl_tax);
    if (!c || !total || !rendu) return [];
    const reste = nb(lu.remaining_refundable_amount_excl_tax);
    const cumul = reste !== null && reste <= 0 ? c.amount_cents : Math.round((rendu * c.amount_cents) / total), plus = cumul - Number(c.connus);
    // Un ou deux centimes d'écart viennent de l'arrondi de la taxe, pas d'un remboursement.
    return plus > 2 || (plus > 0 && cumul === c.amount_cents) ? [{ reference: `squidlane_${debit}_${rendu}`, notre: null, montant_cents: plus }] : [];
  },

  async litige(debit) {
    const lu = await relirePaiement(debit), conteste = txt(lu.status) === 'chargeback';
    const c = await one<{ amount_cents: number }>(`select amount_cents from charges where provider_ref = $1`, [debit]);
    // Le détail n'existe que pour une partie des prestataires de SquidLane : sans lui, l'état du paiement tranche.
    const detail = await squidlaneApi(`/payment/${encodeURIComponent(debit)}/gateway-data`).catch((e): Obj => { if (e instanceof ErreurSquidlane && e.statut < 500) return {}; throw e; });
    const d = objets(detail.disputes).at(-1);
    const s = txt(d?.status) ?? '';
    const etat = s === 'WON' ? 'won' : ['LOST', 'ACCEPTED', 'PREVENTED'].includes(s) ? 'lost' : s.startsWith('INQUIRY') && !conteste ? 'question' : s || conteste ? 'open' : 'won';
    return { debit, reference: txt(d?.id) ?? `squidlane_${debit}`, montant_cents: c?.amount_cents ?? 0, etat };
  },
};
