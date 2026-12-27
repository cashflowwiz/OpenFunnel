// Les ventes du studio par SquidLane : les paiements uniques.
//
// - Ce qui se paie aujourd'hui (prix, bumps, remise déduite) part en une seule commande, sur une offre « flexible » dont
//   le montant est donné à chaque fois. L'acheteur paie sur la page de SquidLane, puis revient ici.
// - Upsell : une nouvelle commande qui débite la carte utilisée juste avant. L'acheteur passe par SquidLane sans rien
//   retaper, le temps que sa banque confirme ; si cette carte ne passe pas, la même page lui en demande une autre.
// - SquidLane ne débite pas une carte sans l'acheteur : ni abonnement ni paiement en plusieurs fois. Ils sont refusés
//   avant tout débit.
// - SquidLane ne sait pas fermer une page de paiement. Une page abandonnée est notée fermée ici ; si elle est payée quand
//   même, le paiement est retrouvé et appliqué (../caisse.ts, paiementTardif).
// - La référence d'un débit est la commande SquidLane : elle ne porte qu'un paiement.
import 'server-only';
import { randomBytes } from 'node:crypto';
import { siteUrl } from '../../../config';
import { one, q } from '../../../db';
import { estUuid } from '../lecture';
import { cleSquidlane } from '../reglages';
import { FERME } from './essai';
import { creerCommande, ErreurSquidlane, lireCommande, rembourserPaiement } from './squidlane-api';
import { estObj, txt, type Obj } from './stripe-api';
import { ErreurVente, type DemandeDebit, type FournisseurVentes, type LigneAPayer, type SessionLue } from './types';

/** Les devises que SquidLane accepte. */
const DEVISES = ['EUR', 'USD', 'GBP'];
const CARTE_GARDEE = 'carte-gardee';
const absolu = (chemin: string) => (chemin.startsWith('/') ? `${siteUrl()}${chemin}` : chemin);

/** Un montant SquidLane, « 49.90 » ou 49.9, en centimes. */
export const centimes = (v: unknown): number => {
  const n = typeof v === 'number' ? v : typeof v === 'string' && /^\d+(\.\d+)?$/.test(v.trim()) ? Number(v) : NaN;
  return Number.isFinite(n) ? Math.round(n * 100) : 0;
};

// ── Les pages de paiement ───────────────────────────────────────────────────────────────────────────────────
// SquidLane ne donne son numéro de commande qu'après coup, trop tard pour l'adresse de retour : chaque page a donc un
// identifiant à nous, gardé avec la commande qu'il désigne.

export const estPageSquidlane = (v: unknown): v is string => typeof v === 'string' && /^sl_[A-Za-z0-9_-]{32}$/.test(v);
const garder = (cle: string, ref: string) => q(`insert into stripe_refs (cle, ref) values ($1, $2) on conflict (cle) do nothing`, [cle, ref]);
const lireRef = async (cle: string) => (await one<{ ref: string }>(`select ref from stripe_refs where cle = $1`, [cle]))?.ref ?? null;
const commandeDe = (page: string) => lireRef(`squidlane:${page}`);

