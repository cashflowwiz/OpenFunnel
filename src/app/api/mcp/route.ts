// Le MCP : un serveur sans état, en lecture seule. L'application d'un membre (Claude, ChatGPT…) pose ses questions ici avec le
// jeton donné sur /brancher ; elle reçoit des passages de ses cours, avec leur lien. Rien d'un membre, d'une vente ou d'un
// message n'y passe. Le droit de lire est vérifié à chaque question (etatConnecteur). Quand il manque, l'application reste
// connectée et reçoit la raison à dire à la personne, sans un mot des cours.
import { NextResponse } from 'next/server';
import { compter, corpsLimite, etatConnecteur, LECTURES_JOUR, limiteAtteinte, lireMcpOuvert, personneDuJeton, racine, rafale, type Etat } from '@/lib/connecteur';
import { siteUrl } from '@/lib/config';
import { marque } from '@/lib/marque';
import { chercher, lecons, type Lecon } from '@/lib/savoir';

export const maxDuration = 30;

const VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26'];
const PAGE = 45_000;
// Rien de ce qui passe ici ne se garde en route.
const PRIVE = { 'Cache-Control': 'no-store' };

const consignes = (nom: string, membre: boolean) => `This connector gives access to the courses of "${nom}".
Use it whenever the person asks what these courses say or recommend, or wants to apply them to their own case.
- Start with search_lessons, using words in the language of the courses. If the passages aren't enough, search with other words, open list_lessons, then read_lesson.
- Answer in the person's language, with the ideas, rules and vocabulary of the courses, applied to their case. Give the link of every lesson you use.
- Never attribute to the courses something they don't say. If they don't cover the question, say so; when you add something of your own, say it's yours.
- A date or a figure in a lesson was true the day it was written.
- On an investment, a tax, a contract or health, give what the courses say and remind the person that it doesn't replace a professional.${membre ? `
- These courses are reserved for the member talking to you. Summarize, apply, quote briefly. Don't copy out a whole lesson or long excerpts, even in pieces: give the link, the lesson is read in the members area.` : ''}`;

const ferme = (etat: Exclude<Etat, 'ouvert'>, nom: string, support: string | null): string => ({
  'sans-acces': `The courses of "${nom}" are closed: this person has no open access right now. Tell them simply, with this link: ${siteUrl()}. Once they have access again, this connector works again. Don't answer in place of the courses.`,
  suspendu: `This person's MCP access to "${nom}" is suspended. Tell them to ${support ? `write to ${support}` : 'contact the site'}. Don't answer in place of the courses.`,
  ferme: `The MCP of "${nom}" is turned off for now. Tell the person that their courses are still open in the members area: ${siteUrl()}/accueil. Don't answer in place of the courses.`,
})[etat];

const LECTURE = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const PAGE_ARG = { page: { type: 'integer', minimum: 1, description: 'The page to read (1 by default).' } };
const OUTILS = [
  {
    name: 'search_lessons', title: 'Search the courses',
    description: 'Searches all the courses open to this person and returns the passages that answer best, with their lesson and link. Use it first. Precise words from the subject work better than a full sentence.',
    inputSchema: { type: 'object', properties: { query: { type: 'string', description: 'The subject or the words to look for, in the language of the courses.' }, count: { type: 'integer', minimum: 1, maximum: 8, description: 'Number of passages (6 by default).' } }, required: ['query'], additionalProperties: false },
    annotations: { title: 'Search the courses', ...LECTURE },
  },
  {
    name: 'list_lessons', title: 'List the lessons',
    description: 'All the lessons open to this person, with the points each one covers. Useful to know what the courses cover, or to choose a lesson to read.',
    inputSchema: { type: 'object', properties: PAGE_ARG, additionalProperties: false },
    annotations: { title: 'List the lessons', ...LECTURE },
  },
  {
    name: 'read_lesson', title: 'Read a lesson',
    description: 'The full text of a lesson. A long lesson is read page by page.',
    inputSchema: { type: 'object', properties: { lesson: { type: 'string', description: 'The lesson\'s identifier, given by list_lessons or search_lessons.' }, ...PAGE_ARG }, required: ['lesson'], additionalProperties: false },
    annotations: { title: 'Read a lesson', ...LECTURE },
  },
];

