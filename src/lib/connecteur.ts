// L'entrée du MCP : une autorisation OAuth (code + PKCE) que le membre donne depuis sa session, puis des jetons gardés par
// empreinte. Les applications acceptées sont dans APPS. Fermé tant que le formateur ne l'a pas ouvert (Admin › Integrations › MCP).
// - Le jeton dit qui parle, jamais ce qu'il a le droit de lire : l'accès payé est relu à chaque question (etatConnecteur).
//   Un abonnement qui finit, un remboursement ou une suspension ferment donc les cours à la question suivante, et un
//   accès repris les rouvre sans rien reconnecter.
// - Cinq connexions par membre au plus : une sixième retire la moins récemment utilisée. Les limites du jour, elles, valent
//   pour le membre, toutes applications ensemble : prêter son compte ne donne rien de plus.
// - Un jeton de renouvellement sert une fois. Représenté plus tard, alors que ceux donnés en échange ont servi, il a été
//   copié : tout le branchement se coupe.
// - L'usage se compte (recherches, lectures par jour) ; les questions ne sont ni lues ni gardées.
import 'server-only';
import { createHash } from 'node:crypto';
import { cache } from 'react';
import { one, q, tx } from './db';
import { egaux, empreinte, jeton, limiter } from './securite';
import { adminEmails, estAdmin, fuseau, siteUrl } from './config';
import { rafraichirAdmins, toutDebrancher } from './comptes';
import { produitsAccessibles } from './contenu';
import { notifier } from './notifications';
import { ecrireSection, lireSection } from './studio/reglages-studio';

// Les applications qui savent se brancher. Celle qui tourne dans le navigateur est reconnue à son adresse de retour exacte ;
// celle qui tourne sur l'ordinateur reçoit la réponse sur cet ordinateur (localhost) : le code n'en sort pas (RFC 8252).
export const APPS = {
  claude: 'Claude', chatgpt: 'ChatGPT', 'claude-code': 'Claude Code', cursor: 'Cursor', codex: 'Codex', vscode: 'VS Code', autre: 'Another app',
} as const;
export type App = keyof typeof APPS;
export const estApp = (v: string): v is App => Object.hasOwn(APPS, v);

const RETOURS_WEB: [App, RegExp][] = [
  ['claude', /^https:\/\/claude\.(ai|com)\/api\/mcp\/auth_callback$/],
  ['chatgpt', /^https:\/\/chatgpt\.com\/(connector_platform_oauth_redirect|connector\/oauth\/[A-Za-z0-9_-]{1,100})$/],
  ['cursor', /^(https:\/\/www\.cursor\.com\/agents\/mcp\/oauth\/callback|cursor:\/\/anysphere\.cursor-mcp\/oauth\/callback)$/],
];
// VS Code s'inscrit aussi avec ces deux adresses, qui renvoient la réponse là où la demande le dit : elles ne servent jamais ici.
const RELAIS = /^https:\/\/(insiders\.)?vscode\.dev\/redirect$/;
export const estRelais = (retour: string): boolean => RELAIS.test(retour);
const RETOUR_LOCAL = /^http:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d{1,5})?(\/[A-Za-z0-9_./~-]{0,200})?$/;
// Une application de l'ordinateur donne elle-même son nom : seuls ceux-ci sont repris, les autres sont « Another app ».
const NOMS: [App, RegExp][] = [['claude-code', /claude code/i], ['codex', /codex/i], ['cursor', /cursor|grok build/i], ['vscode', /visual studio code|vs ?code/i]];

const appWeb = (retour: string): App | null => RETOURS_WEB.find(([, r]) => r.test(retour))?.[0] ?? null;

