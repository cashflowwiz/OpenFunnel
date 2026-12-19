#!/usr/bin/env node
// Fabrique le site public (openfunnel.org) : des pages HTML toutes faites, lisibles sans JavaScript.
//
//   node site/build.mjs <dossier de sortie>
//
//   index.html          l'accueil et ses onglets. Son <style> et sa barre servent à toutes les pages.
//   features/*.md       une page par fonction       → /features/<nom du fichier>
//   compare/*.md        une page par concurrent     → /compare/<nom du fichier>
//   article.css         la mise en page de ces deux familles
//   launch/             la page de lancement        → /launch, et /launch/openskool pour OpenSkool (ses adresses : route.ts)
//   ../CHANGELOG.md     l'onglet « Updates » de l'accueil
//
// Le bas de page et l'onglet « Updates » se posent aux repères <!-- footer --> et <!-- updates --> d'index.html.
// Une page mal remplie (titre trop long, lien mort, date absente…) arrête la fabrication, avec la liste des fautes.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Marked } from 'marked';

const ICI = dirname(fileURLToPath(import.meta.url));
const SITE = 'https://openfunnel.org';
const DEPOT = 'https://github.com/cashflowwiz/OpenFunnel';
const OPENSKOOL = 'https://openskool.eo.live';
const LANCER = '/launch';
// ExtraOrbital pose son badge de lui-même sur ses adresses en eo.live, pas sur un domaine à soi : ici, c'est la page qui le porte.
const BADGE = '<script src="https://extraorbital.dev/badge.js?v=1" data-eo-badge data-project="openfunnel" data-kind="production" defer></script>';
const ONGLETS = ['features', 'screens', 'compare', 'updates', 'mission', 'launch'];

