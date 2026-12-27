// Les paiements par SquidLane (squidlane.com), d'après sa documentation (github.com/SquidLane/squidlane-merchant-api-docs,
// lue le 27/12/2026). SquidLane envoie l'état entier d'une commande à /api/paiements/squidlane à chaque changement, signé :
// HMAC-SHA256 du corps brut, en hexadécimal, dans l'en-tête X-Signature-256.
//
// - Une commande SquidLane (ordr_…) devient une commande de l'espace (sl_ordr_…). L'accès se lit dans
//   items[].is_fulfillable, que SquidLane calcule : vrai pour un achat payé, un abonnement en cours ou résilié jusqu'à la
//   fin de la période payée ; faux après un remboursement complet, une contestation ou un renouvellement refusé.
// - Avec une clé d'API, la commande est relue chez SquidLane : l'événement n'est qu'un signal. Sans clé, le corps signé
//   fait foi, et un état plus ancien que celui en base est ignoré.
// - metadata et external_id peuvent venir d'un lien de paiement modifié par l'acheteur : jamais lus ici.
import 'server-only';
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { one, q } from '../db';
import { lireReglage } from '../reglages';
import { accueillir, appliquerCommande, libererEvenement, noterDernier, noterEvenement, reserverEvenement, type CommandeNormalisee, type Intervalle, type PaiementNormalise, type StatutAbonnement } from './commandes';

export type Obj = Record<string, unknown>;
export const estObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
export const txt = (v: unknown): string | null => (typeof v === 'string' && v.trim() ? v.trim() : null);
// Un montant SquidLane : 49.9 ou "49.90".
export const nb = (v: unknown): number | null => {
  const n = typeof v === 'number' ? v : typeof v === 'string' && v.trim() ? Number(v) : NaN;
  return Number.isFinite(n) ? n : null;
};
export const objets = (v: unknown): Obj[] => (Array.isArray(v) ? v.filter(estObj) : []);

export const EVENEMENTS_SQUIDLANE = ['order.updated'];
const API = 'https://www.squidlane.com/api/v1';

export class ErreurSquidlane extends Error {
  constructor(public statut: number, chemin: string, public code: string | null, detail: string | null) {
    super(`SquidLane ${statut} on ${chemin}: ${code ?? 'error'}${detail ? ` (${detail})` : ''}`);
  }
}

export async function squidlaneApi(chemin: string, opts: { corps?: Obj; cle?: string } = {}): Promise<Obj> {
  const cle = opts.cle ?? (await lireReglage('SQUIDLANE_API_KEY'));
  if (!cle) throw new Error('SquidLane key missing.');
  const r = await fetch(`${API}${chemin}`, {
    method: opts.corps ? 'POST' : 'GET',
    headers: { Authorization: `Bearer ${cle}`, Accept: 'application/json', ...(opts.corps ? { 'Content-Type': 'application/json' } : {}) },
    body: opts.corps ? JSON.stringify(opts.corps) : undefined,
    signal: AbortSignal.timeout(opts.corps ? 25_000 : 12_000),
    cache: 'no-store',
  });
  const j = (await r.json().catch(() => null)) as unknown;
  if (!r.ok || !estObj(j) || j.success === false) {
    const o = estObj(j) ? j : {};
    throw new ErreurSquidlane(r.status, chemin.split('?')[0], txt(o.error_code), (txt(o.error) ?? txt(o.message))?.slice(0, 200) ?? null);
  }
  return j;
}

export async function lireCommandeSquidlane(uuid: string): Promise<Obj> {
  const o = (await squidlaneApi(`/order/${encodeURIComponent(uuid)}`)).order;
  if (!estObj(o) || txt(o.uuid) !== uuid) throw new Error('SquidLane returned another order.');
  return o;
}

