// Lancer un site chez ExtraOrbital sans terminal, et le mettre à jour : ce que fait https://openfunnel.org/launch.
//
// La personne donne un nom et autorise l'accès chez ExtraOrbital. La page enchaîne ensuite les étapes, une requête chacune :
// créer le projet et sa base, y verser le code publié sur GitHub, poser un code d'installation tiré au hasard, mettre en
// ligne, attendre que le site réponde. Une mise à jour retrouve le site, y verse le dernier code et le remet en ligne :
// sa base, ses réglages et ses secrets restent chez ExtraOrbital, rien n'y touche.
//
// L'accès reçu ouvre le compte ExtraOrbital pendant une heure au plus. Il n'est ni gardé ni écrit dans un journal : il voyage
// chiffré dans un cookie que la page elle-même ne peut pas lire (route.ts), et il en disparaît dès que le site est en ligne.
import { createHash, randomBytes, randomInt, timingSafeEqual } from 'node:crypto';
import { enLettresSimples } from '@/lib/lettres';

export const EO = 'https://extraorbital.dev';
const OUTILS = `${EO}/mcp`, AUTORISATION = `${EO}/api/auth`;

export const APPS = {
  openfunnel: { nom: 'OpenFunnel', depot: 'cashflowwiz/OpenFunnel', page: '/launch' },
  openskool: { nom: 'OpenSkool', depot: 'cashflowwiz/OpenSkool', page: '/launch/openskool' },
} as const;
export type App = keyof typeof APPS;
export const estApp = (v: unknown): v is App => typeof v === 'string' && Object.hasOwn(APPS, v);
/** La page de ce lancement, dans sa langue : /launch, /fr/launch. Celle d'OpenSkool n'existe qu'en anglais. */
export const pageDe = ({ app, langue }: Pick<Lancement, 'app' | 'langue'>) => (langue && app === 'openfunnel' ? `/${langue}/launch` : APPS[app].page);
export const estLangue = (v: unknown): v is string => typeof v === 'string' && /^[a-z]{2}$/.test(v);

export type Etape = 'accord' | 'projet' | 'code' | 'envoi' | 'construction' | 'ouverture' | 'pret';
export interface Lancement {
  app: App;
  langue?: string;
  quoi: 'neuf' | 'maj';
  etape: Etape;
  debut: number;
  projet?: string;
  // L'aller-retour d'autorisation, puis l'accès qui en revient.
  etat?: string; verifieur?: string; acces?: string; fin?: number; email?: string;
  code?: string; version?: number; adresse?: string; essais?: number;
  choix?: string[];
  erreur?: Erreur;
}
/** Un texte que la personne lit. La page porte sa traduction (site/pages.mjs les relève ici) ; {…} y attend le mot donné avec. */
export const dit = (texte: string) => texte;
export interface Erreur { texte: string; mot?: string; lien?: string; genre?: 'nom' | 'accord' }

export const DUREE = 3600;
const alea = () => randomBytes(32).toString('base64url');
const memes = (a: string, b: string) => { const x = createHash('sha256').update(a).digest(), y = createHash('sha256').update(b).digest(); return timingSafeEqual(x, y); };

/** Un nom tapé (« My Academy ») devient un nom de projet (my-academy) ; null s'il n'en reste pas de quoi faire une adresse. */
export function nomDeProjet(v: unknown): string | null {
  const n = enLettresSimples(String(v ?? '')).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '');
  return /^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/.test(n) ? n : null;
}

// ── L'autorisation (OAuth 2.1 avec PKCE) ─────────────────────────────────────────────────────────────────────────────
// Le client se décrit à sa propre adresse (Client ID Metadata Document) : rien n'est inscrit d'avance chez ExtraOrbital,
// qui refuse une fiche dont une adresse mène à un autre site que le sien.
export const client = (site: string, app: App) => ({
  client_id: `${site}/launch/${app}.json`, client_name: APPS[app].nom, client_uri: `${site}${APPS[app].page}`, logo_uri: `${site}/img/icone.svg`,
  redirect_uris: [`${site}/launch/callback`], grant_types: ['authorization_code'], response_types: ['code'],
  scope: 'eo:deploy', token_endpoint_auth_method: 'none', application_type: 'web',
});