const fautes = [];
const faute = (ou, quoi) => { fautes.push(`${ou} : ${quoi}`); };
const lire = (...p) => readFileSync(join(ICI, ...p), 'utf8');
const ech = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const estDate = (s) => /^\d{4}-\d\d-\d\d$/.test(s) && !Number.isNaN(Date.parse(s));
const enDate = (s) => new Date(`${s}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
const ancre = (s) => s.toLowerCase().replace(/&[a-z#0-9]+;/g, '').replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const DEHORS = ' target="_blank" rel="noopener"';
// Les apostrophes et les guillemets d'imprimerie, dans le texte seulement : ni dans une balise, ni dans un script, ni dans du code.
const typographier = (ou, html) => html.split(/(<(?:script|style|code)\b[\s\S]*?<\/(?:script|style|code)>|<[^>]+>)/).map((m, i) => {
  if (i % 2) return m;
  const t = m.replace(/&#39;|'/g, '’').replace(/&quot;/g, '"').replace(/"([^"]*)"/g, '“$1”');
  if (t.includes('"')) faute(ou, `guillemet sans son pareil : ${t.trim().slice(0, 60)}`);
  return t;
}).join('');

// ── Lire les pages ────────────────────────────────────────────────────────────────────────────────────
const CHAMPS = {
  features: ['name', 'order', 'title', 'h1', 'description', 'updated', 'image', 'alt'],
  compare: ['name', 'order', 'title', 'h1', 'description', 'updated', 'price', 'price_note', 'from'],
};
function lirePage(genre, fichier) {
  const ou = `${genre}/${fichier}`, brut = lire(genre, fichier);
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(brut);
  if (!m) { faute(ou, 'pas d’en-tête'); return null; }
  const p = { genre, nom: fichier.slice(0, -3), ou, corps: m[2].trim() };
  for (const l of m[1].split('\n')) {
    const i = l.indexOf(':');
    if (i > 0) p[l.slice(0, i).trim()] = l.slice(i + 1).trim();
  }
  for (const c of CHAMPS[genre]) if (!p[c]) faute(ou, `« ${c} » manque`);
  p.chemin = `/${genre}/${p.nom}`;
  return p;
}
const lireFamille = (genre) => readdirSync(join(ICI, genre)).filter((f) => f.endsWith('.md')).map((f) => lirePage(genre, f)).filter(Boolean).sort((a, b) => a.order - b.order);
const fonctions = lireFamille('features');
const comparaisons = lireFamille('compare');
const pages = [...fonctions, ...comparaisons];
const chemins = new Set(pages.map((p) => p.chemin));

// ── Du Markdown au HTML ───────────────────────────────────────────────────────────────────────────────────
function rendre(p) {
  const ancres = new Set();
  let encadre = 0;
  const md = new Marked({ gfm: true });
  md.use({ renderer: {
    heading({ tokens, depth }) {
      const html = this.parser.parseInline(tokens), id = ancre(html);
      if (depth < 2 || depth > 3) faute(p.ou, `titre de niveau ${depth} dans le texte : ${html}`);
      if (ancres.has(id)) faute(p.ou, `deux titres « ${html} »`);
      ancres.add(id);
      return `<h${depth} id="${id}">${html}</h${depth}>\n`;
    },
    link({ href, tokens }) {
      const html = this.parser.parseInline(tokens);
      if (href.startsWith('/')) {
        const [chemin, diese] = href.split('#');
        if (chemin === '/' ? diese && !ONGLETS.includes(diese) : !chemins.has(chemin) && chemin !== LANCER && !chemin.startsWith('/f/')) faute(p.ou, `lien mort : ${href}`);
        if (chemin === p.chemin) faute(p.ou, 'un lien mène à sa propre page');
        return `<a href="${ech(href)}">${html}</a>`;
      }
      if (!href.startsWith('https://')) faute(p.ou, `lien refusé : ${href}`);
      return `<a href="${ech(href)}"${DEHORS}>${html}</a>`;
    },
    // Le premier encadré résume la page ; pour une comparaison, il s'ouvre sur les deux prix.
    blockquote({ tokens }) {
      if (encadre++) faute(p.ou, 'un seul encadré par page');
      const prix = p.genre === 'compare' ? `<div class="prix"><div><b>OpenFunnel</b><strong>Free</strong><span>Open source. You pay your own host, email service and card fees.</span></div><div><b>${ech(p.name)}</b><strong>${ech(p.price)}</strong><span>${ech(p.price_note)}</span></div></div>` : '';
      return `<section class="bref" aria-label="In short">${prix}<div class="dit">${this.parser.parse(tokens)}</div></section>\n`;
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
function misesAJour() {
  const brut = readFileSync(join(ICI, '..', 'CHANGELOG.md'), 'utf8');
  const md = new Marked({ gfm: true });
  const jours = brut.split(/^## /m).slice(1).map((bloc) => {
    const [date, ...reste] = bloc.split('\n');
    if (!estDate(date.trim())) faute('CHANGELOG.md', `date illisible : ${date}`);
    const faits = reste.join('\n').split(/^### /m).slice(1).map((f) => {
      const i = f.indexOf('\n');
      return `<div class="fait"><h4>${ech(f.slice(0, i).trim())}</h4>${md.parse(f.slice(i + 1).trim())}</div>`;
    });
    if (!faits.length) faute('CHANGELOG.md', `rien le ${date}`);
    return { date: date.trim(), html: `<section class="jour"><h3><time datetime="${date.trim()}">${enDate(date.trim())}</time></h3><div>${faits.join('\n')}</div></section>` };
  });
  if (!jours.length || jours.some((j, i) => i && j.date >= jours[i - 1].date)) faute('CHANGELOG.md', 'les jours vont du plus récent au plus ancien');
  return { html: jours.map((j) => j.html).join('\n'), derniere: jours[0]?.date };
}

// ── Le bas de page ──────────────────────────────────────────────────────────────────────────────────────────
const colonne = (titre, liens) => `<nav aria-label="${titre}"><b>${titre}</b><ul>${liens.map(([href, nom]) => `<li><a href="${href}"${href.startsWith('https://') ? DEHORS : ''}>${ech(nom)}</a></li>`).join('')}</ul></nav>`;
const LOGO_X = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"/></svg>';
const pied = () => `<footer class="pied"><div class="in">
  <div class="qui"><a href="/" class="marque"><i></i>OpenFunnel</a><p>Free and open source. Clone it, change it, sell it, resell it. No credit needed.</p><a class="compte" href="https://x.com/GulagGlobal"${DEHORS} aria-label="@GulagGlobal on X">${LOGO_X}@GulagGlobal</a></div>
  ${colonne('Features', fonctions.map((p) => [p.chemin, p.name]))}
  ${colonne('OpenFunnel vs.', comparaisons.map((p) => [p.chemin, p.name]))}
  <div class="pile">${colonne('Project', [['/#updates', 'Updates'], ['/#mission', 'Mission'], ['/f/launch-workshop', 'Demo funnel'], [DEPOT, 'GitHub'], [`${DEPOT}/blob/main/LICENSE`, 'License'], ['https://github.com/cashflowwiz/OpenSkool', 'OpenSkool'], [LANCER, 'Launch with EO']])}
  ${colonne('Also check out', [['https://whoscale.io', 'Whoscale.io'], ['https://ideas.xyz', 'Ideas.xyz']])}</div>
</div></footer>`;

// ── Monter les pages ────────────────────────────────────────────────────────────────────────────────────────
const accueil = lire('index.html');
const prendre = (debut, fin) => {
  const i = accueil.indexOf(debut), j = accueil.indexOf(fin, i);
  if (i < 0 || j < 0) { faute('index.html', `repère introuvable : ${debut}`); return ''; }
  return accueil.slice(i + debut.length, j);
};
const style = prendre('<style>', '</style>');
const barre = prendre('<body>', '<main');
const github = /<svg[^>]*>(?:(?!<\/svg>)[\s\S])*<\/svg>(?=View on GitHub)/.exec(accueil)?.[0] ?? '';
const boutons = (taille) => `<div class="duo"><a class="btn ${taille}" href="${LANCER}">Launch with EO</a><a class="btn ${taille} second" href="${DEPOT}"${DEHORS}>${github}View on GitHub</a></div>`;

// Sur ces pages, les onglets de la barre sont des liens vers l'accueil.
const barreDe = (genre) => barre.replace(/ role="tab(?:list)?"/g, '').replace(/href="#([a-z]+)"/g, (_, x) => `href="/#${x}"${x === genre ? ' aria-current="true"' : ''}`);

function monter(p, css) {
  const image = p.image ? `<div class="ecran"><img src="/img/${p.image}" width="2560" height="1600" alt="${ech(p.alt)}"></div>` : '';
  const famille = p.genre === 'features' ? 'Features' : 'Compare';
  const donnees = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', headline: p.h1, description: p.description, dateModified: p.updated, mainEntityOfPage: SITE + p.chemin, image: `${SITE}/img/partage.jpg`, author: { '@type': 'Organization', name: 'OpenFunnel', url: SITE }, publisher: { '@type': 'Organization', name: 'OpenFunnel', url: SITE } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'OpenFunnel', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: p.name, item: SITE + p.chemin }] },
  ] };
  // Le chapô est le premier paragraphe du texte.
  const [chapo, ...suite] = rendre(p).split('</p>\n');
  if (!chapo.startsWith('<p>')) faute(p.ou, 'le texte commence par un paragraphe');
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${ech(p.title)}</title>
<meta name="description" content="${ech(p.description)}">
<link rel="canonical" href="${SITE}${p.chemin}">
<meta property="og:title" content="${ech(p.title)}">
<meta property="og:description" content="${ech(p.description)}">
<meta property="og:url" content="${SITE}${p.chemin}">
<meta property="og:image" content="${SITE}/img/partage.jpg">
<meta property="og:type" content="article">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/img/icone.svg" type="image/svg+xml">
<script type="application/ld+json">${JSON.stringify(donnees).replace(/</g, '\\u003c')}</script>
<style>${style}${css}</style>
${BADGE}
</head>
<body>${barreDe(p.genre)}<main class="in article ${p.genre}">
<nav class="fil" aria-label="Breadcrumb"><a href="/#${p.genre}">${famille}</a><span aria-hidden="true">/</span><span>${ech(p.name)}</span></nav>
<h1>${ech(p.h1)}</h1>
<p class="chapo">${chapo.slice(3)}</p>
${boutons('')}
<p class="date">Updated <time datetime="${p.updated}">${enDate(p.updated)}</time></p>
${image}
${suite.join('</p>\n')}
<div class="fin"><h2>Try it before you decide.</h2><p>Buy something in the <a href="/f/launch-workshop">demo funnel</a> with a test card, then put your own online.</p>${boutons('grand')}</div>
</main>
${pied()}
</body>
</html>
`;
}