/** L'application qui s'inscrit, d'après ses adresses de retour (et son nom, sur l'ordinateur). Une seule adresse inconnue : refus. */
export function reconnaitre(retours: unknown, nom: unknown): App | null {
  if (!Array.isArray(retours) || !retours.length || retours.length > 10) return null;
  const vues = new Set<App>();
  for (const r of retours) {
    if (typeof r !== 'string') return null;
    if (estRelais(r)) { vues.add('vscode'); continue; }
    const w = appWeb(r);
    if (w) vues.add(w); else if (!RETOUR_LOCAL.test(r)) return null;
  }
  if (vues.size > 1 || retours.every((r) => estRelais(r))) return null;
  const [web] = vues;
  return web ?? NOMS.find(([, r]) => typeof nom === 'string' && r.test(nom))?.[0] ?? 'autre';
}

// Claude et ChatGPT ne reçoivent leur réponse que chez eux ; les autres, chez elles ou sur l'ordinateur du membre.
const retourPermis = (app: App, retour: string) => appWeb(retour) === app || (app !== 'claude' && app !== 'chatgpt' && RETOUR_LOCAL.test(retour) && URL.canParse(retour));

// L'adresse du site comme les applications l'écrivent (en minuscules), même si SITE_URL est écrite autrement.
export const racine = () => new URL(siteUrl()).origin;
export const ressource = () => `${racine()}/api/mcp`;

/** La version des conditions montrées au moment d'autoriser (src/app/brancher/page.tsx), gardée avec chaque branchement. */
export const REGLES_VERSION = '2026-12-30';
export const CONNEXIONS_MAX = 5;
export const RECHERCHES_JOUR = 100;
export const LECTURES_JOUR = 10;
/** Tout ce qui sort dans la journée, recherches et lectures ensemble : sans lui, les recherches suffiraient à tout aspirer. */
export const SIGNES_JOUR = 500_000;

const ACCES_S = 3600;
const RENOUVELLEMENT_S = 60 * 86400;
const CODE_S = 300;
// Une application peut redemander deux fois de suite (réponse perdue, deux demandes ensemble) : pendant ce temps, ce n'est pas un vol.
const REPRISE_S = 30;

type Requete = Parameters<Parameters<typeof tx>[0]>[0];
export interface Personne { id: string; email: string }

// --- Le droit de lire les cours ------------------------------------------------------------------

export type Etat = 'ouvert' | 'sans-acces' | 'suspendu' | 'ferme';

/** Le MCP est-il ouvert aux membres ? Non au départ : c'est au formateur de le décider. */
export const lireMcpOuvert = async (): Promise<boolean> => (await lireSection('mcp', { ouvert: false })).ouvert === true;
export const mcpOuvert = cache(lireMcpOuvert);
export const ouvrirMcp = (ouvert: boolean): Promise<void> => ecrireSection('mcp', { ouvert });

// L'état du connecteur pour cette personne, relu en base à chaque question. Aucune session n'est lue ici : la liste des
// administrateurs se relit aussi, pour qu'un administrateur retiré perde ses droits aussitôt.
export async function etatConnecteur(p: Personne): Promise<{ etat: Etat; admin: boolean }> {
  await rafraichirAdmins();
  const admin = estAdmin(p.email);
  const r = await one<{ suspendu: boolean }>(`select mcp_suspendu_le is not null as suspendu from users where id = $1`, [p.id]);
  if (!r || r.suspendu) return { etat: 'suspendu', admin };
  if (!(await lireMcpOuvert())) return { etat: 'ferme', admin };
  if (admin) return { etat: 'ouvert', admin };
  return { etat: (await produitsAccessibles({ id: p.id, admin: false, vueClient: false })).size ? 'ouvert' : 'sans-acces', admin };
}

// --- L'autorisation ------------------------------------------------------------------------------

export interface Demande { app: App; redirect_uri: string; state: string; code_challenge: string }

