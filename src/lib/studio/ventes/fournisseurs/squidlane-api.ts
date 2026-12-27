// Les appels à SquidLane pour les ventes du studio (https://github.com/SquidLane/squidlane-merchant-api-docs).
// SquidLane n'a pas de clé d'idempotence : ce qui ne doit pas partir deux fois est noté ici (./squidlane.ts).
import 'server-only';
import { lireReglage } from '../../../reglages';
import { estObj, txt, type Obj } from './stripe-api';

const BASE = 'https://www.squidlane.com/api/v1';

export class ErreurSquidlane extends Error {
  constructor(public statut: number, chemin: string, public code: string | null, detail: string | null) {
    super(`SquidLane ${statut} on ${chemin}: ${code ?? 'error'}${detail ? ` (${detail})` : ''}`);
  }
}

async function envoyer(cle: string, chemin: string, corps?: Obj): Promise<Obj> {
  const r = await fetch(`${BASE}${chemin}`, {
    method: corps ? 'POST' : 'GET',
    headers: { Authorization: `Bearer ${cle}`, Accept: 'application/json', ...(corps ? { 'Content-Type': 'application/json' } : {}) },
    body: corps ? JSON.stringify(corps) : undefined,
    signal: AbortSignal.timeout(corps ? 40_000 : 20_000),
    cache: 'no-store',
  });
  const j = (await r.json().catch(() => null)) as unknown;
  if (!r.ok || !estObj(j)) {
    const e = estObj(j) ? j : {};
    throw new ErreurSquidlane(r.status, chemin, txt(e.error_code), (txt(e.error) ?? txt(e.message))?.slice(0, 200) ?? null);
  }
  return j;
}

async function cle(): Promise<string> {
  const c = await lireReglage('SQUIDLANE_API_KEY');
  if (!c) throw new Error('SquidLane token missing.');
  return c;
}

export async function lireCommande(uuid: string): Promise<Obj> {
  const r = await envoyer(await cle(), `/order/${encodeURIComponent(uuid)}`);
  if (!estObj(r.order)) throw new Error('SquidLane returned no order.');
  return r.order;
}

export async function creerCommande(corps: Obj): Promise<{ uuid: string; url: string }> {
  const offre = await lireReglage('SQUIDLANE_OFFER');
  if (!offre) throw new Error('SquidLane offer missing.');
  const r = await envoyer(await cle(), '/orders', { offer: offre, ...corps });
  const o = estObj(r.order) ? r.order : {};
  const uuid = txt(o.uuid), url = txt(o.checkout_access_url);
  if (!uuid || !url || !url.startsWith('https://')) throw new Error('SquidLane returned no payment page.');
  return { uuid, url };
}

export const rembourserPaiement = async (paiement: string, corps: Obj): Promise<Obj> => envoyer(await cle(), `/payment/${encodeURIComponent(paiement)}/refund`, corps);

// ── Les réglages collés par l'administrateur ────────────────────────────────────────────────────────────────

// Une commande que SquidLane refuse toujours, sans rien garder : la réponse dit ce que la clé et l'offre permettent.
async function sonder(cleApi: string, offre: string): Promise<ErreurSquidlane> {
  try { await envoyer(cleApi, '/orders', { offer: offre, bumps: [0] }); } catch (e) { if (e instanceof ErreurSquidlane) return e; throw e; }
  throw new Error('SquidLane accepted an empty order.');
}

/** Ce qui empêche ce jeton de servir, ou null. */
export async function verifierCleSquidlane(valeur: string): Promise<string | null> {
  const r = await sonder(valeur, 'offr_none');
  if (r.statut === 404) return null;
  if (r.statut === 401) return 'SquidLane rejected this token.';
  if (r.statut === 403) return 'This token can only read. Create one with full access in SquidLane.';
  throw r;
}

/** Ce qui empêche cette offre de servir, ou null. `saisie` : le jeton collé en même temps, pas encore enregistré. */
export async function verifierOffreSquidlane(valeur: string, saisie?: string): Promise<string | null> {
  const c = saisie || (await lireReglage('SQUIDLANE_API_KEY'));
  if (!c) return 'Paste your SquidLane API token with the offer ID.';
  const r = await sonder(c, valeur);
  if (r.code === 'offer_validation_failed') return null;
  if (r.code === 'bump_not_found') return 'This offer has a fixed price. Create a flexible offer in SquidLane, and paste its ID.';
  if (r.code === 'lane_not_verified') return 'The payment account of this offer isn’t verified yet. Finish its verification in SquidLane first.';
  if (r.code === 'lane_disabled' || r.code === 'inactive_lane' || r.code === 'account_blocked') return 'This offer can’t take payments right now. Check its lane in SquidLane.';
  if (r.statut === 404 || r.statut === 403) return 'SquidLane doesn’t know this offer, or it is inactive.';
  if (r.statut === 401) return 'SquidLane rejected this token.';
  throw r;
}
