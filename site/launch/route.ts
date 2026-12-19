// Les adresses de la page de lancement : openfunnel.org/launch/… etude/mettre-en-ligne.sh les pose dans l'application au
// moment de la mise en ligne (src/app/launch/[quoi]/) ; elles n'existent que là, jamais dans le site de quelqu'un d'autre.
//
//   GET   openfunnel.json, openskool.json   ce que la page dit d'elle à ExtraOrbital
//   POST  start                             un nom, ou une mise à jour : part demander l'accès
//   GET   callback                          le retour d'ExtraOrbital
//   GET   state                             où en est le lancement
//   POST  step                              fait l'étape suivante
import { cookies } from 'next/headers';
import { NextResponse, type NextRequest } from 'next/server';
import { EN_PROD, siteUrl } from '@/lib/config';
import { chiffrer, dechiffrer } from '@/lib/reglages';
import { ipDe, limiter } from '@/lib/securite';
import { AccesPerdu, accorder, avancer, client, demander, dit, DUREE, estApp, estLangue, nomDeProjet, outils, pageDe, vue, type App, type Lancement } from './lancement';

export const dynamic = 'force-dynamic';
export const maxDuration = 120;
type Contexte = { params: Promise<{ quoi: string }> };

// L'état entier, accès compris, vit chez la personne : chiffré, illisible pour la page, envoyé à ces seules adresses.
const COOKIE = 'launch', SORTE = 'lancement';
async function lire(): Promise<Lancement | null> {
  const brut = (await cookies()).get(COOKIE)?.value, clair = brut ? dechiffrer(brut) : null;
  if (!clair) return null;
  const { sorte, ...l } = JSON.parse(clair) as Lancement & { sorte?: string };
  return sorte === SORTE && Date.now() - l.debut < DUREE * 1000 ? l : null;
}
async function ecrire(l: Lancement): Promise<void> {
  (await cookies()).set(COOKIE, chiffrer(JSON.stringify({ ...l, sorte: SORTE })), { httpOnly: true, secure: EN_PROD, sameSite: 'lax', path: '/launch', maxAge: DUREE });
}
const vers = (chemin: string) => NextResponse.redirect(new URL(chemin, siteUrl()), 303);
const introuvable = () => new NextResponse('Not found', { status: 404 });

export async function GET(req: NextRequest, { params }: Contexte) {
  const { quoi } = await params;
  const app = quoi.replace(/\.json$/, '');
  if (quoi.endsWith('.json') && estApp(app)) return NextResponse.json(client(siteUrl(), app));
  if (quoi === 'state') return NextResponse.json(vue(await lire()));
  if (quoi === 'callback') {
    const l = await lire();
    if (!l) return vers('/launch#expired');
    const suite = await accorder(siteUrl(), l, req.nextUrl.searchParams);
    await ecrire(suite);
    return vers(`${pageDe(l)}#go`);
  }
  return introuvable();
}

export async function POST(req: NextRequest, { params }: Contexte) {
  const { quoi } = await params;
  // Seule la page elle-même agit ici : un autre site ne peut ni lancer, ni faire avancer un lancement.
  if (req.headers.get('origin') !== new URL(siteUrl()).origin) return new NextResponse('Forbidden', { status: 403 });
  const ip = ipDe(req.headers);

  if (quoi === 'start') {
    const f = await req.formData(), app: App = estApp(f.get('app')) ? (f.get('app') as App) : 'openfunnel', sorte = f.get('what') === 'update' ? 'maj' : 'neuf';
    const lang = f.get('lang'), langue = estLangue(lang) ? lang : undefined, page = pageDe({ app, langue });
    if (!(await limiter(`launch-start:${ip}`, 20, 600))) return vers(`${page}#wait`);
    const projet = nomDeProjet(f.get('name'));
    if (sorte === 'neuf' && !projet) return vers(`${page}#name`);
    // Un accès encore bon sert une deuxième fois (un nom déjà pris, un site à choisir) : rien à autoriser de nouveau.
    const l = await lire();
    if (l?.acces && l.fin && l.fin - Date.now() > 600_000) {
      await ecrire({ app, langue, quoi: sorte, etape: 'projet', debut: l.debut, projet: projet ?? undefined, acces: l.acces, fin: l.fin });
      return vers(`${page}#go`);
    }
    const d = demander(siteUrl(), app, sorte, sorte === 'neuf' ? projet! : undefined, langue);
    await ecrire(d.l);
    return NextResponse.redirect(d.adresse, 303);
  }

  if (quoi === 'step') {
    if (!(await limiter(`launch-step:${ip}`, 120, 600))) return NextResponse.json({ message: dit('Too many attempts. Wait a few minutes, then try again.') }, { status: 429 });
    const l = await lire();
    if (!l?.acces) return NextResponse.json(vue(l));
    let suite: Lancement;
    try { suite = await avancer(l, outils(l.acces), repond); } catch (e) {
      if (!(e instanceof AccesPerdu)) throw e;
      suite = { app: l.app, langue: l.langue, quoi: l.quoi, etape: 'accord', debut: l.debut, erreur: { texte: dit('Your access ended. Allow it again.'), genre: 'accord' } };
    }
    await ecrire(suite);
    return NextResponse.json(vue(suite));
  }
  return introuvable();
}

/** Le site neuf répond-il ? Une adresse d'ExtraOrbital seulement : celle d'un domaine à soi dépend de ses propres réglages. */
async function repond(adresse: string): Promise<boolean> {
  const u = URL.canParse(adresse) ? new URL(adresse) : null;
  if (!u || u.protocol !== 'https:' || !u.hostname.endsWith('.extraorbital-apps.com')) return true;
  for (let i = 0; i < 8; i++) {
    const r = await fetch(new URL('/installation', u), { redirect: 'manual', signal: AbortSignal.timeout(15_000) }).catch(() => null);
    if (r && r.status < 400) return true;
    await new Promise((f) => setTimeout(f, 1200));
  }
  return false;
}