// La demande de l'application, lue dans l'adresse : tout ce qui n'est pas exactement attendu est refusé.
export function lireDemande(p: Record<string, unknown>): Demande | null {
  const s = (k: string) => (typeof p[k] === 'string' ? (p[k] as string) : '');
  const app = s('client_id');
  if (!estApp(app) || !retourPermis(app, s('redirect_uri'))) return null;
  if (s('response_type') !== 'code' || s('code_challenge_method') !== 'S256' || !/^[A-Za-z0-9_-]{43}$/.test(s('code_challenge'))) return null;
  if (s('resource') && s('resource').replace(/\/$/, '') !== ressource()) return null;
  if (s('state').length > 500) return null;
  return { app, redirect_uri: s('redirect_uri'), state: s('state'), code_challenge: s('code_challenge') };
}

// Le corps d'une demande, lu morceau par morceau et abandonné dès qu'il dépasse la taille permise.
export async function corpsLimite(req: Request, max: number): Promise<string | null> {
  if (!req.body) return '';
  const lecteur = req.body.getReader(), morceaux: Uint8Array[] = [];
  for (let taille = 0; ;) {
    const { done, value } = await lecteur.read();
    if (done) return Buffer.concat(morceaux).toString('utf8');
    taille += value.byteLength;
    if (taille > max) { await lecteur.cancel().catch(() => {}); return null; }
    morceaux.push(value);
  }
}

const dans = (s: number) => new Date(Date.now() + s * 1000).toISOString();

// Les jetons échus s'effacent à chaque autorisation et à chaque renouvellement.
const balayer = () => q(`delete from mcp_jetons where empreinte in (select empreinte from mcp_jetons where expires_at < now() limit 1000 for update skip locked)`);

export async function creerCode(userId: string, d: Demande): Promise<string> {
  const code = jeton();
  await balayer();
  // Un branchement sans aucun jeton vivant ne peut plus servir : il disparaît de la liste du membre.
  await q(`delete from mcp_branchements b where b.created_at < now() - interval '1 hour' and not exists (select 1 from mcp_jetons j where j.branchement_id = b.id and j.type = 'renouvellement' and j.utilise_le is null)`);
  await q(`insert into mcp_jetons (empreinte, type, user_id, redirect_uri, defi, expires_at, application) values ($1, 'code', $2, $3, $4, $5, $6)`,
    [empreinte(code), userId, d.redirect_uri, d.code_challenge, dans(CODE_S), d.app]);
  return code;
}

export interface Jetons { access_token: string; token_type: 'Bearer'; expires_in: number; refresh_token: string; scope: string }

const JETON = /^[A-Za-z0-9_-]{40,60}$/;

async function donner(t: Requete, userId: string, branchement: string): Promise<Jetons> {
  const acces = jeton(), renouvellement = jeton();
  await t(`insert into mcp_jetons (empreinte, type, user_id, branchement_id, expires_at) values ($1, 'acces', $3, $4, $5), ($2, 'renouvellement', $3, $4, $6)`,
    [empreinte(acces), empreinte(renouvellement), userId, branchement, dans(ACCES_S), dans(RENOUVELLEMENT_S)]);
  return { access_token: acces, token_type: 'Bearer', expires_in: ACCES_S, refresh_token: renouvellement, scope: 'courses' };
}