async function ouvrirPage(d: { venteId: string; ligneId?: string; lignes: LigneAPayer[]; total: number; devise: string; email: string; retour: string; garder: boolean; carteGardee: boolean }): Promise<{ url: string; session: string }> {
  if (!(await cleSquidlane())) throw new ErreurVente(FERME);
  // Un abonnement encaisserait la première échéance, puis plus rien.
  const suite = await one(`select 1 from sale_items where sale_id = $1 and plan is not null and ${d.ligneId ? 'id = $2' : `role in ('main','bump')`}`, d.ligneId ? [d.venteId, d.ligneId] : [d.venteId]);
  if (suite || d.total === 0) {
    console.error('[ventes squidlane] subscriptions, payment plans and free trials need Stripe or Whop.');
    throw new ErreurVente('This offer can’t be ordered right now. You haven’t been charged.');
  }
  if (!DEVISES.includes(d.devise)) {
    console.error(`[ventes squidlane] ${d.devise} isn't accepted, only ${DEVISES.join(', ')}.`);
    throw new ErreurVente('This offer can’t be ordered in this currency. You haven’t been charged.');
  }
  const a = await one<{ prenom: string | null; nom: string | null; adresse: Record<string, string> | null }>(
    `select c.buyer->>'first_name' as prenom, c.buyer->>'last_name' as nom, s.shipping as adresse from sales s left join checkouts c on c.sale_id = s.id where s.id = $1`, [d.venteId]);
  const page = `sl_${randomBytes(24).toString('base64url')}`;
  const vus = d.lignes.filter((l) => l.montant_cents > 0), titre = (vus[0] ?? d.lignes[0]).titre;
  const acheteur: Record<string, string | null | undefined> = {
    firstname: a?.prenom, lastname: a?.nom, line1: a?.adresse?.line1, line2: a?.adresse?.line2, city: a?.adresse?.city, postal_code: a?.adresse?.zip, state: a?.adresse?.state, country: a?.adresse?.country,
  };
  try {
    const c = await creerCommande({
      amount: d.total / 100, currency: d.devise, is_tax_incl: true, mode: 'one_off',
      title: vus.length > 1 ? `${titre.slice(0, 200)} + ${vus.length - 1} more` : titre.slice(0, 250),
      email: d.email, billing_email_locked: true, ...Object.fromEntries(Object.entries(acheteur).filter(([, v]) => v)),
      success_url: `${siteUrl()}/paiement/retour?session_id=${page}`, cancel_url: absolu(d.retour),
      external_id: d.venteId, metadata: { sale: d.venteId, page, ...(d.ligneId ? { line: d.ligneId } : {}), ...(d.garder ? { keep_card: '1' } : {}) },
      ...(d.carteGardee ? { processSavedPaymentMethod: true } : {}),
    });
    // Une offre réglée en plusieurs fois laisserait l'acheteur n'en payer qu'une partie.
    if ((await lireCommande(c.uuid)).allowed_installment_count) {
      console.error('[ventes squidlane] turn off installments on the SquidLane offer.');
      throw new ErreurVente(FERME);
    }
    await garder(`squidlane:${page}`, c.uuid);
    return { url: c.url, session: page };
  } catch (e) {
    // Un refus de SquidLane (offre désactivée, compte pas encore vérifié, montant trop bas) regarde le vendeur.
    if (!(e instanceof ErreurSquidlane) || e.statut >= 500 || e.statut === 429) throw e;
    console.error('[ventes squidlane]', e.message);
    throw new ErreurVente(FERME);
  }
}

/** La vente, et la ligne pour un upsell, qu'une page de paiement devait régler. */
export async function venteDeLaPage(page: string): Promise<{ vente: string; ligne: string | null } | null> {
  const uuid = await commandeDe(page), m = uuid ? (await lireCommande(uuid)).metadata : null;
  return estObj(m) && m.page === page && estUuid(m.sale) ? { vente: m.sale, ligne: estUuid(m.line) ? m.line : null } : null;
}

const paiements = (o: Obj): Obj[] => (Array.isArray(o.payments) ? o.payments.filter(estObj) : []);
/** Le paiement encaissé d'une commande, même remboursé ou contesté depuis. */
export const paiementRecu = (o: Obj): Obj | null => paiements(o).find((p) => ['succeeded', 'refunded', 'chargeback'].includes(txt(p.status) ?? '')) ?? null;

async function lirePage(page: string): Promise<SessionLue> {
  const uuid = await commandeDe(page);
  const vide: SessionLue = { etat: 'expiree', montant_cents: 0, devise: null, reference: null, client: null, moyen: null };
  if (!uuid) return vide;
  const o = await lireCommande(uuid), p = paiementRecu(o);
  if (p) {
    const garde = estObj(o.metadata) && o.metadata.keep_card === '1';
    return { etat: 'payee', montant_cents: centimes(p.amount_incl_tax), devise: txt(p.currency)?.toUpperCase() ?? null, reference: uuid, client: garde ? uuid : null, moyen: garde ? CARTE_GARDEE : null };
  }
  if (txt(o.intent_status) === 'processing') return { ...vide, etat: 'en_cours' };
  return { ...vide, etat: (await lireRef(`squidlane:ferme:${page}`)) ? 'expiree' : 'ouverte' };
}

async function fermerPage(page: string): Promise<boolean> {
  const { etat } = await lirePage(page);
  if (etat !== 'ouverte') return false;
  await garder(`squidlane:ferme:${page}`, 'oui');
  return true;
}

// ── Les remboursements ──────────────────────────────────────────────────────────────────────────────────────

