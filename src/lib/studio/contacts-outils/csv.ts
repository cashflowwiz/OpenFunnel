// Lire et écrire des fichiers CSV, sans dépendance. La lecture accepte la virgule, le point-virgule et la tabulation,
// les guillemets, les retours à la ligne dans une cellule, et les fins de ligne Windows. « sep=; » en première ligne est un mot d'Excel.
export function lireCsv(texte: string, maxLignes = 20_001): string[][] {
  const t = texte.replace(/^﻿/, '').replace(/^sep=[,;\t]\r?\n/i, '');
  const premiere = t.slice(0, t.search(/\r|\n|$/));
  const compte = (c: string) => premiere.split(c).length - 1;
  const sep = [',', ';', '\t'].sort((a, b) => compte(b) - compte(a))[0];
  const lignes: string[][] = [];
  let ligne: string[] = [], cellule = '', entre = false;
  const finir = () => {
    ligne.push(cellule); cellule = '';
    if (ligne.some((x) => x.trim() !== '')) lignes.push(ligne);
    ligne = [];
  };
  for (let i = 0; i < t.length && lignes.length < maxLignes; i++) {
    const c = t[i];
    if (entre) {
      if (c === '"') { if (t[i + 1] === '"') { cellule += '"'; i++; } else entre = false; } else cellule += c;
    } else if (c === '"' && cellule.trim() === '') { entre = true; cellule = ''; }
    else if (c === sep) { ligne.push(cellule); cellule = ''; }
    else if (c === '\n') finir();
    else if (c !== '\r') cellule += c;
  }
  if ((cellule !== '' || ligne.length) && lignes.length < maxLignes) finir();
  return lignes;
}

// Les octets d'un fichier, lus comme du texte : de l'UTF-8, ou de l'UTF-16 (Facebook, « Texte Unicode » d'Excel), reconnu à sa marque.
// null : le fichier est écrit dans l'alphabet d'un seul pays, comme le « CSV » simple d'Excel, et ses accents seraient perdus.
export function lireOctets(octets: ArrayBuffer): string | null {
  const [a, b] = new Uint8Array(octets.slice(0, 2));
  const texte = new TextDecoder(a === 0xff && b === 0xfe ? 'utf-16le' : a === 0xfe && b === 0xff ? 'utf-16be' : 'utf-8').decode(octets);
  return texte.split('\ufffd').length - 1 > (texte.match(/[^\x00-\x7f\ufffd]/g)?.length ?? 0) ? null : texte;
}

// Une cellule qui commence par = + - @ serait lue comme une formule par un tableur : une apostrophe la neutralise.
// Un numéro de téléphone (+33…) reste tel quel : il ne contient que des chiffres.
export function cellule(v: unknown): string {
  let s = v === null || v === undefined ? '' : String(v);
  if (/^[=+\-@\t\r]/.test(s) && !/^\+\d+$/.test(s) && !/^-?\d+(\.\d+)?$/.test(s)) s = `'${s}`;
  return /[",\n\r;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export const ecrireCsv = (lignes: unknown[][]): string => `﻿${lignes.map((l) => l.map(cellule).join(',')).join('\r\n')}\r\n`;