// Le code, contre les premiers jetons d'un nouveau branchement. Il disparaît en servant, juste ou faux.
export async function echangerCode(code: string, verificateur: string, retour: string, client = ''): Promise<Jetons | null> {
  if (!JETON.test(code)) return null;
  const defi = createHash('sha256').update(verificateur, 'ascii').digest('base64url');
  const p = await one<Personne>(`select u.id, u.email from mcp_jetons j join users u on u.id = j.user_id where j.empreinte = $1 and j.type = 'code'`, [empreinte(code)]);
  if (!p) return null;
  const ouvert = (await etatConnecteur(p)).etat === 'ouvert';
  return tx(async (t) => {
    // La ligne du membre est verrouillée : deux branchements au même instant ne dépassent pas le nombre permis, et une déconnexion
    // de tous ses appareils passe avant (le code n'est plus là) ou après (elle retire ce branchement), jamais au milieu.
    await t(`select 1 from users where id = $1 for no key update`, [p.id]);
    const [r] = await t<{ user_id: string; redirect_uri: string | null; defi: string | null; application: string | null }>(
      `delete from mcp_jetons where empreinte = $1 and type = 'code' and expires_at > now() returning user_id, redirect_uri, defi, application`, [empreinte(code)]);
    if (!ouvert || !r || r.redirect_uri !== retour || !r.defi || !egaux(r.defi, defi)) return null;
    const app = r.application ?? '';
    if (!estApp(app) || (client && client !== app)) return null;
    const [u] = await t(`update users set mcp_premier_le = coalesce(mcp_premier_le, now()) where id = $1 and mcp_suspendu_le is null returning id`, [r.user_id]);
    if (!u) return null;
    const [b] = await t<{ id: string }>(`insert into mcp_branchements (user_id, regles, application) values ($1, $2, $3) returning id`, [r.user_id, REGLES_VERSION, app]);
    await t(`delete from mcp_branchements where user_id = $1 and id <> $2 and id not in (
               select id from mcp_branchements where user_id = $1 and id <> $2 order by vu_le desc nulls last, created_at desc limit ${CONNEXIONS_MAX - 1})`, [r.user_id, b.id]);
    return donner(t, r.user_id, b.id);
  });
}

// Le renouvellement garde le branchement en vie. Il ne donne aucun droit de lecture : etatConnecteur décide à chaque question.
// Dans la base, on verrouille toujours le branchement avant ses jetons, comme quand on débranche : jamais l'un attendant l'autre.
export async function renouveler(valeur: string, client = ''): Promise<Jetons | 'trop' | null> {
  if (!JETON.test(valeur)) return null;
  const e = empreinte(valeur);
  const j = await one<{ user_id: string; branchement_id: string; application: string }>(
    `select j.user_id, j.branchement_id, b.application from mcp_jetons j join mcp_branchements b on b.id = j.branchement_id
     where j.empreinte = $1 and j.type = 'renouvellement' and j.expires_at > now()`, [e]);
  if (!j || (client && client !== j.application)) return null;
  if (!(await limiter(`mcp-jeton:${j.user_id}`, 30, 3600))) return 'trop';
  await balayer();
  return tx(async (t) => {
    if (!(await t(`select 1 from mcp_branchements where id = $1 for update`, [j.branchement_id])).length) return null;
    const [r] = await t<{ user_id: string; branchement_id: string; suspendu: boolean; rejoue: boolean; suivi: boolean }>(
      `select j.user_id, j.branchement_id, u.mcp_suspendu_le is not null as suspendu,
         coalesce(j.utilise_le < now() - interval '${REPRISE_S} seconds', false) as rejoue,
         exists (select 1 from mcp_jetons x where x.branchement_id = j.branchement_id and x.empreinte <> j.empreinte and x.created_at >= j.utilise_le and x.utilise_le is not null) as suivi
       from mcp_jetons j join users u on u.id = j.user_id
       where j.empreinte = $1 and j.type = 'renouvellement' and j.expires_at > now() for update of j`, [e]);
    if (!r || r.suspendu) return null;
    const branchement = r.branchement_id;
    if (r.rejoue && r.suivi) {
      // Les jetons donnés en échange ont servi : deux mains tiennent le même branchement. Il se coupe pour les deux.
      await t(`delete from mcp_branchements where id = $1`, [branchement]);
      await t(`insert into audit_log (actor_id, action, target) values ($1, 'mcp.jeton-rejoue', $2)`, [r.user_id, branchement]);
      return null;
    }
    // Rejoué tard, mais rien de ce qui a été donné en échange n'a servi : la réponse s'était perdue. Ces jetons-là s'effacent.
    if (r.rejoue) await t(`delete from mcp_jetons where branchement_id = $1 and utilise_le is null and created_at >= (select utilise_le from mcp_jetons where empreinte = $2)`, [branchement, e]);
    await t(`update mcp_jetons set utilise_le = ${r.rejoue ? 'now()' : 'coalesce(utilise_le, now())'} where empreinte = $1`, [e]);
    return donner(t, r.user_id, branchement);
  });
}