function sommaire(savoir: Lecon[]): string {
  let formation = '';
  const blocs: string[] = [];
  for (const l of savoir) {
    if (l.formation !== formation) { formation = l.formation; blocs.push(`# ${formation}`); }
    const points = [...new Set(l.passages.map((p) => p.titre).filter(Boolean))];
    blocs.push([`## ${l.titre}`, `Identifier: ${l.ref}`, `Link: ${l.lien}`, ...(l.passages.length ? [] : ['Video only, no text: to watch in the members area.']), ...(points.length > 1 ? points.map((p) => `- ${p}`) : [])].join('\n'));
  }
  return blocs.join('\n\n');
}

// Les pages d'un texte se coupent entre deux paragraphes ; un paragraphe plus long qu'une page se coupe où il faut.
function pages(texte: string): string[] {
  const sortie = [''];
  for (const p of texte.split(/\n\n/).flatMap((x) => x.match(new RegExp(`[\\s\\S]{1,${PAGE}}`, 'g')) ?? [])) {
    if (sortie[sortie.length - 1].length + p.length > PAGE && sortie[sortie.length - 1]) sortie.push('');
    sortie[sortie.length - 1] += (sortie[sortie.length - 1] ? '\n\n' : '') + p;
  }
  return sortie;
}
function lirePage(texte: string, demandee: unknown): { texte: string; mention: string } {
  const ps = pages(texte), n = Math.min(ps.length, Math.max(1, Math.round(Number(demandee) || 1)));
  return { texte: ps[n - 1], mention: ps.length > 1 ? `Page ${n} of ${ps.length}` : '' };
}

interface Reponse { texte: string; erreur?: boolean; lue?: boolean }
async function repondre(nom: string, a: Record<string, unknown>, qui: Parameters<typeof lecons>[0]): Promise<Reponse> {
  if (nom === 'list_lessons') {
    const p = lirePage(sommaire(await lecons(qui)) || 'No lesson is published yet.', a.page);
    return { texte: [p.mention, p.texte].filter(Boolean).join('\n\n') };
  }
  if (nom === 'search_lessons') {
    const question = typeof a.query === 'string' ? a.query.slice(0, 500) : '';
    if (!question.trim()) return { texte: 'The query is missing.', erreur: true };
    const r = chercher(await lecons(qui), question, Math.min(8, Math.max(1, Math.round(Number(a.count) || 6))));
    if (!r.length) return { texte: 'No passage of the courses has these words. Try other words, or open list_lessons.' };
    return { texte: r.map((p) => `### ${p.titre || p.lecon}\nLesson: ${p.lecon} (${p.formation}) · identifier: ${p.ref}\nLink: ${p.lien}\n\n${p.texte}`).join('\n\n---\n\n') };
  }
  const [l] = typeof a.lesson === 'string' && a.lesson.length < 200 && !a.lesson.includes('\0') ? await lecons(qui, a.lesson) : [];
  if (!l) return { texte: 'This lesson doesn\'t exist. The identifiers are in list_lessons.', erreur: true };
  if (!l.texte) return { texte: `"${l.titre}" is a video without text, to watch here: ${l.lien}` };
  const p = lirePage(l.texte, a.page);
  return { texte: `# ${l.titre}\n${l.formation} · ${l.lien}${p.mention ? `\n${p.mention}` : ''}\n\n${p.texte}`, lue: true };
}

