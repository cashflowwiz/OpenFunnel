// Le texte des leçons publiées, tel que le MCP le donne à l'application d'un membre (src/app/api/mcp).
// Il est relu en base à chaque question : une leçon publiée ou corrigée est connue aussitôt. Les droits sont ceux de
// l'espace (produitsAccessibles) : une leçon que la personne ne peut pas ouvrir n'apparaît nulle part. Seul ce que le
// formateur écrit y entre : aucun commentaire ni message d'un membre, qui pourrait donner des ordres à l'application.
import 'server-only';
import { q } from './db';
import { siteUrl } from './config';
import { parties } from './markdown';
import { produitsAccessibles } from './contenu';

type Qui = Parameters<typeof produitsAccessibles>[0];

export interface Lecon { ref: string; titre: string; formation: string; section: string; lien: string; texte: string; passages: Passage[] }
export interface Passage { titre: string; lien: string; texte: string }

// Le texte enregistré, sans ce qui ne se lit pas : une vidéo part, une image laisse sa légende, une question à dérouler devient un titre.
export function enMots(source: string): string {
  return (source ?? '').replace(/\r\n/g, '\n')
    .replace(/^@video .*$/gm, '')
    .replace(/!\[([^\]\n]{0,500})\]\([^)\n]{0,2000}\)/g, (_, legende: string) => (legende.trim() ? `[Image: ${legende.trim()}]` : ''))
    .replace(/^\+\+\+ +(.+)$/gm, '### $1').replace(/^\+\+\+[ \t]*$/gm, '')
    .replace(/\n{3,}/g, '\n\n').trim();
}

const TAILLE = 3200;
const MORCEAUX = new RegExp(`[\\s\\S]{1,${TAILLE}}(?=\\s|$)|[\\s\\S]{1,${TAILLE}}`, 'g');

// Un long passage se coupe entre deux paragraphes ; un paragraphe trop long (une transcription collée d'un bloc), entre deux
// mots. Sans quoi une recherche rendrait la leçon entière, sans compter comme une lecture.
function couper(texte: string): string[] {
  const sortie: string[] = [];
  let bloc = '';
  for (const p of texte.split(/\n{2,}/).flatMap((x) => (x.length > TAILLE ? x.match(MORCEAUX) ?? [] : [x]))) {
    if (bloc && bloc.length + p.length > TAILLE) { sortie.push(bloc); bloc = ''; }
    bloc += (bloc ? '\n\n' : '') + p;
  }
  if (bloc.trim()) sortie.push(bloc);
  return sortie;
}

function passagesDe(texte: string, lien: string): Passage[] {
  const sortie: Passage[] = [];
  let titre = '', corps: string[] = [];
  const poser = () => {
    const t = corps.join('\n').trim();
    if (t) for (const morceau of couper(t)) sortie.push({ titre, lien, texte: morceau });
    corps = [];
  };
  for (const ligne of texte.split('\n')) {
    const t = /^#{1,4} +(\S.*)$/.exec(ligne.trimEnd());
    if (t) { poser(); titre = t[1]; } else corps.push(ligne);
  }
  poser();
  return sortie;
}

// Les leçons ouvertes à cette personne ; ou une seule, par sa référence « formation/leçon ».
export async function lecons(u: Qui, ref: string | null = null): Promise<Lecon[]> {
  const acces = [...(await produitsAccessibles(u))];
  if (!acces.length) return [];
  const rows = await q<{ slug: string; title: string; body_md: string; produit: string; pslug: string; section: string }>(
    `select l.slug, l.title, l.body_md, p.title as produit, p.slug as pslug, s.title as section
     from lessons l join products p on p.id = l.product_id join sections s on s.id = l.section_id
     where l.published and p.published and p.id::text = any(string_to_array($1, ',')) and ($2::text is null or p.slug || '/' || l.slug = $2)
     order by p.position, p.created_at, s.position, s.title, l.position, l.created_at`, [acces.join(','), ref]);
  return rows.map((r) => {
    const lien = `${siteUrl()}/p/${r.pslug}/${r.slug}`;
    // Une leçon en plusieurs parties a un onglet par partie : chaque passage mène au sien.
    const decoupe = parties(r.body_md);
    const passages = decoupe.length
      ? decoupe.flatMap((x, i) => passagesDe(enMots(x.texte), i ? `${lien}?onglet=${x.cle}` : lien).map((p) => ({ ...p, titre: p.titre || x.titre })))
      : passagesDe(enMots(r.body_md), lien);
    return { ref: `${r.pslug}/${r.slug}`, titre: r.title, formation: r.produit, section: r.section, lien, texte: enMots(r.body_md), passages };
  });
}

