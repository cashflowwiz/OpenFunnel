// Les pages du site public, dans chaque langue. build.mjs les écrit ; traductions.mjs contrôle leurs traductions.
//
//   index.html                     l'accueil et ses onglets. Son <style> et sa barre servent à toutes les pages.
//   features/*.md, compare/*.md    une page par fonction, une par concurrent, en anglais
//   ecrans.mjs, designs/           les écrans du produit, redessinés en HTML, et les designs qui les habillent
//   article.css                    la mise en page de ces deux familles
//   launch/                        la page de lancement : /launch, /fr/launch, et /launch/openskool pour OpenSkool
//   ../CHANGELOG.md                l'onglet « Updates » de l'accueil
//   i18n/<langue>/                 les mêmes pages traduites, et strings.json : toutes les phrases courtes du site
//
// Une phrase à traduire est entre {{ }} dans index.html, et passe par dire() ici. Sa clé est la phrase anglaise elle-même :
// quand l'anglais change, l'ancienne traduction ne sert plus, et la phrase s'affiche en anglais jusqu'à la nouvelle.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Marked } from 'marked';
import { choixDesign, ecran } from './ecrans.mjs';
import { ANGLAIS, LANGUES } from './langues.mjs';

export const ICI = dirname(fileURLToPath(import.meta.url));
export const SITE = 'https://openfunnel.org';
const DEPOT = 'https://github.com/cashflowwiz/OpenFunnel';
const OPENSKOOL = 'https://openskool.eo.live';
const LANCER = '/launch';
const DEMO = '/f/launch-workshop';
// ExtraOrbital pose son badge de lui-même sur ses adresses en eo.live, pas sur un domaine à soi : ici, c'est la page qui le porte.
const BADGE = '<script src="https://extraorbital.dev/badge.js?v=1" data-eo-badge data-project="openfunnel" data-kind="production" defer></script>';
const ONGLETS = ['features', 'screens', 'compare', 'updates', 'mission', 'launch'];
const GENRES = ['features', 'compare'];
const DEHORS = ' target="_blank" rel="noopener"';

// Une langue entre sur le site avec son strings.json.
const dicoDe = (L) => join(ICI, 'i18n', L.code, 'strings.json');
export const ouvertes = LANGUES.filter((L) => L === ANGLAIS || existsSync(dicoDe(L)));

// Une faute arrête la fabrication. Ce qui reste à traduire ne l'arrête pas : la page garde l'anglais à cet endroit.
export const restes = new Map(ouvertes.map((L) => [L, new Set()]));
export const fautes = [];
const faute = (ou, quoi) => { fautes.push(`${ou} : ${quoi}`); };

