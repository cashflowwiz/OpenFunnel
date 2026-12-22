#!/usr/bin/env node
// Fabrique le site public (openfunnel.org) : des pages HTML toutes faites, lisibles sans JavaScript, dans vingt langues.
//
//   node site/build.mjs <dossier de sortie>
//
// Ce dont elles sont faites est dit en tête de pages.mjs. Une page mal remplie (titre trop long, lien mort, date absente…)
// arrête la fabrication, avec la liste des fautes. Ce qui reste à traduire s'affiche en anglais, et se lit en dernière ligne.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { DESIGNS, feuille } from './ecrans.mjs';
import { ICI, anglaises, fabriquer, fautes, ouvertes, restes } from './pages.mjs';

const sorties = fabriquer();
if (fautes.length) { console.error(`${fautes.length} faute(s) :\n  ${fautes.join('\n  ')}`); process.exit(1); }

const SORTIE = process.argv[2];
if (!SORTIE) { console.error('Usage : node site/build.mjs <dossier de sortie>'); process.exit(1); }
cpSync(join(ICI, 'img'), join(SORTIE, 'img'), { recursive: true });
cpSync(join(ICI, 'launch', 'launch.js'), join(SORTIE, 'launch.js'));
for (const d of DESIGNS) sorties.push([`designs/${d.id}.css`, feuille(d.id)]);
for (const [ou, contenu] of sorties) { mkdirSync(dirname(join(SORTIE, ou)), { recursive: true }); writeFileSync(join(SORTIE, ou), contenu); }

const n = (genre) => anglaises.filter((p) => p.genre === genre).length;
console.log(`${sorties.length - 1 - DESIGNS.length} pages en ${ouvertes.length} langue(s). En anglais : l’accueil, ${n('features')} fonctions, ${n('compare')} comparaisons.`);
const reste = [...restes].filter(([, r]) => r.size).map(([L, r]) => `${L.code} ${r.size}`);
if (reste.length) console.log(`Reste à traduire (node site/traductions.mjs le détaille) : ${reste.join(', ')}.`);
