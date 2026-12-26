// Les champs personnalisés des contacts (Settings › Custom fields) : leur définition, et la lecture d'une valeur, saisie ou tirée d'un fichier.
import 'server-only';
import { q } from '../../db';
import { cle, ouiNon } from './colonnes';

export interface Champ { key: string; label: string; type: 'text' | 'number' | 'date' | 'select' | 'checkbox'; options: string[]; position: number }

export async function champsPersonnalises(): Promise<Champ[]> {
  return q<Champ>(`select key, label, type, options, position from contact_fields order by position, label`);
}

// ── Les nombres : « 1 234,5 », « 1.234,5 », « 1,234.5 », « 1'234.5 », chaque pays a ses signes ──
// Les chiffres arabes, persans et hindis deviennent les nôtres ; les espaces, l'apostrophe et la monnaie ne comptent pas.
const chiffres = (s: string): string => s.normalize('NFKC').replace(/[\u0660-\u0669\u06f0-\u06f9\u0966-\u096f]/g, (c) => String((c.charCodeAt(0) & 15) - (c >= '\u0966' ? 6 : 0)));
const nombreNu = (s: string): string => chiffres(s).replace(/[\s'’\u066c\p{Sc}%]/gu, '').replace('\u066b', '.').replace(/^[−–]/, '-');
// Le signe des décimales que montre un nombre. null : il n'en montre pas, ou « 1,234 » se lirait de deux façons.
function decimaleDe(s: string): string | null {
  const signes = s.replace(/[^.,]/g, '');
  if (new Set(signes).size === 2) return signes[signes.length - 1];
  if (signes.length > 1) return signes[0] === '.' ? ',' : '.';
  return !signes || /^[-+]?[1-9]\d{0,2}[.,]\d{3}$/.test(s) ? null : signes;
}
/** undefined : ce n'est pas un nombre, ou on ne peut pas savoir lequel (« 1,234 »), sauf si le signe des décimales est connu. */
export function lireNombre(texte: string, decimale?: string): number | undefined {
  const s = nombreNu(texte);
  const d = /[.,]/.test(s) ? decimaleDe(s) ?? decimale : '.';
  if (!d) return undefined;
  const [entier, fin = '', ...trop] = s.split(d);
  if (trop.length || !/^[-+]?(\d*|\d{1,3}([.,]\d{2,3})*[.,]\d{3})$/.test(entier) || !/^\d*$/.test(fin) || !/\d/.test(s)) return undefined;
  return Number(`${entier.replace(/[.,]/g, '')}.${fin || 0}`);
}

// ── Les dates : l'année d'abord (2026-12-31, 2026年12月31日), ou le jour et le mois, dans un ordre qui change d'un pays à l'autre ──
const ANNEE_DABORD = /^(\d{4})\s?[-/.年년]\s?(\d{1,2})\s?[-/.月월]\s?(\d{1,2})(?!\d)/, ANNEE_A_LA_FIN = /^(\d{1,2})\s?([-/.])\s?(\d{1,2})\s?\2\s?(\d{4})(?!\d)/;
// true : le jour d'abord ; false : le mois. Avec des points, c'est toujours le jour.
const jourDabord = (s: string): boolean | null => { const m = ANNEE_A_LA_FIN.exec(s); return !m ? null : m[2] === '.' || Number(m[1]) > 12 || m[1] === m[3] ? true : Number(m[3]) > 12 ? false : null; };
function lireDate(texte: string, ordre: boolean | null): string | undefined {
  const s = chiffres(texte).trim(), a = ANNEE_DABORD.exec(s), b = ANNEE_A_LA_FIN.exec(s), jour = jourDabord(s) ?? ordre;
  if (!a && (!b || jour === null)) return undefined;
  const [an, mois, j] = (a ? [a[1], a[2], a[3]] : jour ? [b![4], b![3], b![1]] : [b![4], b![1], b![3]]).map(Number);
  const t = new Date(Date.UTC(an, mois - 1, j));
  return an >= 1900 && an <= 2100 && t.getUTCMonth() === mois - 1 && t.getUTCDate() === j ? t.toISOString().slice(0, 10) : undefined;
}

// Une valeur reçue d'un formulaire, ramenée au type du champ. undefined : la valeur ne convient pas.
export function lireValeur(c: Champ, v: unknown, decimale?: string): string | number | boolean | null | undefined {
  if (c.type === 'checkbox') return v === 'on' || v === 'true' || v === '1' || v === true;
  const s = typeof v === 'string' ? v.trim().slice(0, 500) : '';
  if (!s) return null;
  if (c.type === 'number') return lireNombre(s, decimale);
  if (c.type === 'date') return /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) ? s : undefined;
  if (c.type === 'select') return c.options.includes(s) ? s : undefined;
  return s;
}

/** Lit les valeurs d'une colonne de fichier. L'ordre du jour et du mois, le signe des décimales : ce qu'une valeur montre vaut pour toute sa
 *  colonne. undefined : la valeur n'est pas lue, elle ne se garde pas telle quelle. */
export function lecteurDeColonne(c: Champ, colonne: string[]): (v: string) => string | number | boolean | undefined {
  const seul = <T,>(x: (T | null | undefined)[]): T | undefined => { const u = [...new Set(x.filter((y): y is T => y !== null && y !== undefined))]; return u.length === 1 ? u[0] : undefined; };
  if (c.type === 'checkbox') return (v) => ouiNon(v) ?? undefined;
  if (c.type === 'select') return (v) => (c.options.includes(v) ? v : seul(c.options.filter((o) => cle(o) === cle(v))));
  if (c.type === 'number') { const d = seul(colonne.map((v) => (lireNombre(v) === undefined ? null : decimaleDe(nombreNu(v))))); return (v) => lireNombre(v, d); }
  if (c.type === 'date') { const ordre = seul(colonne.map((v) => jourDabord(chiffres(v).trim()))) ?? null; return (v) => lireDate(v, ordre); }
  return (v) => v.slice(0, 500);
}

export function afficherValeur(c: Champ, v: unknown): string {
  if (v === null || v === undefined || v === '') return '—';
  if (c.type === 'checkbox') return v ? 'Yes' : 'No';
  return String(v);
}