export async function personneDuJeton(entete: string | null): Promise<(Personne & { branchement: string }) | null> {
  const v = /^Bearer ([A-Za-z0-9_-]{40,60})$/i.exec(entete ?? '')?.[1];
  if (!v) return null;
  const p = await one<Personne & { branchement: string; neuf: boolean }>(
    `select u.id, u.email, j.branchement_id as branchement, j.utilise_le is null as neuf from mcp_jetons j join users u on u.id = j.user_id
     where j.empreinte = $1 and j.type = 'acces' and j.expires_at > now() and j.branchement_id is not null and u.mcp_suspendu_le is null`, [empreinte(v)]);
  if (!p) return null;
  // Un jeton qui a servi le dit : renouveler() distingue ainsi une réponse perdue d'un jeton copié.
  if (p.neuf) await q(`update mcp_jetons set utilise_le = now() where empreinte = $1`, [empreinte(v)]);
  return { id: p.id, email: p.email, branchement: p.branchement };
}

// --- L'usage et ses limites ------------------------------------------------------------------------

// Le jour du site (TIMEZONE) : fuseau() n'accepte que des lettres, « _ », « / », « + » et « - ».
const jour = () => `(now() at time zone '${fuseau()}')::date`;

// Au plus 40 demandes par 10 minutes : vérifié avant de charger les cours.
export const rafale = async (p: Personne): Promise<boolean> => !(await limiter(`mcp:${p.id}`, 40, 600));

// La limite du jour est-elle déjà atteinte ? Une simple lecture, avant de charger les cours ; compter() tranche ensuite.
export async function limiteAtteinte(p: Personne, quoi: 'recherches' | 'lectures', admin: boolean): Promise<boolean> {
  if (admin) return false;
  const r = await one<{ n: number; signes: number }>(`select ${quoi} as n, signes from mcp_usages where user_id = $1 and jour = ${jour()}`, [p.id]);
  if (!r || (Number(r.n) < (quoi === 'lectures' ? LECTURES_JOUR : RECHERCHES_JOUR) && Number(r.signes) < SIGNES_JOUR)) return false;
  await alerter(p);
  return true;
}
// Le formateur l'apprend une fois par jour et par membre : à lui de voir s'il s'agit d'un abus.
async function alerter(p: Personne): Promise<void> { if (await limiter(`mcp-alerte:${p.id}`, 1, 86400)) await prevenir(p); }

// Compte une demande si la limite du jour le permet, en une seule requête : des demandes simultanées ne la dépassent pas.
export async function compter(p: Personne & { branchement: string }, quoi: 'recherches' | 'lectures', signes: number, admin: boolean): Promise<boolean> {
  const max = admin ? 1_000_000 : quoi === 'lectures' ? LECTURES_JOUR : RECHERCHES_JOUR;
  const maxSignes = admin ? 2_000_000_000 : SIGNES_JOUR;
  const passe = await one(
    `insert into mcp_usages (user_id, jour, ${quoi}, signes) values ($1, ${jour()}, 1, $3)
     on conflict (user_id, jour) do update set ${quoi} = mcp_usages.${quoi} + 1, signes = mcp_usages.signes + $3
       where mcp_usages.${quoi} < $2 and mcp_usages.signes < $4 returning user_id`, [p.id, max, signes, maxSignes]);
  if (!passe) {
    await alerter(p);
    return false;
  }
  await q(`update users set mcp_vu_le = now() where id = $1`, [p.id]);
  await q(`update mcp_branchements set vu_le = now() where id = $1`, [p.branchement]);
  return true;
}

async function prevenir(p: Personne): Promise<void> {
  const admins = await q<{ id: string }>(`select id from users where email = any($1::text[])`, [[...adminEmails()]]);
  await notifier(admins.map((a) => a.id), { title: 'MCP: daily limit reached', body: p.email, url: `/admin/membres/${p.id}` });
}