const lire = (...p) => readFileSync(join(ICI, ...p), 'utf8');
const ech = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const estDate = (s) => /^\d{4}-\d\d-\d\d$/.test(s) && !Number.isNaN(Date.parse(s));
const laDate = (L, s) => new Date(`${s}T12:00:00Z`).toLocaleDateString(L === ANGLAIS ? 'en-US' : `${L.tag}-u-nu-latn`, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
const ancre = (s) => s.toLowerCase().replace(/&[a-z#0-9]+;/g, '').replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// ── Les phrases courtes ─────────────────────────────────────────────────────────────────────────────────────
export const phrases = new Set();
export const dictionnaires = new Map(ouvertes.map((L) => {
  if (L === ANGLAIS) return [L, {}];
  try { return [L, JSON.parse(readFileSync(dicoDe(L), 'utf8'))]; } catch (e) { faute(`i18n/${L.code}/strings.json`, `illisible, ${e.message}`); return [L, {}]; }
}));
function dire(L, anglais) {
  phrases.add(anglais);
  if (L === ANGLAIS) return anglais;
  const traduite = dictionnaires.get(L)[anglais];
  if (!traduite) restes.get(L).add(`phrase : ${anglais}`);
  return traduite || anglais;
}
// Dans une phrase qui a des balises, chacune devient un numéro (« Or <1>try it</1>. ») que la traduction place où il faut.
function traduire(L, html) {
  const balises = [], ouvertes = [];
  const cle = html.replace(/<(\/?)([a-z]+)\b[^>]*>/g, (balise, fin, nom) => {
    if (fin) return `</${ouvertes.pop()}>`;
    ouvertes.push(balises.push({ balise, nom }));
    return `<${balises.length}>`;
  });
  return dire(L, cle).replace(/&(?!#?\w+;)/g, '&amp;').replace(/<(\/?)(\d+)>/g, (_, fin, n) => (fin ? `</${balises[n - 1].nom}>` : balises[n - 1].balise));
}
const poserPhrases = (L, html) => html
  .replace(/="\{\{([\s\S]*?)\}\}"/g, (_, s) => `="${ech(dire(L, s))}"`)
  .replace(/\{\{([\s\S]*?)\}\}/g, (_, s) => traduire(L, s));
// OpenFunnel est en anglais : une page dans une autre langue le dit, là où l'on se décide.
const EN_ANGLAIS = 'The software itself is in English.';
phrases.add(EN_ANGLAIS);
const enAnglais = (L) => (L === ANGLAIS ? '' : `${L.serre ? '' : ' '}${dire(L, EN_ANGLAIS)}`);

// Les apostrophes, les guillemets et les espaces d'imprimerie, dans le texte seulement : ni dans une balise, ni dans un script, ni dans du code.
// Un mot composé dont un bout est très court ne se coupe pas au trait d'union : ni « e- / mail », ni « vendez- / le ».
// Une lettre emporte ses signes (\p{M}) : en hindi, les voyelles s'écrivent avec.
const INSECABLE = /(?<![\p{L}\p{M}\p{N}-])(?:(?:\p{L}\p{M}*){1,2}-[\p{L}\p{M}\p{N}]+|[\p{L}\p{M}\p{N}]+-(?:(?:\p{L}\p{M}*){1,3}|\p{N}+))(?![\p{L}\p{M}\p{N}-])/gu;
function signes(L, ou, texte) {
  let t = texte.replace(/&#39;|'/g, '’').replace(/&quot;/g, '"').replace(/"([^"]*)"/g, `${L.guillemets[0]}$1${L.guillemets[1]}`);
  if (t.includes('"')) faute(ou, `guillemet sans son pareil : ${t.trim().slice(0, 60)}`);
  if (L !== ANGLAIS) t = t.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/(\d) (?=[$€%]|USD\b)/g, '$1\u00a0').replace(/(\$) (?=\d)/g, '$1\u00a0');
  if (L.tiret) t = t.replace(/ (?=— )/g, '\u00a0');
  // « Pro+ » au milieu d'une phrase en arabe : sans cette marque, son signe passe de l'autre côté du mot.
  if (L.dir === 'rtl') t = t.replace(/(?<=[A-Za-z]\+)/g, '\u200e');
  if (L.colle) t = t.replace(/(?<![\p{L}\p{M}\p{N}])(\p{L}) (?=[\p{L}\p{N}])/gu, '$1\u00a0');
  if (L.code === 'fr') t = t.replace(/ (?=[;:!?»])/g, '\u00a0').replace(/« /g, '«\u00a0');
  return t;
}
const typographier = (L, ou, html) => html.split(/(<(?:script|style|code)\b[\s\S]*?<\/(?:script|style|code)>|<[^>]+>)/).map((m, i, morceaux) => {
  if (i % 2) return m;
  const t = signes(L, ou, m);
  return morceaux[i - 1]?.startsWith('<title') ? t : t.replace(INSECABLE, '<span class="un">$&</span>');
}).join('');

// ── Lire les pages ──────────────────────────────────────────────────────────────────────────────────────────
const CHAMPS = {
  features: ['name', 'order', 'title', 'h1', 'description', 'updated', 'image', 'alt'],
  compare: ['name', 'order', 'title', 'h1', 'description', 'updated', 'price', 'price_note', 'from'],
};
// Une page traduite ne redit que ce qui change d'une langue à l'autre. Le reste vient de l'anglaise.
export const A_TRADUIRE = { features: ['title', 'h1', 'description', 'alt'], compare: ['title', 'h1', 'description', 'price', 'price_note', 'from'] };

function decouper(ou, brut) {
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(brut);
  if (!m) { faute(ou, 'pas d’en-tête'); return { champs: {}, corps: '' }; }
  const champs = {};
  for (const l of m[1].split('\n')) { const i = l.indexOf(':'); if (i > 0) champs[l.slice(0, i).trim()] = l.slice(i + 1).trim(); }
  return { champs, corps: m[2].trim() };
}
const analyse = new Marked({ gfm: true });
const titres = (corps) => analyse.lexer(corps).filter((x) => x.type === 'heading').map((x) => ancre(analyse.parseInline(x.text)));

function lirePage(genre, fichier) {
  const ou = `${genre}/${fichier}`, { champs, corps } = decouper(ou, lire(genre, fichier));
  for (const c of CHAMPS[genre]) if (!champs[c]) faute(ou, `« ${c} » manque`);
  const p = { ...champs, genre, ou, corps, langue: ANGLAIS, cle: `/${genre}/${fichier.slice(0, -3)}`, ancres: titres(corps) };
  p.chemin = p.cle;
  // Ce que la page dit, sans sa date ni son image : une traduction garde l'empreinte de l'anglais qu'elle traduit.
  p.empreinte = createHash('sha256').update([...A_TRADUIRE[genre].map((c) => p[c]), corps].join('\n')).digest('hex').slice(0, 10);
  return p;
}
export const fichierTraduit = (L, p) => `i18n/${L.code}${p.cle}.md`;
function lireTraduction(L, p) {
  const ou = fichierTraduit(L, p);
  if (!existsSync(join(ICI, ou))) { restes.get(L).add(`page : ${p.ou}`); return null; }
  const { champs, corps } = decouper(ou, lire(ou));
  for (const c of A_TRADUIRE[p.genre]) if (!champs[c]) faute(ou, `« ${c} » manque`);
  const parlant = p.genre === 'features' && L.traduites;
  if (parlant && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(champs.slug ?? '')) faute(ou, `« slug » manque, ou n’est pas fait de lettres latines simples et de tirets : ${champs.slug ?? ''}`);
  if (champs.source !== p.empreinte) restes.get(L).add(`page : ${p.ou} (${champs.source ? 'l’anglais a changé depuis : refaire ces passages, puis retirer la ligne « source: » de son en-tête' : 'pas encore contrôlée'})`);
  return { ...p, ...champs, name: p.name, ou, corps, langue: L, anglaise: p, chemin: `/${L.code}/${L[p.genre]}/${parlant ? champs.slug : p.cle.split('/')[2]}` };
}

export const anglaises = GENRES.flatMap((genre) => readdirSync(join(ICI, genre)).filter((f) => f.endsWith('.md')).map((f) => lirePage(genre, f)).sort((a, b) => a.order - b.order));
const cles = new Set(anglaises.map((p) => p.cle));
export const traduites = new Map(ouvertes.map((L) => [L, L === ANGLAIS ? anglaises : anglaises.map((p) => lireTraduction(L, p)).filter(Boolean)]));
// Pour chaque page, son adresse dans chaque langue où elle existe.
const accueilDe = (L) => (L === ANGLAIS ? '/' : `/${L.code}`);
const lancerDe = (L) => (L === ANGLAIS ? LANCER : `/${L.code}${LANCER}`);
const versions = new Map([['/', new Map(ouvertes.map((L) => [L, accueilDe(L)]))], [LANCER, new Map(ouvertes.map((L) => [L, lancerDe(L)]))], ...anglaises.map((p) => [p.cle, new Map()])]);
for (const [L, pages] of traduites) for (const p of pages) versions.get(p.cle).set(L, p.chemin);
const connues = new Set([...versions.values()].flatMap((v) => [...v.values()]));

// Les pages se lient entre elles par leur adresse anglaise : le lien mène à la même langue, ou à l'anglais tant qu'elle manque.
function adresse(L, href) {
  const [cle, diese] = href.split('#');
  return (versions.get(cle)?.get(L) ?? cle) + (diese ? `#${diese}` : '');
}

// ── Du Markdown au HTML ─────────────────────────────────────────────────────────────────────────────────────
function rendre(p) {
  const L = p.langue, ancres = (p.anglaise ?? p).ancres, vues = new Set();
  let encadre = 0, rang = 0;
  const md = new Marked({ gfm: true });
  md.use({ renderer: {
    // Une partie garde la même ancre dans toutes les langues.
    heading({ tokens, depth }) {
      const html = this.parser.parseInline(tokens), id = ancres[rang++];
      if (depth < 2 || depth > 3) faute(p.ou, `titre de niveau ${depth} dans le texte : ${html}`);
      if (vues.has(id)) faute(p.ou, `deux titres « ${html} »`);
      vues.add(id);
      return `<h${depth} id="${id}">${html}</h${depth}>\n`;
    },
    link({ href, tokens }) {
      const html = this.parser.parseInline(tokens);
      if (href.startsWith('/')) {
        const [chemin, diese] = href.split('#');
        if (chemin === '/' ? diese && !ONGLETS.includes(diese) : !cles.has(chemin) && chemin !== LANCER && !chemin.startsWith('/f/')) faute(p.ou, `lien mort : ${href}`);
        if (chemin === p.cle) faute(p.ou, 'un lien mène à sa propre page');
        return `<a href="${ech(adresse(L, href))}">${html}</a>`;
      }
      if (!href.startsWith('https://')) faute(p.ou, `lien refusé : ${href}`);
      return `<a href="${ech(href)}"${DEHORS}>${html}</a>`;
    },
    // Le premier encadré résume la page ; pour une comparaison, il s'ouvre sur les deux prix.
    blockquote({ tokens }) {
      if (encadre++) faute(p.ou, 'un seul encadré par page');
      const prix = p.genre === 'compare' ? `<div class="prix"><div><b>OpenFunnel</b><strong>${ech(dire(L, 'Free'))}</strong><span>${ech(dire(L, 'Open source. You pay your own host, email service and card fees.'))}</span></div><div><b>${ech(p.name)}</b><strong>${ech(p.price)}</strong><span>${ech(p.price_note)}</span></div></div>` : '';
      return `<section class="bref" aria-label="${ech(dire(L, 'In short'))}">${prix}<div class="dit">${this.parser.parse(tokens)}</div></section>\n`;
    },
    // Une ligne dont seule la première case est remplie ouvre un groupe. La colonne d'OpenFunnel ressort.
    table({ header, rows }) {
      const n = header.length, nous = header.findIndex((c) => c.text.trim() === 'OpenFunnel');
      const tete = header.map((c, i) => (c.text.trim() ? `<th role="columnheader" scope="col"${i === nous ? ' class="nous"' : ''}>${this.parser.parseInline(c.tokens)}</th>` : '<td role="cell"></td>')).join('');
      const corps = rows.map((r) => {
        if (r.length !== n) faute(p.ou, `tableau : une ligne de ${r.length} cases pour ${n} colonnes`);
        const vides = r.slice(1).filter((c) => !c.text.trim()).length;
        if (vides === n - 1) return `<tr role="row" class="groupe"><th role="rowheader" colspan="${n}" scope="colgroup">${this.parser.parseInline(r[0].tokens)}</th></tr>`;
        if (vides) faute(p.ou, `tableau : case vide à la ligne « ${r[0].text} »`);
        return `<tr role="row">${r.map((c, i) => (i ? `<td role="cell"${i === nous ? ' class="nous"' : ''}>${this.parser.parseInline(c.tokens)}</td>` : `<th role="rowheader" scope="row">${this.parser.parseInline(c.tokens)}</th>`)).join('')}</tr>`;
      }).join('\n');
      return `<div class="tableau"><table role="table" class="c${n}"><thead role="rowgroup"><tr role="row">${tete}</tr></thead><tbody role="rowgroup">\n${corps}\n</tbody></table></div>\n`;
    },
    html({ text }) { faute(p.ou, `HTML dans le texte : ${text.slice(0, 60)}`); return ''; },
  } });
  const html = md.parse(p.corps);
  if (encadre !== 1) faute(p.ou, 'il manque l’encadré qui résume la page');
  return html;
}

// ── Les mises à jour ────────────────────────────────────────────────────────────────────────────────────────
const jours = readFileSync(join(ICI, '..', 'CHANGELOG.md'), 'utf8').split(/^## /m).slice(1).map((bloc) => {
  const [date, ...reste] = bloc.split('\n');
  if (!estDate(date.trim())) faute('CHANGELOG.md', `date illisible : ${date}`);
  const faits = reste.join('\n').split(/^### /m).slice(1).map((f) => {
    const i = f.indexOf('\n'), titre = f.slice(0, i).trim();
    const points = analyse.lexer(f.slice(i + 1).trim()).filter((x) => x.type !== 'space');
    if (points.length !== 1 || points[0].type !== 'list') faute('CHANGELOG.md', `« ${titre} » : une liste de points, et rien d’autre`);
    return { titre, points: (points[0]?.items ?? []).map((x) => x.text) };
  });
  if (!faits.length) faute('CHANGELOG.md', `rien le ${date}`);
  return { date: date.trim(), faits };
});
if (!jours.length || jours.some((j, i) => i && j.date >= jours[i - 1].date)) faute('CHANGELOG.md', 'les jours vont du plus récent au plus ancien');
const derniere = jours[0]?.date;
// Le journal se lit aussi sur GitHub : ses liens vers le site y sont écrits en entier. Ici, ils mènent à la page dans la langue du visiteur.
const pointDe = (L, x) => analyse.parseInline(dire(L, x)).replace(/href="([^"]+)"/g, (tout, href) => (href.startsWith(`${SITE}/`) ? `href="${adresse(L, href.slice(SITE.length))}"` : tout));
const misesAJour = (L) => jours.map(({ date, faits }) => `<section class="jour"><h3><time datetime="${date}">${laDate(L, date)}</time></h3><div>${faits.map((f) => `<div class="fait"><h4>${ech(dire(L, f.titre))}</h4><ul>\n${f.points.map((x) => `<li>${pointDe(L, x)}</li>`).join('\n')}\n</ul></div>`).join('\n')}</div></section>`).join('\n');

// ── Le choix de la langue, et le bas de page ────────────────────────────────────────────────────────────────
const icone = (trace, taille = 20) => `<svg width="${taille}" height="${taille}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${trace}</svg>`;
const GLOBE = icone('<circle cx="12" cy="12" r="9.2"/><path d="M2.8 12h18.4"/><path d="M12 2.8c2.5 2.5 3.8 5.7 3.8 9.2s-1.3 6.7-3.8 9.2c-2.5-2.5-3.8-5.7-3.8-9.2s1.3-6.7 3.8-9.2Z"/>');
const LOGO_X = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"/></svg>';
// La même page dans chaque langue, ou l'accueil de cette langue si la page n'y est pas encore.
const langues = (L, cle) => `<ul>${ouvertes.map((X) => `<li><a href="${versions.get(cle).get(X) ?? accueilDe(X)}" lang="${X.tag}" hreflang="${X.hreflang}"${X === L ? ' aria-current="true"' : ''}>${X.nom}</a></li>`).join('')}</ul>`;
const choixLangue = (L, cle) => `<button type="button" class="langue" popovertarget="langues" aria-label="${ech(dire(L, 'Languages'))}">${GLOBE}<span>${L.code.toUpperCase()}</span></button><div class="langues" id="langues" popover>${langues(L, cle)}</div>`;

const colonne = (titre, liens) => `<nav aria-label="${ech(titre)}"><b>${ech(titre)}</b><ul>${liens.map(([href, nom]) => `<li><a href="${href}"${href.startsWith('https://') ? DEHORS : ''}>${ech(nom)}</a></li>`).join('')}</ul></nav>`;
function pied(L, cle) {
  const d = (s) => dire(L, s), liens = (genre, nom) => anglaises.filter((p) => p.genre === genre).map((p) => [adresse(L, p.cle), nom(p.name)]);
  return `<footer class="pied"><div class="in">
  <div class="qui"><a href="${accueilDe(L)}" class="marque"><i></i>OpenFunnel</a><p>${ech(d('Free and open source. Clone it, change it, sell it, resell it. No credit needed.'))}</p><a class="compte" href="https://x.com/GulagGlobal"${DEHORS} aria-label="@GulagGlobal, X">${LOGO_X}<bdi>@GulagGlobal</bdi></a></div>
  ${colonne(d('Features'), liens('features', d))}
  ${colonne(d('OpenFunnel vs.'), liens('compare', (nom) => nom))}
  <div class="pile">${colonne(d('Project'), [[adresse(L, '/#updates'), d('Updates')], [adresse(L, '/#mission'), d('Mission')], [DEMO, d('Demo funnel')], [DEPOT, 'GitHub'], [`${DEPOT}/blob/main/LICENSE`, d('License')], ['https://github.com/cashflowwiz/OpenSkool', 'OpenSkool'], [lancerDe(L), d('Launch with EO')]])}
  ${colonne(d('Also check out'), [['https://whoscale.io', 'Whoscale.io'], ['https://ideas.xyz', 'Ideas.xyz']])}</div>
  <nav class="langues" aria-label="${ech(d('Languages'))}">${langues(L, cle)}</nav>
</div></footer>`;
}

// ── Monter les pages ────────────────────────────────────────────────────────────────────────────────────────
const gabarit = lire('index.html'), css = lire('article.css');
const prendre = (debut, fin) => {
  const i = gabarit.indexOf(debut), j = gabarit.indexOf(fin, i);
  if (i < 0 || j < 0) { faute('index.html', `repère introuvable : ${debut}`); return ''; }
  return gabarit.slice(i + debut.length, j);
};
const style = prendre('<style>', '</style>');
const barre = prendre('<body>', '<main');
const github = /<svg[^>]*>(?:(?!<\/svg>)[\s\S])*<\/svg>(?=\{\{View on GitHub\}\})/.exec(gabarit)?.[0] ?? '';
const boutons = (L, taille) => `<div class="duo"><a class="btn ${taille}" href="${lancerDe(L)}">${ech(dire(L, 'Launch with EO'))}</a><a class="btn ${taille} second" href="${DEPOT}"${DEHORS}>${github}${ech(dire(L, 'View on GitHub'))}</a></div>`;
const poser = (html, repere, contenu) => { if (html.split(repere).length !== 2) faute('index.html', `le repère ${repere} doit y être une fois`); return html.replace(repere, () => contenu); };
// La même page dans les autres langues ; sans choix de langue, les moteurs montrent l'anglais.
const soeurs = (cle) => [...[...versions.get(cle)].map(([X, chemin]) => `<link rel="alternate" hreflang="${X.hreflang}" href="${SITE}${chemin}">`), `<link rel="alternate" hreflang="x-default" href="${SITE}${cle}">`].join('\n');
const html = (L) => `<html lang="${L.tag}"${L.dir ? ` dir="${L.dir}"` : ''}>`;

// Ailleurs que sur l'accueil, les onglets de la barre sont des liens vers lui.
const barreDe = (L, cle, genre) => poser(poserPhrases(L, barre), '<!-- langue -->', choixLangue(L, cle)).replace(/ role="tab(?:list)?"/g, '').replace(/href="#([a-z]+)"/g, (_, x) => `href="${adresse(L, `/#${x}`)}"${x === genre ? ' aria-current="true"' : ''}`).replace(`href="${LANCER}"`, `href="${lancerDe(L)}"`);

function monter(p) {
  const L = p.langue;
  const image = p.image ? `<div class="ecran"><img src="/img/${p.image}" width="2560" height="1600" alt="${ech(p.alt)}"></div>` : '';
  const nom = p.genre === 'features' ? dire(L, p.name) : p.name;
  const donnees = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', headline: p.h1, description: p.description, inLanguage: L.tag, dateModified: p.updated, mainEntityOfPage: SITE + p.chemin, image: `${SITE}/img/partage.jpg`, author: { '@type': 'Organization', name: 'OpenFunnel', url: SITE }, publisher: { '@type': 'Organization', name: 'OpenFunnel', url: SITE } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'OpenFunnel', item: SITE + accueilDe(L) }, { '@type': 'ListItem', position: 2, name: nom, item: SITE + p.chemin }] },
  ] };
  // Le chapô est le premier paragraphe du texte.
  const [chapo, ...suite] = rendre(p).split('</p>\n');
  if (!chapo.startsWith('<p>')) faute(p.ou, 'le texte commence par un paragraphe');
  return `<!DOCTYPE html>
${html(L)}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${ech(p.title)}</title>
<meta name="description" content="${ech(p.description)}">
<link rel="canonical" href="${SITE}${p.chemin}">
${soeurs(p.cle)}
<meta property="og:title" content="${ech(p.title)}">
<meta property="og:description" content="${ech(p.description)}">
<meta property="og:url" content="${SITE}${p.chemin}">
<meta property="og:image" content="${SITE}/img/partage.jpg">
<meta property="og:type" content="article">
<meta property="og:locale" content="${L.og}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/img/icone.svg" type="image/svg+xml">
<script type="application/ld+json">${JSON.stringify(donnees).replace(/</g, '\\u003c')}</script>
<style>${style}${css}</style>
${BADGE}
</head>
<body>${barreDe(L, p.cle, p.genre)}<main class="in article ${p.genre}">
<nav class="fil" aria-label="${ech(dire(L, 'Breadcrumb'))}"><a href="${adresse(L, `/#${p.genre}`)}">${ech(dire(L, p.genre === 'features' ? 'Features' : 'Compare'))}</a><span aria-hidden="true">/</span><span>${ech(nom)}</span></nav>
<h1>${ech(p.h1)}</h1>
<p class="chapo">${chapo.slice(3)}</p>
${boutons(L, '')}
<p class="date">${ech(dire(L, 'Updated {date}')).replace('{date}', `<time datetime="${p.updated}">${laDate(L, p.updated)}</time>`)}</p>
${image}
${suite.join('</p>\n')}
<div class="fin"><h2>${ech(dire(L, 'Try it before you decide.'))}</h2><p>${traduire(L, `Buy something in the <a href="${DEMO}">demo funnel</a> with a test card, then put your own online.`)}${enAnglais(L)}</p>${boutons(L, 'grand')}</div>
</main>
${pied(L, p.cle)}
</body>
</html>
`;
}

function accueil(L) {
  const cartes = traduites.get(ANGLAIS).filter((p) => p.genre === 'compare').map((p) => {
    const la = traduites.get(L).find((x) => x.cle === p.cle) ?? p;
    return `<a class="rival" href="${la.chemin}"><b>OpenFunnel vs ${ech(p.name)}</b><span>${ech(la.from)}</span></a>`;
  }).join('\n      ');
  let page = poserPhrases(L, gabarit);
  for (const [repere, contenu] of [['<!-- langue -->', choixLangue(L, '/')], ['<!-- updates -->', misesAJour(L)], ['<!-- rivals -->', cartes], ['<!-- english -->', enAnglais(L)], ['<!-- footer -->', pied(L, '/')]]) page = poser(page, repere, contenu);
  page = poser(page, '<html lang="en">', html(L));
  page = poser(page, `<link rel="canonical" href="${SITE}/">`, `<link rel="canonical" href="${SITE}${accueilDe(L)}">\n${soeurs('/')}`);
  page = poser(page, `<meta property="og:url" content="${SITE}">`, `<meta property="og:url" content="${SITE}${accueilDe(L)}">\n<meta property="og:locale" content="${L.og}">`);
  return page.replace(/(src|href)="img\//g, '$1="/img/').replace(/href="(\/(?:features|compare)\/[^"#]+|\/launch(?:#update)?)"/g, (_, x) => `href="${adresse(L, x)}"`).replace('</head>', `${BADGE}\n</head>`);
}

// ── La page de lancement ────────────────────────────────────────────────────────────────────────────────────
// Sa barre est celle du site, sans le bouton qui y mène. Elle ne porte aucun script d'ailleurs : elle montre un code.
// Ce que launch.js et le serveur ont à dire passe chez eux par dit('…') : la page emporte la traduction de chacune de ces phrases.
const COPIE = '<svg class="i-copie" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg><svg class="i-ok" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const DITS = [...new Set(['launch.js', 'lancement.ts', 'route.ts'].flatMap((f) => [...lire('launch', f).matchAll(/\bdit\('((?:[^'\\]|\\.)+)'/g)].map(([, s]) => s.replace(/\\(.)/g, '$1'))))];
function lancement(L, app = 'openfunnel') {
  const siennes = L === ANGLAIS ? {} : Object.fromEntries(DITS.map((s) => [s, signes(L, 'launch', dire(L, s))]));
  DITS.forEach((s) => phrases.add(s));
  const corps = poserPhrases(L, lire('launch', 'page.html'))
    .replaceAll('<!-- copy -->', `<button type="button" class="copier" aria-label="${ech(dire(L, 'Copy'))}">${COPIE}</button>`)
    .replaceAll('<!-- lang -->', L === ANGLAIS ? '' : `<input type="hidden" name="lang" value="${L.code}">`)
    .replace('<!-- english -->', enAnglais(L));
  const page = (tete, corps, pied) => `<!DOCTYPE html>
${html(L)}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${ech(dire(L, 'Launch your OpenFunnel site'))}</title>
<meta name="description" content="${ech(dire(L, 'Your own OpenFunnel site, online in about a minute from your browser. No terminal, nothing to install.'))}">
<meta name="robots" content="noindex">
<link rel="canonical" href="${SITE}${lancerDe(L)}">
<link rel="icon" href="/img/icone.svg" type="image/svg+xml">
<style>${style}${lire('launch', 'launch.css')}</style>
<script src="/launch.js"></script>
</head>
<body>${tete}${corps}<script type="application/json" id="dits">${JSON.stringify(siennes).replace(/</g, '\\u003c')}</script>${pied}
</body>
</html>
`;
  if (app === 'openfunnel') return page(barreDe(L, LANCER, 'launch').replace(/\s*<a class="btn petit lancer"[^>]*>[^<]*<\/a>/, ''), corps, pied(L, LANCER));
  // OpenSkool n'a que la page anglaise, à son nom, sous sa propre barre.
  return page(`<header class="barre"><div class="in"><a href="${OPENSKOOL}" class="marque"><i></i>OpenFunnel</a></div></header>`, corps, '')
    .replace(`${SITE}${LANCER}`, `${SITE}${LANCER}/${app}`).replaceAll('OpenFunnel', 'OpenSkool').replaceAll('value="openfunnel"', `value="${app}"`);
}

// ── Contrôler ───────────────────────────────────────────────────────────────────────────────────────────────
function controler() {
  for (const [L, pages] of traduites) {
    for (const p of pages) {
      for (const c of ['title', 'description']) {
        const n = p[c]?.length, [min, max] = L[c === 'title' ? 'titre' : c];
        if (n && (n < min || n > max)) faute(p.ou, `${c === 'title' ? 'titre' : 'description'} de ${n} signes (${min} à ${max})`);
      }
      if (p.updated && !estDate(p.updated)) faute(p.ou, `date illisible : ${p.updated}`);
      if (p.image && !existsSync(join(ICI, 'img', p.image))) faute(p.ou, `image introuvable : ${p.image}`);
      if (!L.tiret && /[—–]/.test([...A_TRADUIRE[p.genre].map((c) => p[c]), p.corps].join(' '))) faute(p.ou, 'tiret long dans le texte');
    }
    for (const c of ['title', 'description', 'h1', 'chemin', ...(L === ANGLAIS ? ['name', 'order'] : [])]) {
      const vus = new Map();
      for (const p of pages) { const k = c === 'order' ? `${p.genre} ${p.order}` : p[c]; if (vus.has(k)) faute(p.ou, `même « ${c} » que ${vus.get(k)}`); vus.set(k, p.ou); }
    }
  }
  for (const p of anglaises) if (p.genre === 'features' && !gabarit.includes(`href="${p.cle}"`)) faute('index.html', `aucune carte ne mène à ${p.cle}`);
  for (const id of ONGLETS) if (!gabarit.includes(`id="${id}" role="tabpanel"`)) faute('index.html', `il manque l’onglet ${id}`);
}
function controlerLiens(ou, html) {
  for (const [, balise, href] of html.matchAll(/(<a\b[^>]*?href="([^"]*)"[^>]*>)/g)) {
    // Une page du site écrite en entier ne suivrait pas la langue du visiteur ; seul le tunnel de démonstration, qui n'en a qu'une, l'est.
    if (href.startsWith(SITE) && !href.startsWith(`${SITE}/f/`)) faute(ou, `page du site écrite en entier, elle ne suit pas la langue : ${href}`);
    if (/^https?:/.test(href)) { if (!balise.includes('target="_blank"') && !href.startsWith(SITE) && href !== OPENSKOOL) faute(ou, `lien vers l’extérieur sans nouvel onglet : ${href}`); continue; }
    const [chemin, onglet] = href.split('#');
    if (chemin && !connues.has(chemin) && !chemin.startsWith('/f/')) faute(ou, `lien mort : ${href}`);
    if (onglet && !(chemin.endsWith(LANCER) ? onglet === 'update' : ONGLETS.includes(onglet))) faute(ou, `onglet inconnu : ${href}`);
  }
}

// Les écrans se posent en dernier : ils sont en anglais partout, et leur texte ne suit pas la typographie de la page.
const poserEcrans = (page) => page.replace(/<div class="ecran" data-pose="(\w+)"(?: aria-label="([^"]*)")?><\/div>/g, (_, nom, alt) => ecran(nom, alt)).replace('<!-- designs -->', choixDesign);

// Toutes les pages : [fichier à écrire, contenu], et le plan du site.
export function fabriquer(voulues = ouvertes) {
  controler();
  const sorties = [...voulues.flatMap((L) => [[L === ANGLAIS ? 'presentation.html' : `${L.code}.html`, accueil(L), L], [`${lancerDe(L).slice(1)}.html`, lancement(L), L], ...traduites.get(L).map((p) => [`${p.chemin.slice(1)}.html`, monter(p), L])]),
    ['launch-openskool.html', lancement(ANGLAIS, 'openskool'), ANGLAIS]].map(([ou, page, L]) => [ou, poserEcrans(typographier(L, ou, page))]);
  for (const [ou, page] of sorties) controlerLiens(ou, page);
  const date = [derniere, ...anglaises.map((p) => p.updated)].sort().at(-1);
  const plan = voulues.flatMap((L) => [[accueilDe(L), date], ...traduites.get(L).map((p) => [p.chemin, p.updated])]);
  sorties.push(['sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${plan.map(([u, d]) => `<url><loc>${SITE}${u}</loc><lastmod>${d}</lastmod></url>`).join('\n')}
</urlset>
`]);
  return sorties;
}
