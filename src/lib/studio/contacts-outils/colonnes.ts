// Reconnaître une colonne d'un fichier de contacts, et ce que dit une cellule sur l'accord de la personne, dans les langues de mots.ts.
import { MOTS, type Sorte } from './mots';

// Le chinois et le japonais n'ont pas d'espaces entre les mots, le coréen en met où il veut : on y cherche les mots tels quels.
const LIE = '\\p{Script=Han}\\p{Script=Hiragana}\\p{Script=Katakana}\\p{Script=Hangul}ー';
const ESPACE_LIE = new RegExp(`(?<=[${LIE}]) (?=[${LIE}])`, 'gu'), EST_LIE = new RegExp(`[${LIE}]`, 'u');
const LETTRES: Record<string, string> = { ı: 'i', đ: 'd', ł: 'l', ø: 'o', ß: 'ss', æ: 'ae', œ: 'oe', ى: 'ي', ة: 'ه', ـ: '', ʼ: ' ' };

// Un texte ramené à ses mots, pour comparer sans se soucier des majuscules, des accents, de la ponctuation ni de « OptOut » écrit d'un bloc.
// Les voyelles de l'hindi sont des signes ajoutés à la lettre : elles restent, seul le point souscrit part.
export const cle = (s: string): string => s.normalize('NFKD').replace(/[^\P{M}\u0900-\u093B\u093E-\u0963]/gu, '').replace(/(\p{Ll})(\p{Lu})/gu, '$1 $2')
  .toLowerCase().replace(/[ıđłøßæœىةـʼ]/g, (c) => LETTRES[c]).normalize('NFC').replace(/[^\p{L}\p{N}\p{M}]+/gu, ' ').trim()
  .replace(/(?<![^ ])e mail/g, 'email').replace(/whats app/g, 'whatsapp').replace(ESPACE_LIE, '');

const bruts = (sortes: Sorte[]): string[] => Object.values(MOTS).flatMap((l) => sortes.flatMap((s) => l[s]?.split('|') ?? []));
/** Les mots d'une sorte, un par cellule entière. */
const entiers = (...sortes: Sorte[]): Set<string> => new Set(bruts(sortes).map((m) => cle(m) || m));
// Les mots à chercher dans un texte : ceux qui ont des espaces autour d'eux, puis ceux des écritures liées.
function motifs(sortes: Sorte[]): [string, string] {
  const [a, b]: [Set<string>, Set<string>] = [new Set(), new Set()];
  for (const m of bruts(sortes)) { const c = cle(m); if (c && !m.startsWith('=')) (EST_LIE.test(c) ? b : a).add(m.endsWith('*') ? `${c}\\S*` : c); }
  const ou = (x: Set<string>) => [...x].sort((x1, x2) => x2.length - x1.length).join('|');
  return [ou(a), ou(b)];
}
const contient = (debut: '^' | '', ...sortes: Sorte[]): RegExp => { const [a, b] = motifs(sortes); return new RegExp(`${debut || '(?:^| )'}(?:${a})(?= |$)|${debut}(?:${b})`, 'u'); };
// « not subscribed », « nicht mehr abonniert », « ne potvrzen », « 未订阅 » : la négation est collée au mot, ou deux mots plus tôt.
function nie(ecart: number, ...sortes: Sorte[]): RegExp {
  const [na, nb] = motifs(['negation']), [a, b] = motifs(sortes);
  return new RegExp(`(?:^| )(?:${na})(?: (?:\\S+ ){0,${ecart}})?(?:${a})(?= |$)|(?:${nb})(?:${b})`, 'u');
}

// ── Les colonnes de la fiche ──
const FICHE: Sorte[] = ['email', 'tel', 'telAutre', 'prenom', 'famille', 'particule', 'nom', 'nomInverse', 'nomFin', 'tags'];
const COLONNES = new Map(FICHE.flatMap((s) => [...entiers(s)].map((m): [string, Sorte] => [m, s])));
export const colonneDe = (entete: string): Sorte | null => COLONNES.get(entete) ?? null;

// ── Les colonnes qui disent si la personne veut nos e-mails ──
// Chaque outil a les siennes : « Subscription status : Not subscribed », « Unsubscribed from marketing : true », « UNSUB_TIME : 2025-03-04 »,
// « Newsletter : Nein ». Une seule qui dit non suffit ; celles qui parlent des SMS, ou d'enrichir une fiche, ne disent rien des e-mails.
export type Accord = 'statut' | 'refus' | 'accord';
const AUTRE_SUJET = /(^| )(link|url|token|hash|key)$|enrich|anreicher|arricch|verrijk|wzbogac|enriquec/;
const PAR_TELEPHONE = /(^| )(sms|mms|rcs|texts?|phone|calls?|whatsapp|viber|telegram|messenger|push|tele?f\S*|telephon\S*|телефон\S*)( |$)|電話|电话|전화|携帯|手机|手機|문자|هاتف/;
const COURRIER = contient('', 'email', 'courrier'), LETTRE = contient('', 'email', 'courrier', 'lettre', 'pub');
const REFUS = contient('', 'parti'), REFUS_ENTIER = entiers('parti'), REFUS_NIE = nie(0, 'inscrit');
const ACCEPTE = /^subscribed( |$)|(^| )opt(ed)? ?in( |$)|accepts (.* )?marketing|marketing consent/, ACCORD = contient('', 'inscrit', 'accord', 'abo'), ACCORD_ENTIER = entiers('inscrit', 'lettre', 'accord');
const STATUT = contient('', 'statut'), STATUT_ENTIER = entiers('statut'), ABO_ENTIER = entiers('abo'), PUB_ENTIER = entiers('pub'), D_ACCORD = contient('', 'accord');
const CONNUS = motifs(['statut', 'abo', 'lettre', 'courrier', 'email', 'pub', 'accord', 'inscrit']).map((m, i) => new RegExp(i ? `(?:${m})` : `(?:^| )(?:${m})(?= |$)`, 'gu'));
// « Estado de la suscripción » ne parle que d'abonnement ; « Email verification status » ou « Statut du lead » parle d'autre chose.
const queDesMotsConnus = (e: string): boolean => e.replace(CONNUS[0], ' ').replace(CONNUS[1], ' ').split(' ').every((m) => (EST_LIE.test(m) ? /^[のをにでは的의를을]$/.test(m) : m.length <= 3 || /^(dell[ae]?|degli|all[ae])$/.test(m)));

