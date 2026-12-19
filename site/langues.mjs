// Les vingt langues du site public. L'anglais est la langue de départ : ses pages sont à la racine (/features/…).
// Chaque autre langue a son dossier (i18n/<code>/) et ses adresses (/fr, /fr/fonctions/…).
//
//   tag                 la langue de la page pour le navigateur : elle choisit aussi les lettres, en chinois comme en japonais
//   hreflang            la même pour les moteurs de recherche, quand ce n'est pas le code
//   og                  la même pour les réseaux sociaux
//   guillemets          ceux de la langue, espaces comprises : les fichiers n'ont que des guillemets droits
//   features, compare   le nom des deux familles dans l'adresse ; absents, l'adresse garde les mots anglais (ces langues ne
//                       s'écrivent pas en lettres latines, et ne s'y transcrivent pas dans une adresse)
//   tiret               la langue a besoin du tiret long (« OpenFunnel — это… ») ; ailleurs, il est refusé
//   serre               deux phrases se suivent sans espace
//   colle               un mot d'une seule lettre ne finit pas une ligne
//   titre, description  le nombre de signes que Google montre, quand ce n'est pas celui des lettres latines
const COURT = { titre: [12, 38], description: [40, 100] };
export const LANGUES = [
  { code: 'id', tag: 'id', og: 'id_ID', nom: 'Bahasa Indonesia', guillemets: ['“', '”'], features: 'fitur', compare: 'perbandingan' },
  { code: 'cs', tag: 'cs', og: 'cs_CZ', nom: 'Čeština', guillemets: ['„', '“'], features: 'funkce', compare: 'srovnani', colle: true },
  { code: 'de', tag: 'de', og: 'de_DE', nom: 'Deutsch', guillemets: ['„', '“'], features: 'funktionen', compare: 'vergleich' },
  { code: 'en', tag: 'en', og: 'en_US', nom: 'English', guillemets: ['“', '”'], features: 'features', compare: 'compare', titre: [30, 60], description: [110, 160] },
  { code: 'es', tag: 'es', og: 'es_LA', nom: 'Español', guillemets: ['“', '”'], features: 'funciones', compare: 'comparar' },
  { code: 'fr', tag: 'fr', og: 'fr_FR', nom: 'Français', guillemets: ['«\u00a0', '\u00a0»'], features: 'fonctions', compare: 'comparatif' },
  { code: 'it', tag: 'it', og: 'it_IT', nom: 'Italiano', guillemets: ['“', '”'], features: 'funzioni', compare: 'confronto' },
  { code: 'nl', tag: 'nl', og: 'nl_NL', nom: 'Nederlands', guillemets: ['“', '”'], features: 'functies', compare: 'vergelijken' },
  { code: 'pl', tag: 'pl', og: 'pl_PL', nom: 'Polski', guillemets: ['„', '”'], features: 'funkcje', compare: 'porownanie', colle: true },
  { code: 'pt', tag: 'pt-BR', hreflang: 'pt', og: 'pt_BR', nom: 'Português', guillemets: ['“', '”'], features: 'recursos', compare: 'comparar' },
  { code: 'ro', tag: 'ro', og: 'ro_RO', nom: 'Română', guillemets: ['„', '”'], features: 'functii', compare: 'comparatie' },
  { code: 'vi', tag: 'vi', og: 'vi_VN', nom: 'Tiếng Việt', guillemets: ['“', '”'], features: 'tinh-nang', compare: 'so-sanh' },
  { code: 'tr', tag: 'tr', og: 'tr_TR', nom: 'Türkçe', guillemets: ['“', '”'], features: 'ozellikler', compare: 'karsilastirma' },
  { code: 'ru', tag: 'ru', og: 'ru_RU', nom: 'Русский', guillemets: ['«', '»'], features: 'vozmozhnosti', compare: 'sravnenie', tiret: true, colle: true },
  { code: 'uk', tag: 'uk', og: 'uk_UA', nom: 'Українська', guillemets: ['«', '»'], features: 'mozhlyvosti', compare: 'porivniannia', tiret: true, colle: true },
  { code: 'ar', tag: 'ar', og: 'ar_AR', nom: 'العربية', dir: 'rtl', guillemets: ['«', '»'] },
  { code: 'hi', tag: 'hi', og: 'hi_IN', nom: 'हिन्दी', guillemets: ['“', '”'] },
  { code: 'ko', tag: 'ko', og: 'ko_KR', nom: '한국어', guillemets: ['‘', '’'], ...COURT },
  { code: 'ja', tag: 'ja', og: 'ja_JP', nom: '日本語', guillemets: ['「', '」'], serre: true, ...COURT },
  { code: 'zh', tag: 'zh-Hans', hreflang: 'zh-Hans', og: 'zh_CN', nom: '简体中文', guillemets: ['“', '”'], serre: true, ...COURT },
].map((L) => ({ hreflang: L.code, titre: [24, 66], description: [95, 170], traduites: 'features' in L, features: 'features', compare: 'compare', ...L }));

export const ANGLAIS = LANGUES.find((L) => L.code === 'en');