// --- Ce que montrent la page du membre et l'admin -----------------------------------------------------

export interface Branchement { id: string; application: App; created_at: Date; vu_le: Date | null }

export async function branchements(userId: string): Promise<Branchement[]> {
  return q<Branchement>(
    `select b.id, b.application, b.created_at, b.vu_le from mcp_branchements b
     where b.user_id = $1 and exists (select 1 from mcp_jetons j where j.branchement_id = b.id and j.type = 'renouvellement' and j.utilise_le is null and j.expires_at > now())
     order by b.created_at desc`, [userId]);
}

export async function usageDuJour(userId: string): Promise<{ recherches: number; lectures: number }> {
  const r = await one<{ recherches: number; lectures: number }>(`select recherches, lectures from mcp_usages where user_id = $1 and jour = ${jour()}`, [userId]);
  return { recherches: Number(r?.recherches ?? 0), lectures: Number(r?.lectures ?? 0) };
}

// Déconnecte une application du membre ; dit si elle était à lui. Toutes à la fois : toutDebrancher (src/lib/comptes.ts).
export async function debrancher(userId: string, branchement: string): Promise<boolean> {
  return (await q(`delete from mcp_branchements where user_id = $1 and id = $2 returning id`, [userId, branchement])).length > 0;
}

export async function suspendre(userId: string, oui: boolean): Promise<void> {
  await q(`update users set mcp_suspendu_le = ${oui ? 'now()' : 'null'} where id = $1`, [userId]);
  if (oui) await toutDebrancher(userId);
}

export interface UsageMembre { premier: Date | null; dernier: Date | null; suspendu: Date | null; branche: boolean; questions: number; lectures: number; questions30j: number }

export async function usageMembre(userId: string): Promise<UsageMembre> {
  const [r] = await q<UsageMembre>(
    `select u.mcp_premier_le as premier, u.mcp_vu_le as dernier, u.mcp_suspendu_le as suspendu,
       exists (select 1 from mcp_branchements b join mcp_jetons j on j.branchement_id = b.id and j.type = 'renouvellement' and j.utilise_le is null and j.expires_at > now() where b.user_id = u.id) as branche,
       coalesce((select sum(recherches) from mcp_usages where user_id = u.id), 0)::int as questions,
       coalesce((select sum(lectures) from mcp_usages where user_id = u.id), 0)::int as lectures,
       coalesce((select sum(recherches + lectures) from mcp_usages where user_id = u.id and jour > ${jour()} - 30), 0)::int as "questions30j"
     from users u where u.id = $1`, [userId]);
  return r;
}

// Les chiffres de l'admin, sans les administrateurs, comme partout ailleurs.
export async function usageGlobal(): Promise<{ branches: number; actifs30j: number; questions30j: number; abonnes: number }> {
  const [r] = await q<Record<string, number>>(
    `select
       (select count(distinct b.user_id) from mcp_branchements b join users u on u.id = b.user_id
          where not (u.email = any($1::text[])) and exists (select 1 from mcp_jetons j where j.branchement_id = b.id and j.type = 'renouvellement' and j.utilise_le is null and j.expires_at > now()))::int as branches,
       (select count(distinct m.user_id) from mcp_usages m join users u on u.id = m.user_id where not (u.email = any($1::text[])) and m.jour > ${jour()} - 30)::int as actifs,
       (select coalesce(sum(m.recherches + m.lectures), 0) from mcp_usages m join users u on u.id = m.user_id where not (u.email = any($1::text[])) and m.jour > ${jour()} - 30)::int as questions,
       (select count(distinct o.user_id) from orders o join order_items i on i.order_uuid = o.uuid and i.is_fulfillable join users u on u.id = o.user_id
          where o.deleted_at is null and not (u.email = any($1::text[])))::int as abonnes`, [[...adminEmails()]]);
  return { branches: Number(r.branches), actifs30j: Number(r.actifs), questions30j: Number(r.questions), abonnes: Number(r.abonnes) };
}
