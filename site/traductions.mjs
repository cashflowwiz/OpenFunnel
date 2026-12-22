#!/usr/bin/env node
// Contrôle les traductions du site public contre l'anglais : rien d'oublié, rien d'ajouté, aucun chiffre ni lien changé.
//
//   node site/traductions.mjs                  où en est chaque langue
//   node site/traductions.mjs fr               tout ce qui reste à faire ou à corriger en français
//   node site/traductions.mjs fr --sceller     le même contrôle, puis chaque page juste garde l'empreinte de l'anglais qu'elle
//                                              traduit : le jour où l'anglais change, elle revient dans ce qui reste à faire.
//                                              Ses passages refaits, retirer sa ligne « source: », puis sceller à nouveau.
//                                              Une page plus ancienne que son anglais n'est pas scellée : elle traduit peut-être
//                                              celui d'avant
//   node site/traductions.mjs --phrases        les phrases courtes, en anglais, pour commencer le strings.json d'une langue
//
// Sort en erreur si une traduction est fausse. Ce qui n'est pas encore traduit n'est pas une erreur : le site montre l'anglais.
import { readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Marked } from 'marked';
import { ANGLAIS } from './langues.mjs';
import { A_TRADUIRE, ICI, dictionnaires, fabriquer, fautes, fichierTraduit, ouvertes, phrases, restes, traduites } from './pages.mjs';

const options = process.argv.slice(2).filter((a) => a.startsWith('--')), codes = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const inconnues = codes.filter((c) => !ouvertes.some((L) => L.code === c && L !== ANGLAIS));
if (inconnues.length) { console.error(`Pas de strings.json dans site/i18n/ pour : ${inconnues.join(', ')}.`); process.exit(1); }
const voulues = ouvertes.filter((L) => L !== ANGLAIS && (!codes.length || codes.includes(L.code)));
fabriquer([ANGLAIS, ...voulues]);
if (options.includes('--phrases')) { console.log(JSON.stringify(Object.fromEntries([...phrases].map((p) => [p, ''])), null, 2)); process.exit(0); }

const md = new Marked({ gfm: true });
const court = (s) => (s.length > 90 ? `${s.slice(0, 90)}…` : s);

// Ce qui doit se retrouver dans la traduction d'un passage, quel que soit l'ordre des mots.
function releve(texte) {
  const r = { liens: [], code: [], ecran: [], gras: 0, mots: '' };
  const voir = (jetons) => { for (const j of jetons) {
    if (j.type === 'link') r.liens.push(j.href);
    if (j.type === 'codespan') { r.code.push(j.text); continue; }
    if (j.type === 'em') r.ecran.push(j.text);
    if (j.type === 'strong') r.gras++;
    if (j.tokens) voir(j.tokens); else r.mots += j.text ?? j.raw ?? '';
  } };
  voir(md.Lexer.lexInline(texte));
  return r;
}
// Les nombres, sans leurs séparateurs : « 10,000 », « 10 000 » et « 10.000 » sont le même. Une heure anglaise (9 pm) change de
// forme : elle ne s'exige pas. Dans la traduction, « 100 am Tag » n'est pas une heure.
const sansHeures = (s) => s.replace(/\d+(?::\d\d)? ?[ap]m\b/g, '');
const nombres = (s) => (s.match(/\d+(?:[.,\u00a0\u202f ]\d{3}(?!\d))*(?:[.,]\d+)?/g) ?? []).map((x) => x.replace(/\D/g, ''));
const pareil = (a, b) => a.length === b.length && [...a].sort().join('\n') === [...b].sort().join('\n');
const DE_LIAISON = /\b(the|and|with|your|you|yes|not|for|from|free|each|only|month|more|than|or|to|of|an?|every|all|one|no)\b/i;

function comparer(dire, anglais, traduit) {
  const a = releve(anglais), t = releve(traduit), ou = `« ${court(anglais)} »`;
  if (!traduit.trim()) return;
  // « No » se dit aussi « No » en espagnol et en italien.
  if (anglais === traduit && DE_LIAISON.test(a.mots) && a.mots.trim() !== 'No') dire(`${ou} : resté en anglais`);
  if (!pareil(a.liens, t.liens)) dire(`${ou} : pas les mêmes liens (${a.liens.join(', ') || 'aucun'} devient ${t.liens.join(', ') || 'aucun'})`);
  if (!pareil(a.code, t.code)) dire(`${ou} : le code entre \` \` ne se traduit pas`);
  if (!pareil(a.ecran, t.ecran)) dire(`${ou} : un libellé entre * * est celui de l'écran, il reste en anglais (${a.ecran.join(', ') || 'aucun'} devient ${t.ecran.join(', ') || 'aucun'})`);
  if (a.gras !== t.gras) dire(`${ou} : ${a.gras} passage(s) en gras, ${t.gras} dans la traduction`);
  if (/[“”„«»「」『』]/.test(traduit)) dire(`${ou} : guillemets droits seulement, la fabrication pose ceux de la langue`);
  const reperes = (s) => (s.match(/<\/?\d+>|\{\w+\}/g) ?? []);
  if (!pareil(reperes(anglais), reperes(traduit))) dire(`${ou} : les repères ${reperes(anglais).join(' ') || '(aucun)'} doivent tous y être, et aucun autre`);
  if (/million/.test(anglais)) return;
  const na = nombres(sansHeures(a.mots)), nt = nombres(t.mots);
  const perdus = na.filter((n) => { const i = nt.indexOf(n); if (i < 0) return true; nt.splice(i, 1); return false; });
  if (perdus.length) dire(`${ou} : nombre(s) perdu(s) ou changé(s) : ${perdus.join(', ')}`);
  // Un nombre écrit en lettres en anglais peut devenir un chiffre (« three » → « 3 ») ; un mois aussi.
  const ajoutes = nt.filter((n) => Number(n) > 31);
  if (ajoutes.length) dire(`${ou} : nombre(s) ajouté(s) : ${ajoutes.join(', ')}`);
}