// ── La page de lancement ────────────────────────────────────────────────────────────────────────────────────
// Sa barre est celle du site, sans le bouton qui y mène. Elle ne porte aucun script d'ailleurs : elle montre un code.
const copier = '<button type="button" class="copier" aria-label="Copy"><svg class="i-copie" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg><svg class="i-ok" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button>';
function lancement(app, nom) {
  const chezNous = app === 'openfunnel';
  const tete = chezNous ? barreDe('launch').replace(/\s*<a class="btn petit lancer"[^>]*>[^<]*<\/a>/, '') : `<header class="barre"><div class="in"><a href="${OPENSKOOL}" class="marque"><i></i>OpenSkool</a></div></header>`;
  const corps = lire('launch', 'page.html').replace(/\{\{(\w+)\}\}/g, (_, x) => ({ app, nom, copier })[x] ?? faute('launch/page.html', `repère inconnu : ${x}`));
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Launch your ${nom} site</title>
<meta name="description" content="Your own ${nom} site, online in about a minute from your browser. No terminal, nothing to install.">
<meta name="robots" content="noindex">
<link rel="canonical" href="${SITE}/launch${chezNous ? '' : `/${app}`}">
<link rel="icon" href="/img/icone.svg" type="image/svg+xml">
<style>${style}${lire('launch', 'launch.css')}</style>
<script src="/launch.js"></script>
</head>
<body>${tete}${corps}${chezNous ? pied() : ''}
</body>
</html>
`;
}

// ── Contrôler, puis écrire ──────────────────────────────────────────────────────────────────────────────────
for (const p of pages) {
  if (p.title && (p.title.length < 30 || p.title.length > 60)) faute(p.ou, `titre de ${p.title.length} signes (30 à 60)`);
  if (p.description && (p.description.length < 110 || p.description.length > 160)) faute(p.ou, `description de ${p.description.length} signes (110 à 160)`);
  if (p.updated && !estDate(p.updated)) faute(p.ou, `date illisible : ${p.updated}`);
  if (p.image && !existsSync(join(ICI, 'img', p.image))) faute(p.ou, `image introuvable : ${p.image}`);
  if (/[—–]/.test(p.corps)) faute(p.ou, 'tiret long dans le texte');
}
for (const c of ['title', 'description', 'h1', 'name', 'order']) {
  const vus = new Map();
  for (const p of pages) { const k = c === 'order' ? `${p.genre} ${p.order}` : p[c]; if (vus.has(k)) faute(p.ou, `même « ${c} » que ${vus.get(k)}`); vus.set(k, p.ou); }
}
const maj = misesAJour();
const cartes = comparaisons.map((p) => `<a class="rival" href="${p.chemin}"><b>OpenFunnel vs ${ech(p.name)}</b><span>${ech(p.from)}</span></a>`).join('\n      ');
const poser = (html, repere, contenu) => { if (html.split(repere).length !== 2) faute('index.html', `le repère ${repere} doit y être une fois`); return html.replace(repere, () => contenu); };
let page = poser(poser(poser(accueil, '<!-- updates -->', maj.html), '<!-- rivals -->', cartes), '<!-- footer -->', pied());
page = page.replace(/src="img\//g, 'src="/img/').replace('</head>', `${BADGE}\n</head>`);
for (const p of fonctions) if (!accueil.includes(`href="${p.chemin}"`)) faute('index.html', `aucune carte ne mène à ${p.chemin}`);

const css = lire('article.css');
const sorties = [['presentation.html', page], ['launch.html', lancement('openfunnel', 'OpenFunnel')], ['launch-openskool.html', lancement('openskool', 'OpenSkool')], ...pages.map((p) => [`${p.genre}/${p.nom}.html`, monter(p, css)])].map(([ou, html]) => [ou, typographier(ou, html)]);
for (const [ou, html] of sorties) {
  for (const [, balise, href] of html.matchAll(/(<a\b[^>]*?href="([^"]*)"[^>]*>)/g)) {
    if (/^https?:/.test(href) ? !balise.includes('target="_blank"') && !href.startsWith(SITE) && href !== OPENSKOOL : false) faute(ou, `lien vers l’extérieur sans nouvel onglet : ${href}`);
    const interne = /^\/(features|compare)\/[^#]*/.exec(href)?.[0];
    if (interne && !chemins.has(interne)) faute(ou, `lien mort : ${href}`);
    const onglet = /^\/?#(.+)$/.exec(href)?.[1];
    if (onglet && !ONGLETS.includes(onglet)) faute(ou, `onglet inconnu : ${href}`);
  }
}
for (const id of ONGLETS) if (!accueil.includes(`id="${id}" role="tabpanel"`)) faute('index.html', `il manque l’onglet ${id}`);
if (fautes.length) { console.error(`${fautes.length} faute(s) :\n  ${fautes.join('\n  ')}`); process.exit(1); }

const SORTIE = process.argv[2];
if (!SORTIE) { console.error('Usage : node site/build.mjs <dossier de sortie>'); process.exit(1); }
for (const d of ['features', 'compare']) mkdirSync(join(SORTIE, d), { recursive: true });
cpSync(join(ICI, 'img'), join(SORTIE, 'img'), { recursive: true });
cpSync(join(ICI, 'launch', 'launch.js'), join(SORTIE, 'launch.js'));
for (const [ou, html] of sorties) writeFileSync(join(SORTIE, ou), html);
const dates = [maj.derniere, ...pages.map((p) => p.updated)].sort();
writeFileSync(join(SORTIE, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[[`${SITE}/`, dates.at(-1)], ...pages.map((p) => [SITE + p.chemin, p.updated])].map(([u, d]) => `<url><loc>${u}</loc><lastmod>${d}</lastmod></url>`).join('\n')}
</urlset>
`);
console.log(`${sorties.length} pages : l’accueil, le lancement (deux fois), ${fonctions.length} fonctions, ${comparaisons.length} comparaisons.`);