/** Ce qu'une colonne dit de l'accord, d'après son nom (déjà passé par cle) et ses valeurs. */
export function accordDe(e: string, valeurs: string[]): Accord | null {
  if (AUTRE_SUJET.test(e) || (PAR_TELEPHONE.test(e) && !COURRIER.test(e))) return null;
  if (REFUS.test(e) || REFUS_ENTIER.has(e) || REFUS_NIE.test(e)) return 'refus';
  if (ACCEPTE.test(e) || ACCORD_ENTIER.has(e)) return 'accord';
  // Un simple « Status », un simple « Abonnement », parle parfois d'autre chose (Lead, Premium) : il ne compte que si l'un de ses mots parle
  // d'e-mails. « Newsletterstatus », en un mot, est les deux à la fois.
  if (STATUT_ENTIER.has(e) !== ABO_ENTIER.has(e)) return valeurs.some(parleDEmails) ? 'statut' : null;
  if (PUB_ENTIER.has(e)) return valeurs.some((v) => v) && valeurs.every((v) => !v || ouiNon(v) !== null) ? 'accord' : null;
  if (STATUT.test(e)) return queDesMotsConnus(e) ? 'statut' : null;
  return ACCORD.test(e) && (LETTRE.test(e) || (D_ACCORD.test(e) && queDesMotsConnus(e))) ? 'accord' : null;
}

// ── Ce que dit une cellule ──
const PARTI = contient('', 'parti', 'rejet'), PARTI_ENTIER = entiers('parti'), PAS_INSCRIT = nie(2, 'inscrit'), PAS_D_ACCORD = nie(2, 'accord', 'lettre', 'courrier', 'email');
const ATTENTE = contient('', 'attente'), PAS_CONFIRME = nie(2, 'actif'), REFUSE = contient('', 'refuse');
const INSCRIT = contient('', 'inscrit', 'actif'), INSCRIT_ENTIER = entiers('inscrit'), COMMENCE = contient('^', 'inscrit', 'actif');
const OUI = entiers('oui'), NON = entiers('non'), COMMENCE_NON = contient('^', 'non');
// Une case vide, un tiret, un lien, ou la date zéro d'une base (0000-00-00, 1970-01-01) ne dit rien.
const RIEN = /^(|n ?a|null|none|nil|undefined)$/, SANS_DATE = /^(0000\D|1970\D0?1\D0?1|0?1\D0?1\D1970)|^https?:\/\//i;

const lu = (v: string): string => { const t = v.trim().slice(0, 300); return cle(t) || t.replace(/[\p{M}\p{P}\s]/gu, ''); };
const parleDEmails = (v: string): boolean => { const s = lu(v); return PARTI.test(s) || PARTI_ENTIER.has(s) || PAS_INSCRIT.test(s) || ATTENTE.test(s) || PAS_CONFIRME.test(s) || COMMENCE.test(s) || INSCRIT_ENTIER.has(s); };

/** Oui ou non, dans les mots des vingt langues et ceux qu'écrit un tableur (VRAI, FALSCH, ИСТИНА). null : ni l'un ni l'autre. */
export function ouiNon(v: string): boolean | null { const s = lu(v); return OUI.has(s) ? true : NON.has(s) ? false : null; }

export function lireAccord(type: Accord, valeur: string): 'unsubscribed' | 'unconfirmed' | null {
  const s = lu(valeur);
  if (RIEN.test(s) || SANS_DATE.test(valeur.trim())) return null;
  if (PARTI.test(s) || PARTI_ENTIER.has(s) || PAS_INSCRIT.test(s) || PAS_D_ACCORD.test(s)) return 'unsubscribed';
  if (ATTENTE.test(s) || PAS_CONFIRME.test(s)) return 'unconfirmed';
  if (REFUSE.test(s)) return 'unsubscribed';
  if (INSCRIT.test(s) || INSCRIT_ENTIER.has(s)) return null;
  // Une colonne de refus se remplit d'un oui, d'une date ou d'un motif ; une colonne d'accord, d'une date ou d'une adresse IP.
  if (type === 'refus') return NON.has(s) ? null : 'unsubscribed';
  if (NON.has(s)) return 'unsubscribed';
  if (type === 'accord') return COMMENCE_NON.test(s) ? 'unconfirmed' : null;
  // Un statut qu'on ne connaît pas n'est pas un oui.
  return OUI.has(s) || D_ACCORD.test(s) ? null : 'unconfirmed';
}