/** Une clé collée par l'administrateur : ce qui l'empêche de servir, ou null. */
export async function verifierCleSquidlane(cle: string): Promise<string | null> {
  try { await squidlaneApi('/accounts', { cle }); } catch (e) {
    if (e instanceof ErreurSquidlane && (e.statut === 401 || e.statut === 403)) return 'SquidLane rejected this token.';
    throw e;
  }
  // Une commande vide est refusée pour son contenu, sans rien créer ; un jeton en lecture seule l'est avant, par un 403.
  try { await squidlaneApi('/orders', { cle, corps: {} }); } catch (e) {
    if (e instanceof ErreurSquidlane && e.statut === 403) return 'This token is read only. Create one with Full access in SquidLane.';
    if (!(e instanceof ErreurSquidlane) || e.statut !== 422) throw e;
  }
  return null;
}

export const signerSquidlane = (secret: string, corps: string): string => createHmac('sha256', secret).update(corps, 'utf8').digest('hex');

export function signatureSquidlane(corps: string, entete: string | null, secret: string): boolean {
  const recue = entete?.trim().replace(/^sha256=/i, '') ?? '';
  return /^[0-9a-f]{64}$/i.test(recue) && timingSafeEqual(Buffer.from(signerSquidlane(secret, corps), 'hex'), Buffer.from(recue, 'hex'));
}

/** La commande d'un événement signé, ou la raison de le refuser. */
export function lireEvenementSquidlane(corps: string, entetes: Headers, secret: string): { type: string; uuid: string; commande: Obj; trace: string } | { statut: number; erreur: string } {
  if (corps.length > 1_000_000) return { statut: 413, erreur: 'payload too large' };
  if (!signatureSquidlane(corps, entetes.get('x-signature-256'), secret)) return { statut: 401, erreur: 'invalid signature' };
  let j: unknown;
  try { j = JSON.parse(corps); } catch { return { statut: 400, erreur: 'unreadable body' }; }
  const commande = estObj(j) && estObj(j.order) ? j.order : null, uuid = commande && txt(commande.uuid);
  if (!estObj(j) || !commande || !uuid || !/^[A-Za-z0-9_-]{3,80}$/.test(uuid)) return { statut: 400, erreur: 'missing order' };
  // SquidLane n'a pas d'identifiant d'événement : le corps entier, qui porte la date de l'état, en tient lieu.
  return { type: txt(j.event) ?? 'order.updated', uuid, commande, trace: createHash('sha256').update(corps, 'utf8').digest('hex') };
}

const INTERVALLES = new Set(['month', 'biweekly', 'trimester', 'semester', 'year']);
const STATUTS = new Set(['active', 'canceling', 'past_due', 'expired']);

function paiementDe(p: Obj): PaiementNormalise | null {
  const uuid = txt(p.uuid), statut = txt(p.status);
  if (!uuid || statut === 'started' || statut === 'canceled') return null;
  const ht = nb(p.amount_excl_tax);
  // « refunded » couvre aussi un remboursement partiel ; une contestation retire tout.
  const partiel = statut === 'refunded' && (nb(p.remaining_refundable_amount_excl_tax) ?? 0) > 0;
  return {
    uuid, status: statut === 'succeeded' || partiel ? 'succeeded' : statut === 'refunded' || statut === 'chargeback' ? 'refunded' : statut === 'failed' ? 'failed' : 'processing',
    paid_at: txt(p.paid_at), amount_excl_tax: ht, amount_incl_tax: nb(p.amount_incl_tax),
    refunded_amount_excl_tax: statut === 'chargeback' ? ht : nb(p.refunded_amount_excl_tax), currency: txt(p.currency),
  };
}