export function demander(site: string, app: App, quoi: Lancement['quoi'], projet?: string, langue?: string): { l: Lancement; adresse: string } {
  const l: Lancement = { app, quoi, etape: 'accord', debut: Date.now(), etat: alea(), verifieur: alea(), ...(projet ? { projet } : {}), ...(langue ? { langue } : {}) };
  const c = client(site, app);
  return { l, adresse: `${AUTORISATION}/oauth2/authorize?${new URLSearchParams({
    response_type: 'code', client_id: c.client_id, redirect_uri: c.redirect_uris[0], scope: c.scope, state: l.etat!,
    code_challenge: createHash('sha256').update(l.verifieur!).digest('base64url'), code_challenge_method: 'S256', resource: OUTILS })}` };
}

export async function accorder(site: string, l: Lancement, p: URLSearchParams): Promise<Lancement> {
  const { etat, verifieur, ...reste } = l;
  const non = (texte: string): Lancement => ({ ...reste, erreur: { texte, genre: 'accord' } });
  if (l.etape !== 'accord' || !etat || !verifieur || !memes(p.get('state') ?? '', etat)) return non(dit('That approval did not come from this page. Start again.'));
  if (p.get('error') === 'access_denied') return non(dit('You didn’t allow access, so nothing was created.'));
  const code = p.get('code');
  if (!code || (p.get('iss') && p.get('iss') !== AUTORISATION)) return non(dit('ExtraOrbital did not confirm the access. Try again.'));
  const c = client(site, l.app);
  const r = await fetch(`${AUTORISATION}/oauth2/token`, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' }, signal: AbortSignal.timeout(20_000),
    body: new URLSearchParams({ grant_type: 'authorization_code', code, redirect_uri: c.redirect_uris[0], client_id: c.client_id, code_verifier: verifieur, resource: OUTILS }) }).catch(() => null);
  const j = r?.ok ? ((await r.json().catch(() => null)) as { access_token?: string; expires_in?: number } | null) : null;
  if (!j?.access_token) return non(dit('ExtraOrbital did not confirm the access. Try again.'));
  return { ...reste, etape: 'projet', debut: Date.now(), acces: j.access_token, fin: Date.now() + Math.min(Number(j.expires_in) || DUREE, DUREE) * 1000 };
}

// ── Les outils d'ExtraOrbital ──────────────────────────────────────────────────────────────────────────────────────
export interface Reponse { refus: boolean; texte: string; donnees: Record<string, unknown> | null }
export type Outil = (nom: string, args?: Record<string, unknown>) => Promise<Reponse>;
export class AccesPerdu extends Error {}

export const outils = (acces: string): Outil => async (nom, args = {}) => {
  const r = await fetch(OUTILS, { method: 'POST', signal: AbortSignal.timeout(110_000), body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: nom, arguments: args } }),
    headers: { Authorization: `Bearer ${acces}`, 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', 'MCP-Protocol-Version': '2025-06-18' } });
  if (r.status === 401) throw new AccesPerdu();
  const brut = await r.text();
  const bloc = brut.trimStart().startsWith('{') ? brut : brut.split('\n').filter((x) => x.startsWith('data:')).map((x) => x.slice(5).trim()).filter(Boolean).at(-1);
  const j = JSON.parse(bloc ?? 'null') as { result?: { isError?: boolean; content?: { type: string; text?: string }[] }; error?: { message?: string } } | null;
  if (!r.ok || !j?.result) return { refus: true, texte: j?.error?.message ?? `ExtraOrbital answered ${r.status}.`, donnees: null };
  const texte = (j.result.content ?? []).filter((c) => c.type === 'text').map((c) => c.text ?? '').join('\n');
  let donnees: Reponse['donnees'] = null;
  try { donnees = JSON.parse(texte); } catch { /* un texte simple */ }
  return { refus: Boolean(j.result.isError), texte, donnees };
};