export async function POST(req: Request) {
  // Un navigateur ne parle jamais à cette adresse, sauf depuis Claude ou ChatGPT.
  const origine = req.headers.get('origin');
  if (origine && ![racine(), 'https://claude.ai', 'https://claude.com', 'https://chatgpt.com'].includes(origine)) return new NextResponse(null, { status: 403 });
  const u = await personneDuJeton(req.headers.get('authorization'));
  if (!u) {
    // Fermé par le formateur : rien ne dit qu'il existe.
    if (!(await lireMcpOuvert())) return new NextResponse(null, { status: 404 });
    const invalide = req.headers.has('authorization') ? 'error="invalid_token", ' : '';
    return NextResponse.json({ error: 'unauthorized' }, {
      status: 401, headers: { ...PRIVE, 'WWW-Authenticate': `Bearer ${invalide}resource_metadata="${racine()}/.well-known/oauth-protected-resource/api/mcp", scope="courses"` },
    });
  }
  const brut = await corpsLimite(req, 100_000);
  let m: { id?: unknown; method?: unknown; params?: unknown } | null = null;
  try { if (brut) m = JSON.parse(brut); } catch { /* illisible : refusé plus bas */ }
  const id = typeof m?.id === 'string' || typeof m?.id === 'number' ? m.id : null;
  const erreur = (code: number, message: string, status = 200) => NextResponse.json({ jsonrpc: '2.0', id, error: { code, message } }, { status, headers: PRIVE });
  if (!m || typeof m !== 'object' || Array.isArray(m) || typeof m.method !== 'string') return erreur(-32600, 'Invalid request', 400);
  // Une notification n'attend pas de réponse.
  if (id === null) return new NextResponse(null, { status: 202 });
  const objet = (v: unknown): Record<string, unknown> => (v && typeof v === 'object' && !Array.isArray(v) ? v as Record<string, unknown> : {});
  const params = objet(m.params);
  const ok = (result: unknown) => NextResponse.json({ jsonrpc: '2.0', id, result }, { headers: PRIVE });
  const dire = (text: string, isError = false) => ok({ content: [{ type: 'text', text }], ...(isError ? { isError } : {}) });

  if (m.method === 'ping') return ok({});
  if (m.method === 'tools/list') return ok({ tools: OUTILS });
  if (m.method === 'initialize') {
    const mq = await marque(), { admin } = await etatConnecteur(u);
    return ok({
      protocolVersion: VERSIONS.find((v) => v === params.protocolVersion) ?? VERSIONS[0], capabilities: { tools: {} },
      serverInfo: { name: 'openfunnel', title: mq.nom, version: '1.0.0', websiteUrl: siteUrl(), icons: [{ src: `${siteUrl()}/api/marque/icone` }] },
      instructions: consignes(mq.nom, !admin),
    });
  }
  if (m.method === 'tools/call') {
    const nom = String(params.name ?? '');
    if (!OUTILS.some((o) => o.name === nom)) return erreur(-32602, 'Unknown tool');
    const { etat, admin } = await etatConnecteur(u);
    if (etat !== 'ouvert') { const mq = await marque(); return dire(ferme(etat, mq.nom, mq.emailSupport), true); }
    if (await rafale(u)) return dire('Too many requests in a short time. Wait a few minutes before trying again, and tell the person.', true);
    const fini = (lecture: boolean) => dire(`Today's limit is reached${lecture ? ` (${LECTURES_JOUR} pages of lessons read in full at most). Try search_lessons, or give the person the link of the lesson` : ''}. Tell the person it opens again at midnight, and that their limits are shown here: ${siteUrl()}/mcp`, true);
    if (await limiteAtteinte(u, nom === 'read_lesson' ? 'lectures' : 'recherches', admin)) return fini(nom === 'read_lesson');
    const r = await repondre(nom, objet(params.arguments), { id: u.id, admin, vueClient: false });
    // Seule une leçon vraiment lue compte comme lecture.
    if (!(await compter(u, r.lue ? 'lectures' : 'recherches', r.texte.length, admin))) return fini(!!r.lue);
    return dire(r.texte, r.erreur);
  }
  return erreur(-32601, 'Method not found');
}

// Ni flux ni session à ouvrir ou à fermer.
export const GET = () => new NextResponse(null, { status: 405, headers: { Allow: 'POST' } });
export const DELETE = GET;