export function normaliserSquidlane(o: Obj): CommandeNormalisee {
  const f = estObj(o.billingAddress) ? o.billingAddress : {};
  const paiements = objets(o.payments).map(paiementDe).filter((p): p is PaiementNormalise => p !== null);
  const abonnement = o.mode === 'subscription';
  const statut = txt(o.subscription_status), intervalle = txt(o.interval), fin = txt(o.current_period_ends_at)?.slice(0, 10) ?? null;
  const page = txt(o.customer_order_url);
  return {
    uuid: `sl_${txt(o.uuid)}`, provider: 'squidlane', email: txt(f.email), prenom: txt(f.firstname), nom: txt(f.lastname),
    mode: abonnement ? 'subscription' : 'one_off',
    interval: abonnement && intervalle && INTERVALLES.has(intervalle) ? (intervalle as Intervalle) : null,
    subscription_status: abonnement && statut && STATUTS.has(statut) ? (statut as StatutAbonnement) : null,
    current_period_ends_at: abonnement ? fin : null,
    // Résilié : l'accès court jusqu'au dernier jour payé, même si SquidLane n'envoie plus rien.
    acces_jusqu_au: abonnement && statut === 'canceling' && fin ? `${fin}T23:59:59Z` : null,
    amount_excl_tax: nb(o.amount_excl_tax), currency: txt(o.currency),
    // Un accès offert depuis SquidLane n'est pas un revenu.
    first_paid_at: txt(o.access_granted_at) ? null : txt(o.first_paid_at) ?? paiements.find((p) => p.paid_at && p.status !== 'failed')?.paid_at ?? null,
    access_granted_at: txt(o.access_granted_at), access_revoked_at: txt(o.access_revoked_at),
    customer_order_url: page, manage_url: abonnement ? page : null,
    items: objets(o.items).map((i, k) => ({
      id: nb(i.id) ?? k + 1, product_uuid: txt(i.product_uuid), offer_uuid: txt(i.offer_uuid), title: txt(i.title), is_fulfillable: i.is_fulfillable === true,
    })),
    payments: paiements, created_at: txt(o.created_at), updated_at: txt(o.updated_at),
  };
}

export async function recevoirSquidlane(req: Request): Promise<{ statut: number; corps: Obj }> {
  const secret = await lireReglage('SQUIDLANE_WEBHOOK_SECRET');
  if (!secret) return { statut: 503, corps: { erreur: 'SquidLane secret missing: nothing is accepted' } };
  const ev = lireEvenementSquidlane(await req.text(), req.headers, secret);
  if ('erreur' in ev) return { statut: ev.statut, corps: { erreur: ev.erreur } };
  if (!(await reserverEvenement(ev.trace, `squidlane:${ev.type}`, `sl_${ev.uuid}`))) return { statut: 200, corps: { recu: true, doublon: true } };
  try {
    let commande = ev.commande, fraiche = false;
    if (await lireReglage('SQUIDLANE_API_KEY')) {
      try { commande = await lireCommandeSquidlane(ev.uuid); fraiche = true; }
      catch (e) { console.error('[paiement squidlane] order not read again, the signed message is used:', (e as Error).message); }
    }
    const c = normaliserSquidlane(commande);
    // Relié à une formation par son produit ou par son offre : l'espace ne compare qu'une référence, celle qui est reliée.
    const relies = new Set((await q<{ id: string }>(`select payment_ref as id from products where payment_ref is not null union select product_uuid from acces_global`)).map((r) => r.id));
    for (const i of c.items) if (i.offer_uuid && relies.has(i.offer_uuid) && !(i.product_uuid && relies.has(i.product_uuid))) i.product_uuid = i.offer_uuid;
    const relie = c.items.some((i) => i.product_uuid && relies.has(i.product_uuid));
    await noterDernier('squidlane', c.items[0]?.product_uuid ?? null, relie);
    // Une commande jamais payée (page ouverte puis quittée, carte refusée) n'est la commande de personne.
    if (!c.first_paid_at && !c.access_granted_at && !(await one(`select 1 from orders where uuid = $1`, [c.uuid]))) {
      await noterEvenement(ev.trace, `squidlane:${ev.type}`, c.uuid, false);
      return { statut: 200, corps: { recu: true, gardee: false, raison: 'not paid yet', relie } };
    }
    const a = await appliquerCommande(c, fraiche);
    await accueillir(a, true);
    await noterEvenement(ev.trace, `squidlane:${ev.type}`, c.uuid, a.gardee);
    return { statut: 200, corps: { recu: true, gardee: a.gardee, raison: a.raison ?? null, relie } };
  } catch (e) {
    await libererEvenement(ev.trace);
    throw e;
  }
}