/** Le refus d'ExtraOrbital, avec ses mots, et le lien qu'il donne (ajouter une carte, relever un plafond) s'il mène bien chez lui. */
function refus(l: Lancement, r: Reponse): Lancement {
  const lien = /https:\/\/extraorbital\.dev\/[^\s"'<>)\]]*/.exec(r.texte)?.[0];
  const texte = r.texte.replace(/^Error:\s*/, '').replace(/https:\/\/\S+/g, '').replace(/\s+/g, ' ').trim().slice(0, 300);
  return { ...l, erreur: { ...(texte ? { texte: dit('ExtraOrbital says: {message}'), mot: texte } : { texte: dit('Something went wrong at ExtraOrbital. Try again.') }), ...(lien ? { lien } : {}) } };
}

// ── Les étapes ──────────────────────────────────────────────────────────────────────────────────────────────────────
// Le message d'une version dit d'où elle vient : c'est à lui qu'une mise à jour reconnaît les sites lancés d'ici.
const message = (app: App) => `${APPS[app].nom}, from openfunnel.org/launch`;
const appDe = (m: unknown): App | null => (Object.keys(APPS) as App[]).find((a) => m === message(a)) ?? null;

/** Remplace le contenu de l'aperçu par le code publié : rien de ce que la personne a tapé n'entre dans cette commande. */
export const verser = (app: App) => `set -e
cd /home/boxd/app
pm2 stop dev deps >/dev/null 2>&1 || true
T=$(mktemp -d)
curl -fsSL --retry 2 https://codeload.github.com/${APPS[app].depot}/tar.gz/refs/heads/main -o "$T/code.tgz"
mkdir "$T/code"
tar xzf "$T/code.tgz" -C "$T/code" --strip-components=1
test -f "$T/code/package.json"
find . -mindepth 1 -maxdepth 1 ! -name .git ! -name .extraorbital.json -exec rm -rf {} +
cp -a "$T/code/." .
rm -rf "$T"
echo versé`;

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
/** 16 signes sans lettre ni chiffre qui se confondent (80 bits), par groupes de quatre. */
export const tirerCode = (): string => Array.from({ length: 16 }, () => ALPHABET[randomInt(ALPHABET.length)]).join('').replace(/(.{4})(?=.)/g, '$1-');

type Projet = { projectId: string; production?: { url?: string } | null; previews?: { branch: string; createdAt?: string }[] };
const nu = (l: Lancement): Lancement => { const { acces: _a, fin: _f, etat: _e, verifieur: _v, essais: _n, choix: _c, erreur: _r, ...reste } = l; return reste; };

/** Les sites lancés d'ici dans ce compte, avec le logiciel de chacun. */
async function sites(o: Outil): Promise<{ projet: string; app: App }[] | Reponse> {
  const r = await o('list_projects');
  if (r.refus || !Array.isArray(r.donnees)) return r;
  const enLigne = (r.donnees as unknown as Projet[]).filter((p) => p.production), trouves: { projet: string; app: App }[] = [];
  for (let i = 0; i < enLigne.length; i += 8) {
    const lot = await Promise.all(enLigne.slice(i, i + 8).map(async (p) => {
      const v = await o('list_deployments', { project: p.projectId });
      const app = Array.isArray(v.donnees) ? (v.donnees as unknown as { message?: string }[]).map((x) => appDe(x.message)).find(Boolean) : null;
      return app ? { projet: p.projectId, app } : null;
    }));
    trouves.push(...lot.filter((x) => x !== null));
  }
  return trouves;
}

/** Fait l'étape suivante, et rend l'état qui en sort. Rejouée après une réponse perdue, une étape ne casse rien. */
export async function avancer(avant: Lancement, o: Outil, repond: (adresse: string) => Promise<boolean>): Promise<Lancement> {
  const { erreur: _, ...l } = avant as Lancement;
  const projet = l.projet;
  switch (l.etape) {
    case 'projet': {
      if (l.quoi === 'maj') {
        const s = await sites(o);
        if (!Array.isArray(s)) return refus(l, s);
        const voulu = s.find((x) => x.projet === projet) ?? (s.length === 1 ? s[0] : null);
        if (voulu) return { ...l, projet: voulu.projet, app: voulu.app, choix: undefined, etape: 'code' };
        if (!s.length) return { ...l, erreur: { texte: dit('No site launched from this page was found in your ExtraOrbital account.'), genre: 'accord' } };
        return { ...l, projet: undefined, choix: s.map((x) => x.projet) };
      }
      const [r, qui] = await Promise.all([o('create_project', { name: projet, resources: ['neon'] }), o('whoami').catch(() => null)]);
      let cree = (r.donnees as { project?: Projet } | null)?.project?.projectId;
      if (r.refus) {
        if (!/already exists/i.test(r.texte)) return refus(l, r);
        // Sa réponse a pu se perdre en route : un projet né depuis l'autorisation, jamais mis en ligne, est celui de ce lancement.
        const p = (await o('get_project', { project: projet })).donnees as Projet | null;
        const ne = Date.parse(p?.previews?.find((v) => v.branch === 'default')?.createdAt ?? '');
        if (!p || p.production || !(ne >= l.debut)) return { ...l, erreur: { texte: dit('You already have a project called {name}. Pick another name.'), mot: projet, genre: 'nom' } };
        cree = p.projectId;
      }
      const moi = qui?.donnees as { user?: { email?: string } } | null | undefined;
      return { ...l, projet: cree ?? projet, email: moi?.user?.email, etape: 'code' };
    }
    case 'code': {
      let r = await o('Bash', { project: projet, command: verser(l.app), timeout: 100_000 });
      // L'aperçu d'un projet s'efface après une journée : il se refait à vide, le code publié prend sa place.
      if (r.refus && /no preview/i.test(r.texte)) {
        const a = await o('create_preview', { project: projet, branch: 'default', from: 'template' });
        if (a.refus) return refus(l, a);
        r = await o('Bash', { project: projet, command: verser(l.app), timeout: 100_000 });
      }
      if (r.refus) return /\[exit \d+\]/.test(r.texte) ? { ...l, erreur: { texte: dit('The code could not be fetched from GitHub. Try again.') } } : refus(l, r);
      if (l.quoi === 'maj') return { ...l, etape: 'envoi' };
      const code = tirerCode(), v = await o('env_set', { project: projet, set: { SETUP_TOKEN: code } });
      return v.refus ? refus(l, v) : { ...l, code, etape: 'envoi' };
    }
    case 'envoi': {
      const r = await o('deploy', { project: projet, message: message(l.app) }), d = r.donnees as { version?: number; url?: string } | null;
      if (r.refus) return refus(l, r);
      return d?.version ? { ...l, version: d.version, adresse: d.url, etape: 'construction' } : { ...l, erreur: { texte: dit('ExtraOrbital did not start the build. Try again.') } };
    }
    case 'construction': {
      const r = await o('deployment_status', { project: projet, version: l.version, wait: true }), d = r.donnees as { status?: string; url?: string } | null;
      if (r.refus) return refus(l, r);
      if (d?.status === 'ready') return { ...l, adresse: d.url ?? l.adresse, etape: 'ouverture', essais: 0 };
      // Le bouton « Try again » relance une mise en ligne, pas l'attente de celle qui a échoué.
      return d?.status === 'failed' ? { ...l, erreur: { texte: dit('The build failed on ExtraOrbital. Try again.') }, etape: 'envoi' } : l;
    }
    case 'ouverture': {
      const essais = (l.essais ?? 0) + 1;
      return (await repond(l.adresse!)) || essais >= 6 ? { ...nu(l), etape: 'pret' } : { ...l, essais };
    }
    default: return l;
  }
}

/** Ce que la page reçoit : jamais l'accès, ni de quoi en obtenir un. Le code d'installation n'y entre qu'à la fin. */
export function vue(l: Lancement | null) {
  if (!l || (l.etape === 'accord' && !l.erreur)) return { etape: null };
  const { app, quoi, etape, projet, adresse, erreur, choix } = l;
  return { app, quoi, etape, projet, erreur, choix, ...(etape === 'pret' ? { adresse, code: l.code, email: l.email } : {}) };
}
