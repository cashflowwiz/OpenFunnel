// L'import d'un fichier de contacts : la première ligne nomme les colonnes, dans la langue de l'outil d'où il vient (mots.ts).
// Un contact déjà connu est complété, jamais écrasé par du vide, et un désinscrit le reste. Ce qui n'a pas été repris est dit.
import 'server-only';
import { normaliserEmail } from '../../securite';
import { enregistrerContact, ajouterTag, changerStatutEmail, tagParNom } from '../contacts';
import { telephoneImporte } from '../telephone';
import { champsPersonnalises, lecteurDeColonne, type Champ } from './champs';
import { accordDe, cle, colonneDe, lireAccord } from './colonnes';
import { lireCsv } from './csv';
import type { Sorte } from './mots';

export interface ResultatImport {
  lus: number; crees: number; completes: number; ignores: number; champs: string[]; erreur?: string;
  /** Ajoutés, mais pas sûrs de vouloir nos e-mails : ils attendent une confirmation. */
  attente: number;
  /** Désinscrits dans le fichier, donc ici aussi. */
  desinscrits: number;
  /** Les colonnes remplies que rien ne reprend, et les champs dont des valeurs n'ont pas pu être lues. */
  laissees: string[]; illisibles: Champ[];
}

// ── Les noms ──
const SUFFIXE = /^(jr|sr|ii|iii|iv|phd|md|mba|esq|cpa)\.?$/i;
// Un nom entier coupé en [prénom, nom de famille], dans l'ordre de sa colonne. « Dupont, Marie » dit lui-même le sien.
function couper(entier: string, ordre: Sorte): [string, string] {
  const v = /^([^,，、]+)[,，、]\s*([^,，、]+)$/.exec(entier);
  if (v && !SUFFIXE.test(v[2].trim())) return [v[2].trim(), v[1].trim()];
  const m = entier.split(' ');
  if (m.length < 2) return [entier, ''];
  return ordre === 'nomInverse' ? [m.slice(1).join(' '), m[0]] : ordre === 'nomFin' ? [m[m.length - 1], m.slice(0, -1).join(' ')] : [m[0], m.slice(1).join(' ')];
}
// Ce qui reste d'un nom entier sans sa moitié connue : « Marie Dupont » sans « Dupont ».
function sans(entier: string, moitie: string): string {
  const n = moitie.length, bord = (x: string | undefined) => !x || /[\s,，、]/.test(x), meme = (x: string) => x.localeCompare(moitie, undefined, { sensitivity: 'base' }) === 0;
  const reste = !n ? entier : meme(entier.slice(0, n)) && bord(entier[n]) ? entier.slice(n) : meme(entier.slice(-n)) && bord(entier[entier.length - n - 1]) ? entier.slice(0, -n) : entier;
  return reste.replace(/^[\s,，、]+|[\s,，、]+$/g, '');
}

