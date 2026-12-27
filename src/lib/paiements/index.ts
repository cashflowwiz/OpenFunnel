// La liste des moyens de paiement branchés. Chaque fournisseur reçoit ses événements à /api/paiements/<id>,
// les vérifie, relit l'état chez lui si besoin, le traduit en CommandeNormalisee (./commandes.ts) et l'applique.
//
// Brancher un autre moyen de paiement (Paddle, Lemon Squeezy, PayPal…) :
//   1. écrire src/lib/paiements/<id>.ts avec une fonction recevoir(req) qui vérifie la signature et appelle
//      appliquerCommande() puis accueillir() — whop.ts et stripe.ts servent de modèles ;
//   2. ajouter ses réglages secrets à NomReglage (src/lib/reglages.ts) ;
//   3. l'ajouter à FOURNISSEURS ci-dessous : l'onglet Paiements de l'admin et l'installation l'affichent seuls.
import 'server-only';
import { siteUrl } from '../config';
import type { NomReglage } from '../reglages';
import { recevoirWhop, EVENEMENTS_WHOP, EVENEMENTS_WHOP_VENTES } from './whop';
import { recevoirStripe, EVENEMENTS_STRIPE, EVENEMENTS_VENTES, compteDeLaCle } from './stripe';
import { recevoirSquidlane, EVENEMENTS_SQUIDLANE } from './squidlane';
import { PERMISSIONS_WHOP, verifierCleWhop } from '../studio/ventes/fournisseurs/whop-api';
import { verifierCleSquidlane, verifierOffreSquidlane } from '../studio/ventes/fournisseurs/squidlane-api';

export interface ChampReglage {
  nom: NomReglage;
  label: string;
  motif: RegExp;
  exemple: string;
  /** Vérifie la valeur chez le fournisseur avant de la garder : un message d'erreur, ou null si elle est bonne. `saisie` :
   *  les autres valeurs collées dans le même formulaire. */
  verifier?: (valeur: string, saisie: Partial<Record<NomReglage, string>>) => Promise<string | null>;
  /** Ne sert qu'aux tunnels du studio : l'espace membre s'en passe. */
  ventes?: boolean;
}

export interface Fournisseur {
  id: 'whop' | 'stripe' | 'squidlane';
  nom: string;
  /** Ne sert qu'aux tunnels du studio : l'espace membre n'ouvre pas de formation depuis lui. */
  ventesSeules?: boolean;
  /** Où, chez le fournisseur, se règle l'adresse des événements. */
  ou: string;
  evenements: string[];
  /** Ceux que seules les ventes du studio traitent. */
  evenementsVentes: string[];
  /** Ce que sa clé d'API doit pouvoir faire, pour ces ventes. */
  permissions?: string[];
  /** Ce que l'identifiant d'une formation ressemble chez lui (fiche de la formation). */
  refs: string;
  lienAchat: string;
  reglages: ChampReglage[];
  recevoir: (req: Request) => Promise<{ statut: number; corps: Record<string, unknown> }>;
}

export const FOURNISSEURS: Fournisseur[] = [
  {
    id: 'stripe', nom: 'Stripe', ou: 'Stripe: Developers, Webhooks, Add destination', evenements: EVENEMENTS_STRIPE, evenementsVentes: EVENEMENTS_VENTES,
    refs: 'prod_… (product) or price_… (price)', lienAchat: 'https://buy.stripe.com/…',
    reglages: [
      { nom: 'STRIPE_SECRET_KEY', label: 'API key (restricted, preferably)', motif: /^(sk|rk)_(live|test)_[A-Za-z0-9]{10,250}$/, exemple: 'rk_live_…',
        verifier: async (v) => ((await compteDeLaCle(v)) ? null : 'Stripe rejected this key.') },
      { nom: 'STRIPE_WEBHOOK_SECRET', label: 'Webhook signing secret', motif: /^whsec_[A-Za-z0-9]{10,250}$/, exemple: 'whsec_…' },
    ],
    recevoir: recevoirStripe,
  },
  {
    id: 'whop', nom: 'Whop', ou: 'Whop: Developer, Webhooks', evenements: EVENEMENTS_WHOP, evenementsVentes: EVENEMENTS_WHOP_VENTES, permissions: PERMISSIONS_WHOP,
    refs: 'prod_… (product) or plan_… (price)', lienAchat: 'https://whop.com/checkout/plan_…',
    reglages: [
      { nom: 'WHOP_API_KEY', label: 'API key, to take payments in your funnels', motif: /^[A-Za-z0-9_-]{20,300}$/, exemple: 'apik_…', verifier: verifierCleWhop, ventes: true },
      { nom: 'WHOP_WEBHOOK_SECRET', label: 'Webhook secret', motif: /^(ws_|whsec_)[\x21-\x7e]{10,300}$/, exemple: 'ws_…' },
    ],
    recevoir: recevoirWhop,
  },
  {
    id: 'squidlane', nom: 'SquidLane', ventesSeules: true, ou: 'SquidLane: Account settings, Webhooks', evenements: [], evenementsVentes: EVENEMENTS_SQUIDLANE,
    refs: '', lienAchat: '',
    reglages: [
      { nom: 'SQUIDLANE_API_KEY', label: 'API token, with full access', motif: /^(\d+\|)?[A-Za-z0-9_-]{20,300}$/, exemple: '123|…', verifier: verifierCleSquidlane, ventes: true },
      { nom: 'SQUIDLANE_OFFER', label: 'ID of a flexible offer', motif: /^offr_[A-Za-z0-9_]{4,60}$/, exemple: 'offr_…', verifier: (v, s) => verifierOffreSquidlane(v, s.SQUIDLANE_API_KEY), ventes: true },
      { nom: 'SQUIDLANE_WEBHOOK_SECRET', label: 'Webhook secret', motif: /^[\x21-\x7e]{10,300}$/, exemple: 'Copied from SquidLane', ventes: true },
    ],
    recevoir: recevoirSquidlane,
  },
];

export function fournisseur(id: string): Fournisseur | null {
  return FOURNISSEURS.find((f) => f.id === id) ?? null;
}

export function adresseWebhook(id: Fournisseur['id']): string {
  return `${siteUrl()}/api/paiements/${id}`;
}