// --- La recherche : les mots de la question, pondérés par leur rareté dans tout le savoir (BM25) -------------------

const VIDES = new Set(('a an and are as at be by can do does for from has have he her his how i in is it its me my no not of on or our she should so than that the their them then there these they this to was we were what when which who why will with would you your ' +
  'au aux avec ce ces cet cette comment dans de des du elle en est et il ils je la le les leur ma mais mes moi mon ne nos notre nous ont ou par pas plus pour pourquoi qu que quel quelle qui quoi sa se ses si son sont sur ta tes toi ton tu un une vos votre vous').split(' '));

// Le chinois, le japonais et le thaï s'écrivent sans espaces : leurs mots se comptent deux signes à la fois.
const SANS_ESPACES = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}]+|[^\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}]+/gu;

export function mots(texte: string): string[] {
  const m = texte.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').replace(/œ/g, 'oe').replace(/ß/g, 'ss').match(/[\p{L}\p{M}\p{N}]+/gu) ?? [];
  return m.flatMap((x) => (x.match(SANS_ESPACES) ?? []).flatMap((y) => {
    if (!/^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}]/u.test(y)) return VIDES.has(y) || (y.length < 2 && !/\p{N}/u.test(y)) ? [] : [y];
    const signes = [...y];
    return signes.length < 2 ? signes : signes.slice(1).map((c, i) => signes[i] + c);
  }));
}

// Un mot compte entier (sans son pluriel) et, moitié moins, par son début : « investing » trouve « investment ».
function termes(texte: string): Map<string, number> {
  const t = new Map<string, number>();
  for (const x of mots(texte)) {
    const entier = x.length > 3 ? x.replace(/(?:s|x)$/, '') : x;
    t.set(`=${entier}`, (t.get(`=${entier}`) ?? 0) + 1);
    if (entier.length > 5) t.set(`~${entier.slice(0, 6)}`, (t.get(`~${entier.slice(0, 6)}`) ?? 0) + 1);
  }
  return t;
}

export interface Trouve extends Passage { lecon: string; ref: string; formation: string; score: number }

export function chercher(savoir: Lecon[], question: string, combien = 6): Trouve[] {
  const docs = savoir.flatMap((l) => l.passages.map((p) => {
    const t = termes(p.texte);
    // Le titre du passage compte triple, celui de la leçon double.
    for (const [titre, poids] of [[p.titre, 3], [l.titre, 2]] as const) for (const [k, n] of termes(titre)) t.set(k, (t.get(k) ?? 0) + n * poids);
    return { l, p, t, long: [...t.values()].reduce((a, b) => a + b, 0) };
  }));
  if (!docs.length) return [];
  const moyen = docs.reduce((a, d) => a + d.long, 0) / docs.length;
  const demande = [...termes(question).keys()].map((k) => {
    const n = docs.filter((d) => d.t.has(k)).length;
    return { k, idf: Math.log(1 + (docs.length - n + 0.5) / (n + 0.5)) * (k[0] === '~' ? 0.5 : 1) };
  });
  return docs.map(({ l, p, t, long }) => {
    let score = 0;
    for (const { k, idf } of demande) {
      const f = t.get(k);
      if (f) score += (idf * f * 2.2) / (f + 1.2 * (0.25 + (0.75 * long) / moyen));
    }
    return { ...p, lecon: l.titre, ref: l.ref, formation: l.formation, score };
  }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score).slice(0, combien);
}