export async function importerContacts(texte: string, o: { tag?: string; indicatif?: string }): Promise<ResultatImport> {
  const vide: ResultatImport = { lus: 0, crees: 0, completes: 0, ignores: 0, champs: [], attente: 0, desinscrits: 0, laissees: [], illisibles: [] };
  const lignes = lireCsv(texte);
  if (lignes.length < 2) return { ...vide, erreur: 'This file has no rows. The first row must name the columns.' };
  if (lignes.length > 20_000) return { ...vide, erreur: 'This file has more than 20,000 rows. Split it and import each part.' };
  const [titres, ...rangs] = lignes, entetes = titres.map(cle), sortes = entetes.map(colonneDe);
  const colonne = (i: number) => rangs.map((l) => (l[i] ?? '').trim());
  const places = (...s: Sorte[]) => s.flatMap((x) => entetes.flatMap((_, i) => (sortes[i] === x ? [i] : [])));

  // Une colonne au nom inconnu, mais seule à porter des adresses e-mail : c'est la bonne, dans toutes les langues.
  let emails = places('email');
  if (!emails.length) {
    const adresses = entetes.flatMap((_, i) => { const v = colonne(i).filter(Boolean); return v.length && v.filter(normaliserEmail).length * 2 > v.length ? [i] : []; });
    if (adresses.length === 1) emails = adresses;
  }
  const tels = places('tel', 'telAutre'), prenoms = places('prenom'), familles = [...places('particule'), ...places('famille')], etiquettes = places('tags');
  const entier = places('nom', 'nomInverse', 'nomFin').slice(0, 1);
  if (!emails.length && !tels.length) return { ...vide, erreur: 'No “Email” or “Phone” column was found in the first row.' };
  const accords = entetes.flatMap((e, i) => { const type = accordDe(e, colonne(i)); return type ? [{ type, i }] : []; });

  // Un champ personnalisé se retrouve à son nom exact ; à défaut, au même nom sans ses accents ni sa ponctuation, s'il est seul à le porter.
  const perso = await champsPersonnalises();
  const champDe = (titre: string): Champ | undefined => {
    const avec = (f: (s: string) => string) => (f(titre) ? perso.filter((c) => f(c.key) === f(titre) || f(c.label) === f(titre)) : []);
    const proches = avec(cle);
    return avec((s) => s.trim().toLowerCase())[0] ?? (proches.length === 1 ? proches[0] : undefined);
  };
  const champs = titres.map((t, i) => ({ c: champDe(t), i })).filter((x, n, tous): x is { c: Champ; i: number } => x.c !== undefined && tous.findIndex((y) => y.c === x.c) === n)
    .map(({ c, i }) => ({ c, i, lire: lecteurDeColonne(c, colonne(i)) }));

  const lues = new Set([...emails, ...tels, ...prenoms, ...familles, ...entier, ...etiquettes, ...accords.map((a) => a.i), ...champs.map((x) => x.i)]);
  const tag = o.tag?.trim() ? await tagParNom(o.tag) : null;
  const r: ResultatImport = { ...vide, champs: champs.map((x) => x.c.label), laissees: titres.flatMap((t, i) => (lues.has(i) || !colonne(i).some(Boolean) ? [] : [t.trim() || `column ${i + 1}`])) };
  const illisibles = new Set<Champ>();

  for (const l of rangs) {
    r.lus++;
    const v = (i: number) => (l[i] ?? '').trim();
    const premier = <T,>(ou: number[], f: (s: string) => T | null): T | null => { for (const i of ou) { const x = f(v(i)); if (x) return x; } return null; };
    const email = premier(emails, normaliserEmail);
    const phone = premier(tels, (s) => telephoneImporte(s, o.indicatif));
    if (!email && !phone) { r.ignores++; continue; }

    let prenom = premier(prenoms, (s) => s) ?? '', famille = [...new Set(familles.map(v).filter(Boolean))].join(' ');
    const complet = entier.length ? v(entier[0]).replace(/\s+/g, ' ') : '';
    // À côté d'une colonne pour l'autre moitié, « Name » n'en est qu'une : « Vorname ; Name », « Nome ; Cognome ».
    if (complet && !(prenom && famille)) {
      if (prenom || (prenoms.length && !familles.length)) famille = sans(complet, prenom);
      else if (famille || familles.length && !prenoms.length) prenom = sans(complet, famille);
      else [prenom, famille] = couper(complet, sortes[entier[0]]!);
    }
    const valeurs = champs.flatMap(({ c, i, lire }): [string, unknown][] => {
      const s = v(i), x = s ? lire(s) : undefined;
      if (s && x === undefined) illisibles.add(c);
      return x === undefined ? [] : [[c.key, x]];
    });
    const { contact, cree } = await enregistrerContact({ email, phone, source: 'import', first_name: prenom || null, last_name: famille || null, fields: Object.fromEntries(valeurs) });
    if (cree) r.crees++; else r.completes++;
    // Un désinscrit du fichier le devient ici ; l'inverse n'existe pas : un fichier ne réinscrit personne.
    // Une adresse jamais confirmée attend sa confirmation, sauf si la personne reçoit déjà nos e-mails.
    const etats = accords.map((a) => lireAccord(a.type, v(a.i)));
    const etat = etats.includes('unsubscribed') ? 'unsubscribed' : etats.includes('unconfirmed') ? 'unconfirmed' : null;
    if (etat && contact.email_status === 'active' && (etat === 'unsubscribed' || cree)) await changerStatutEmail(contact.id, etat, { source: 'import' });
    if (etat === 'unconfirmed' && cree && email) r.attente++;
    if (etat === 'unsubscribed' && email) r.desinscrits++;
    if (tag) await ajouterTag(contact.id, { id: tag.id });
    for (const t of etiquettes.flatMap((i) => v(i).split(/[,;|，、；،؛]/)).map((x) => x.trim()).filter(Boolean).slice(0, 20)) await ajouterTag(contact.id, { name: t });
  }
  r.illisibles = [...illisibles];
  return r;
}

// ── Ce qu'on en dit ──
const COMMENT: Record<Champ['type'], string> = { date: 'dates like 2026-12-31', number: 'numbers like 1234.5', checkbox: 'checkboxes as yes or no', select: 'choices exactly like the options of the field', text: '' };
function enumerer(noms: string[], max = 12): string {
  const n = noms.map((x) => `“${x.length > 40 ? `${x.slice(0, 40)}…` : x}”`);
  return new Intl.ListFormat('en-US').format(n.length > max ? [...n.slice(0, max), `${n.length - max} more`] : n);
}
export function resumerImport(r: ResultatImport): string {
  return [
    `${r.lus} rows read: ${r.crees} added, ${r.completes} completed, ${r.ignores} skipped (no valid email or phone).`,
    r.desinscrits ? `${r.desinscrits} ${r.desinscrits === 1 ? 'is' : 'are'} marked as unsubscribed, as in your file.` : '',
    r.attente ? `${r.attente} of the people added won’t get your newsletters: the file doesn’t clearly say that they subscribed.` : '',
    r.illisibles.length ? `Some values of ${enumerer(r.illisibles.map((c) => c.label))} couldn’t be read, so they were left out. Write ${new Intl.ListFormat('en-US').format([...new Set(r.illisibles.map((c) => COMMENT[c.type]))])}, then import the file again.` : '',
    r.laissees.length ? `Not imported: ${enumerer(r.laissees)}. To keep a column, add a custom field with its name in Settings, then import the file again.` : '',
  ].filter(Boolean).join(' ');
}