function comparerBlocs(dire, A, T, ou) {
  const a = A.filter((x) => x.type !== 'space'), t = T.filter((x) => x.type !== 'space');
  const forme = (x) => (x.type === 'heading' ? `titre ${x.depth}` : x.type === 'list' ? `liste de ${x.items.length}` : x.type === 'table' ? `tableau de ${x.rows.length} × ${x.header.length}` : { paragraph: 'paragraphe', blockquote: 'encadré', text: 'texte' }[x.type] ?? x.type);
  for (let i = 0; i < Math.max(a.length, t.length); i++) {
    const [x, y] = [a[i], t[i]];
    if (!x || !y || forme(x) !== forme(y)) { dire(`${ou}bloc ${i + 1} : ${x ? `${forme(x)} « ${court((x.text ?? x.raw).split('\n')[0])} »` : 'rien'} en anglais, ${y ? `${forme(y)} « ${court((y.text ?? y.raw).split('\n')[0])} »` : 'rien'} ici`); return; }
    if (x.type === 'blockquote') comparerBlocs(dire, x.tokens, y.tokens, 'encadré, ');
    else if (x.type === 'list') x.items.forEach((e, k) => comparer(dire, e.text, y.items[k].text));
    else if (x.type === 'table') [x.header, ...x.rows].forEach((r, k) => r.forEach((c, n) => {
      const d = [y.header, ...y.rows][k][n].text;
      if (!c.text.trim() !== !d.trim()) dire(`tableau, ligne ${k} : une case vide ne l'est que des deux côtés (« ${court(c.text)} », « ${court(d)} »)`);
      if (c.text.trim() === 'OpenFunnel' && d.trim() !== 'OpenFunnel') dire('tableau : la colonne OpenFunnel garde son nom');
      comparer(dire, c.text, d);
    }));
    else comparer(dire, x.text, y.text);
  }
}

let faux = 0;
for (const L of voulues) {
  const erreurs = [], dico = dictionnaires.get(L);
  for (const [anglais, traduit] of Object.entries(dico)) {
    const dire = (quoi) => erreurs.push(`strings.json, ${quoi}`);
    if (!phrases.has(anglais)) dire(`« ${court(anglais)} » ne sert plus : à retirer`);
    else if (traduit) comparer(dire, anglais, traduit);
  }
  // La barre du haut tient sur une ligne, sur l'ordinateur comme sur le téléphone.
  const barre = ['Features', 'Screens', 'Compare', 'Updates', 'Mission', 'Launch'].map((x) => dico[x] ?? x).join('');
  if (barre.length > 62) erreurs.push(`strings.json, les six onglets font ${barre.length} signes ensemble, 62 au plus : ${barre}`);
  if ((dico['Launch with EO'] ?? '').length > 17) erreurs.push(`strings.json, « Launch with EO » : ${dico['Launch with EO'].length} signes, 17 au plus, c'est un bouton de la barre`);
  const justes = [];
  for (const p of traduites.get(L)) {
    if (p.source && p.source !== p.empreinte) continue;   // l'anglais a changé : elle est dans ce qui reste à faire
    const avant = erreurs.length, dire = (quoi) => erreurs.push(`${p.ou.slice(`i18n/${L.code}/`.length)}, ${quoi}`);
    for (const c of A_TRADUIRE[p.genre]) comparer((quoi) => dire(`${c} ${quoi}`), p.anglaise[c], p[c] ?? '');
    if (p.genre === 'compare' && !p.title?.includes(p.name)) dire(`le titre ne nomme pas ${p.name}`);
    comparerBlocs(dire, md.lexer(p.anglaise.corps), md.lexer(p.corps), '');
    if (erreurs.length === avant) justes.push(p);
  }
  erreurs.push(...fautes.filter((f) => f.startsWith(`i18n/${L.code}/`) || f.startsWith(`${L.code}.html`) || f.startsWith(`${L.code}/`)));
  if (options.includes('--sceller') && !erreurs.length) {
    for (const p of justes) {
      const f = join(ICI, fichierTraduit(L, p));
      if (!p.source && statSync(join(ICI, p.anglaise.ou)).mtimeMs > statSync(f).mtimeMs + 60_000) {
        console.log(`  ! ${p.ou.slice(`i18n/${L.code}/`.length)} : l'anglais a été modifié après cette traduction. Relire ce qui a changé, enregistrer la page, puis sceller`);
        continue;
      }
      const brut = readFileSync(f, 'utf8').replace(/^source: .*\n/m, '');
      writeFileSync(f, brut.replace(/^---\n/, `---\nsource: ${p.empreinte}\n`));
      restes.get(L).delete(`page : ${p.anglaise.ou} (pas encore contrôlée)`);
    }
  }
  const reste = [...restes.get(L)];
  faux += erreurs.length;
  console.log(`${L.code} (${L.nom}) : ${erreurs.length || reste.length ? `${erreurs.length} erreur(s), ${reste.length} reste(s) à faire` : 'complet'}`);
  if (codes.length) for (const x of [...erreurs.map((e) => `  ✗ ${e}`), ...reste.map((r) => `  · ${r}`)]) console.log(x);
}
process.exit(faux ? 1 : 0);
