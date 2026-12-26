// Chercher quelqu'un comme on l'écrit chez lui : son nom dans un ordre ou dans l'autre, son numéro comme on le compose.
import 'server-only';
import { parseIncompletePhoneNumber } from 'libphonenumber-js/max';

/** Le nom d'un contact, à comparer avec « ilike » : « Marie Dupont », « Dupont Marie », et « 山田太郎 », qui s'écrit sans espace. */
export const nomCherche = (t: string): string =>
  `concat_ws(' ', ${t}.first_name, ${t}.last_name, ${t}.first_name, case when ${t}.last_name ~ '[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]' then ${t}.last_name || ${t}.first_name end)`;

/** Ce qui se retrouve dans un numéro enregistré (+33612345678) quand on tape « 06 12 34 56 78 » ou « 0033 6 12 34 56 78 ».
 *  Les neuf derniers chiffres suffisent : aucun pays n'est supposé. */
export function numeroCherche(texte: string): string | null {
  if (!/^[\p{Nd}\s()+＋./‐-―-]+$/u.test(texte)) return null;
  const c = parseIncompletePhoneNumber(texte).replace('+', '');
  const fin = c.length > 9 ? c.slice(-9) : c.replace(/^0+/, '');
  return fin.length >= 4 ? fin : null;
}