const rembourse = (p: Obj) => centimes(p.refunded_amount_incl_tax);
async function debitRecu(uuid: string): Promise<Obj> {
  const p = paiementRecu(await lireCommande(uuid));
  if (!p) throw new ErreurVente('SquidLane has no payment for this order. Check it in your SquidLane dashboard.');
  return p;
}

const UNE_FOIS = 'SquidLane takes one-time payments only.';

export const squidlane: FournisseurVentes = {
  id: 'squidlane',

  async payer(d) {
    const r = await ouvrirPage({ venteId: d.venteId, lignes: d.lignes, total: d.total_cents, devise: d.devise, email: d.email, retour: d.retour, garder: d.garderCarte, carteGardee: false });
    return { etat: 'rediriger', ...r };
  },

  // Jamais de débit d'ici : la carte utilisée juste avant se débite sur la page de SquidLane, l'acheteur présent.
  async debiter(d) {
    if (d.montant_cents === 0) return { etat: 'paye', reference: '' };
    return d.moyen ? { etat: 'carte', reference: CARTE_GARDEE } : { etat: 'carte' };
  },

  // Sans `commence`, l'acheteur a demandé à payer avec une autre carte.
  pageDeSecours: (d: DemandeDebit, commence) => ouvrirPage({
    venteId: d.venteId, ligneId: d.ligneId, lignes: [{ titre: d.titre, montant_cents: d.montant_cents }], total: d.montant_cents, devise: d.devise, email: d.email, retour: d.retour,
    garder: d.garderCarte, carteGardee: commence === CARTE_GARDEE,
  }),

  pages: { lire: lirePage, fermer: fermerPage },

  async rembourser(d) {
    const p = await debitRecu(d.reference), avant = rembourse(p), reference = `${d.reference}:${d.remboursementId}`;
    // Une demande restée sans réponse a peut-être abouti : SquidLane compte alors ce montant en plus de celui d'avant.
    const cle = `squidlane:remboursement:${d.remboursementId}`, connu = await lireRef(cle);
    if (connu !== null && avant >= Number(connu) + d.montant_cents - 1) return { reference };
    if (connu === null) await garder(cle, String(avant));
    const total = centimes(p.amount_incl_tax), hors = centimes(p.amount_excl_tax);
    // SquidLane rembourse un montant hors taxes, et rend la taxe avec. Sans montant, il rend tout ce qui reste.
    const tout = d.montant_cents >= total - avant;
    try {
      await rembourserPaiement(txt(p.uuid) ?? '', { reason: `OpenFunnel ${d.remboursementId}`, ...(tout ? {} : { amount_excl_tax: Math.round((d.montant_cents * hors) / total) / 100 }) });
      return { reference };
    } catch (e) {
      if (e instanceof ErreurSquidlane && e.code === 'refund_outcome_unknown') throw new ErreurVente('SquidLane couldn’t confirm this refund. Check it in your SquidLane dashboard before trying again.');
      if (e instanceof ErreurSquidlane && (e.statut < 500 || e.code === 'gateway_refund_failed') && e.statut !== 429) throw new ErreurVente('SquidLane refused this refund. Check the payment in your SquidLane dashboard.');
      throw e;
    }
  },

  async ouvrirAbonnement() { throw new Error(UNE_FOIS); },
  async resilier() { throw new ErreurVente(UNE_FOIS); },
  async pageCarte() { return null; },

  // SquidLane donne le total remboursé, pas chaque remboursement : ce qui dépasse les nôtres a été fait chez lui. Un
  // remboursement partiel peut s'arrondir au centime près avec la taxe.
  async remboursements(debit) {
    const total = rembourse(await debitRecu(debit));
    const ici = (await one<{ cents: number; n: number }>(
      `select coalesce(sum(r.amount_cents), 0)::int as cents, count(*)::int as n from refunds r join charges c on c.id = r.charge_id where c.provider_ref = $1 and r.status in ('pending','succeeded')`, [debit]))!;
    const ailleurs = total - Number(ici.cents);
    return ailleurs > Number(ici.n) ? [{ reference: `${debit}:total:${total}`, montant_cents: ailleurs, notre: null }] : [];
  },

  // SquidLane ne distingue pas un litige en cours d'un litige perdu : l'accès reste fermé tant que le paiement est contesté.
  async litige(id) {
    const p = await debitRecu(id);
    return { debit: id, etat: txt(p.status) === 'chargeback' ? 'open' : 'won', reference: `${id}:litige`, montant_cents: centimes(p.amount_incl_tax) };
  },
};
