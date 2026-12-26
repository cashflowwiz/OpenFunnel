// Les mots des fichiers de contacts, dans les vingt langues du site public : chaque outil, chaque tableur nomme ses colonnes et ses
// états dans la langue de celui qui s'en sert. Comparés le 25/12/2026 aux aides de HubSpot (8 langues) et de Pipedrive (14 langues).
//
// « * » en fin de mot : la suite n'importe pas. « = » en tête : la cellule entière, et rien d'autre (« Baja California » n'est pas un
// désinscrit). Un mot qui change de sens d'un pays à l'autre (« apelido », « cep ») n'y est pas : sa colonne est signalée, pas devinée.
export type Sorte =
  // ── La fiche. Un nom entier s'écrit prénom d'abord (nom), nom de famille d'abord (nomInverse) ou prénom en dernier mot (nomFin). ──
  | 'email' | 'tel' | 'telAutre' | 'prenom' | 'famille' | 'particule' | 'nom' | 'nomInverse' | 'nomFin' | 'tags'
  // ── De quoi parle une colonne : un état, un abonnement, une lettre, des e-mails, la publicité, un accord. ──
  | 'statut' | 'abo' | 'lettre' | 'courrier' | 'pub' | 'accord'
  // ── Ce que dit une cellule. Nié, « inscrit » ou « accord » veut dire non, et « actif » veut dire en attente. ──
  | 'inscrit' | 'actif' | 'parti' | 'rejet' | 'refuse' | 'attente' | 'negation' | 'oui' | 'non';

export const MOTS: Record<string, Partial<Record<Sorte, string>>> = {
  en: {
    email: 'email|email address|mail|mail address|email 1|email 1 value|primary email|contact email', prenom: 'first name|firstname|first|given name|forename', famille: 'last name|lastname|last|surname|family name', nom: 'name|full name|fullname|contact name', tags: 'tags|tag',
    tel: 'phone|phone number|mobile|mobile phone|mobile number|mobile phone number|telephone|telephone number|tel|cell|cell phone|phone 1|phone 1 value|primary phone|home phone|work phone|business phone', telAutre: 'sms|sms number|sms phone number|whatsapp|whatsapp number',
    statut: 'status|state', abo: 'subscription|subscriber', lettre: 'newsletter|newsletters', courrier: 'email*|mails|mailing*', pub: 'marketing*|avg|privacy', accord: 'consent|consents|consented|permission|permissions|accept|accepts|accepted|agree|agrees|agreed|granted|gdpr|rgpd|dsgvo|rodo|lgpd|kvkk',
    inscrit: 'subscribed|subscriber|opted in|opt in|optin', actif: 'active|confirmed', negation: 'not|never|non|no|without|no longer', attente: 'pending|unconfirmed|unverified|awaiting*',
    parti: 'unsub*|un sub*|opt out|opted out|optout|optedout|do not email|do not contact|email disabled|blacklist*|blocklist*|black list*|block list*', rejet: 'bounce*|hardbounce*|softbounce*|complain*|spam*|junk|cleaned|suppressed|declined', refuse: 'refus*|reject*|denied|withdrawn|revoked|disagree*|blocked',
    oui: 'yes|y|true|t|1|on|x|✓|✔|☑|✅', non: 'no|n|false|f|0|off|never|✗|✘|✖|☐|❌',
  },
  fr: {
    email: 'adresse email|adresse mail|adresse électronique|adresse de messagerie|adresse courriel|courriel|email de contact', prenom: 'prénom|prénoms', famille: 'nom|nom de famille', nom: 'nom complet|prénom nom|prénom et nom', tags: 'étiquette|étiquettes',
    tel: 'téléphone|numéro de téléphone|n° de téléphone|tél|tél mobile|tél portable|téléphone mobile|téléphone portable|numéro de téléphone mobile|numéro de portable|numéro de mobile|portable|gsm',
    statut: 'statut|état', abo: 'abonnement|abonné|inscription', lettre: 'infolettre|lettre d’information', courrier: 'courriel|courriels', pub: 'commercial|commerciale|commerciales|commerciaux|prospection|publicité|publicitaire|publicitaires', accord: 'consentement|accord|autorisation|accepte|accepté|autorise',
    inscrit: 'abonné|abonnée|abonnés|inscrit|inscrite|inscrits', actif: 'actif|active|confirmé|confirmée', negation: 'non|pas|jamais|plus|sans|aucun|aucune', attente: 'en attente|à confirmer',
    parti: 'désinscri*|désabonn*|liste noire|liste de blocage', rejet: 'rebond|en rebond|indésirable', refuse: 'refus*|rejet*|retiré|révoqué|bloqué|bloquée', oui: 'oui|vrai', non: 'non|faux|jamais',
  },
  es: {
    email: 'correo|correo electrónico|dirección de correo|dirección de correo electrónico|dirección de email|dirección email', prenom: 'primer nombre|nombre de pila|nombres', famille: 'apellido|apellidos|primer apellido|segundo apellido|apellido 1|apellido 2|apellido paterno|apellido materno',
    nom: 'nombre|nombre completo|nombre y apellido|nombre y apellidos|nombres y apellidos|nombre del contacto', nomInverse: 'apellidos y nombre|apellidos y nombres|apellido y nombre|apellidos nombre', tags: 'etiqueta|etiquetas',
    tel: 'teléfono|número de teléfono|nº de teléfono|teléfono móvil|número de teléfono móvil|teléfono celular|número de móvil|número de celular|móvil|celular',
    statut: 'estado|estatus|situación', abo: 'suscripción|suscriptor|inscripción', lettre: 'boletín|boletín informativo|boletines', courrier: 'correo|correos', pub: 'comercial|comerciales|publicidad|promociones', accord: 'consentimiento|autorización|autoriza|autorizo|acepta|acepto|permiso',
    inscrit: 'suscrito|suscrita|suscritos|suscriptor|suscriptora|inscrito|inscrita|=alta|=de alta|dado de alta|dada de alta', actif: 'activo|activa|confirmado|confirmada', negation: 'no|nunca|ya no|sin|ningún|ninguna', attente: 'pendiente|por confirmar|en espera',
    parti: '=baja|=de baja|dado de baja|dada de baja|dio de baja|darse de baja|dar de baja|baja de la newsletter|baja del boletín|desuscri*|suscripción cancelada|suscripción anulada|cancelar suscripción|canceló la suscripción|canceló su suscripción|anuló la suscripción|anuló su suscripción|lista negra',
    rejet: 'rebotado|rebotada|rebote|correo no deseado', refuse: 'rechaz*|deneg*|revocad*|retirad*|bloquead*', oui: 'sí|verdadero', non: 'no|falso|nunca',
  },
  pt: {
    email: 'endereço de email|endereço email|correio eletrónico|correio eletrônico|endereço eletrônico|endereço de correio eletrónico', prenom: 'primeiro nome|nome próprio', famille: 'sobrenome|último nome|nome de família', nom: 'nome|nome completo|nome e sobrenome|nome do contato|nome do contacto', tags: 'etiqueta|etiquetas|marcadores',
    tel: 'telefone|número de telefone|nº de telefone|telefone celular|número de telefone celular|telefone móvel|celular|número de celular|telemóvel|número de telemóvel',
    statut: 'situação|estado', abo: 'assinatura|assinante|inscrição|subscrição', lettre: 'boletim|boletim informativo', courrier: 'mensagens', pub: 'comercial|comerciais|publicidade|promoções', accord: 'consentimento|autorização|autoriza|autorizo|aceita|aceito|permissão',
    inscrit: 'inscrito|inscrita|assinante|subscrito|subscrita|subscritor|subscritora|cadastrado|cadastrada', actif: 'ativo|ativa|activo|activa|confirmado|confirmada', negation: 'não|nunca|sem|nenhum|nenhuma', attente: 'pendente|aguardando|a confirmar|por confirmar|em espera',
    parti: 'descadastr*|desinscri*|desinscrev*|inscrição cancelada|assinatura cancelada|subscrição cancelada|cancelar inscrição|cancelou a inscrição|cancelou a assinatura|cancelou a subscrição|lista negra', refuse: 'recus*|rejeitad*|negad*|revogad*|retirad*|bloquead*', oui: 'sim|verdadeiro', non: 'não|falso|nunca',
  },
  it: {
    email: 'indirizzo email|indirizzo mail|indirizzo di posta elettronica|posta elettronica', prenom: 'nome proprio', famille: 'cognome', nom: 'nome|nome completo|nome e cognome|nome cognome', nomInverse: 'cognome e nome|cognome nome', tags: 'etichetta|etichette',
    tel: 'telefono|numero di telefono|numero telefono|telefono cellulare|cellulare|numero di cellulare|numero cellulare|recapito telefonico',
    statut: 'stato', abo: 'iscrizione|iscritto|abbonamento|sottoscrizione', lettre: 'bollettino', pub: 'commerciale|commerciali|pubblicità|pubblicitarie|promozionali', accord: 'consenso|autorizzazione|accetta|accetto|acconsente|acconsento',
    inscrit: 'iscritto|iscritta|iscritti|abbonato|abbonata', actif: 'attivo|attiva|confermato|confermata', negation: 'non|mai|senza|nessun|nessuna', attente: 'in attesa|da confermare|in sospeso',
    parti: 'disiscri*|disabbona*|iscrizione annullata|iscrizione cancellata|annullamento iscrizione|cancellazione iscrizione|cancellato dalla newsletter|cancellata dalla newsletter|lista nera', rejet: 'rimbalzat*|posta indesiderata', refuse: 'rifiut*|respint*|negato|negata|revocat*|ritirat*|bloccat*', oui: 'sì|vero', non: 'no|falso|mai',
  },
  de: {
    email: 'email adresse|emailadresse|mailadresse|mail adresse', prenom: 'vorname|vornamen', famille: 'nachname|familienname|zuname', nom: 'name|vollständiger name|vor und nachname|vorname nachname|vorname und nachname|vorname name', nomInverse: 'name vorname|nachname vorname|nachname und vorname', tags: 'schlagwort|schlagwörter|schlagworte|etikett|etiketten',
    tel: 'telefon|telefonnummer|telefon nummer|telefon nr|telefonnr|tel nr|telefon mobil|telefon privat|handy|handynummer|handy nummer|mobil|mobiltelefon|mobilnummer|mobilfunk|mobilfunknummer|mobiltelefonnummer|rufnummer',
    statut: 'zustand|newsletterstatus|emailstatus|abostatus|abonnementstatus|abonnentenstatus|anmeldestatus|empfängerstatus|marketingstatus', abo: 'abo|abos|abonnement|abonnements|abonnent|abonnenten|anmeldung|newsletterstatus|emailstatus|abostatus|abonnementstatus|abonnentenstatus|anmeldestatus|empfängerstatus|marketingstatus',
    lettre: 'rundbrief|rundschreiben|newsletteranmeldung', courrier: 'werbemail*', pub: 'werbung|werbliche', accord: 'einwilligung|zustimmung|einverständnis|einverstanden|erlaubnis|zugestimmt|stimme zu|newslettereinwilligung|werbeeinwilligung|marketingeinwilligung|emaileinwilligung',
    inscrit: 'abonniert|abonnent|abonnentin|angemeldet|eingetragen', actif: 'aktiv|bestätigt', negation: 'nicht|kein|keine|keinen|nie|ohne', attente: 'ausstehend|unbestätigt|wartend|wartet*',
    parti: 'abgemeldet*|abmeld*|abbestell*|ausgetragen|austragung*|newsletterabmeldung|stimme nicht zu|sperrliste|schwarze liste', rejet: 'unzustellbar*|gebounct', refuse: 'abgelehnt*|verweiger*|widerruf*|widerspr*|widersprochen|gesperrt|blockiert', oui: 'ja|wahr', non: 'nein|falsch|nie',
  },
  nl: {
    email: 'emailadres|email adres|mailadres|mail adres', prenom: 'voornaam|roepnaam', famille: 'achternaam|familienaam', particule: 'tussenvoegsel|tussenvoegsels', nom: 'naam|volledige naam|voor en achternaam|voornaam achternaam|voornaam en achternaam', tags: 'labels|etiket|etiketten',
    tel: 'telefoon|telefoonnummer|telefoon nummer|telefoonnr|tel nr|mobiel|mobiele telefoon|mobiel nummer|mobiele nummer|mobiel telefoonnummer|gsm nummer|gsmnummer',
    statut: 'nieuwsbriefstatus|emailstatus|abonnementsstatus|abonnementstatus|inschrijfstatus|aanmeldstatus|marketingstatus', abo: 'abonnement|abonnee|inschrijving|aanmelding|nieuwsbriefstatus|emailstatus|abonnementsstatus|abonnementstatus|inschrijfstatus|aanmeldstatus|marketingstatus',
    lettre: 'nieuwsbrief|nieuwsbrieven', pub: 'commerciële|reclame', accord: 'toestemming|akkoord', inscrit: 'ingeschreven|geabonneerd|abonnee|aangemeld', actif: 'actief|bevestigd', negation: 'niet|nooit|geen|zonder', attente: 'in afwachting|wachtend|onbevestigd|te bevestigen',
    parti: 'uitgeschreven|uitschrijf*|uitschrijv*|afgemeld*|afmeld*|zwarte lijst', rejet: 'gebounced|ongewenst*', refuse: 'geweigerd*|afgewezen|ingetrokken|geblokkeerd', oui: 'ja|waar', non: 'nee|neen|onwaar|nooit',
  },
  pl: {
    email: 'adres email|adres emailowy|adres poczty elektronicznej|poczta elektroniczna|poczta', prenom: 'imię|imiona', famille: 'nazwisko', nom: 'imię i nazwisko|imię nazwisko|pełne imię i nazwisko', nomInverse: 'nazwisko i imię|nazwisko imię', tags: 'tagi|etykieta|etykiety',
    tel: 'telefon|numer telefonu|nr telefonu|nr tel|telefon komórkowy|numer telefonu komórkowego|numer komórki|komórka', statut: 'stan', abo: 'subskrypcja|subskrypcji|subskrybent|subskrybenta|zapis|zapisu', lettre: 'newslettera|newsletterze|biuletyn|biuletynu',
    pub: 'marketingowy|marketingowa|marketingowe|marketingowych|handlowa|handlowe|handlowych', accord: 'zgoda|zgody|zgodę|zgadzam się', inscrit: 'zapisany|zapisana|zapisano|subskrybowany|subskrybowana|subskrybuje|subskrybent|subskrybentka', actif: 'aktywny|aktywna|potwierdzony|potwierdzona|potwierdzono',
    negation: 'nie|nigdy|brak|bez', attente: 'oczekuj*|do potwierdzenia|niepotwierdzon*',
    parti: 'wypisa*|zrezygnowa*|rezygnacja z wiadomości|rezygnacja z subskrypcji|rezygnacji z subskrypcji|rezygnacja z newslettera|rezygnacja z mailingu|odsubskryb*|subskrypcja anulowana|anulowana subskrypcja|anulowano subskrypcję|czarna lista|czarnej liście', rejet: 'odbity|odbita|niedostarczaln*', refuse: 'odrzucon*|odmow*|odmówi*|wycofan*|cofnięt*|zablokowan*',
    oui: 'tak|prawda', non: 'nie|fałsz|nigdy',
  },
  cs: {
    email: 'emailová adresa|elektronická pošta', prenom: 'křestní jméno|křestní', famille: 'příjmení', nom: 'jméno|celé jméno|jméno a příjmení|jméno příjmení', nomInverse: 'příjmení a jméno|příjmení jméno', tags: 'štítek|štítky|tagy', tel: 'telefon|telefonní číslo|číslo telefonu|mobil|mobilní telefon|mobilní číslo',
    statut: 'stav', abo: 'odběr|odběru|odběratel|odběratele|přihlášení', lettre: 'newsletteru|zpravodaj|zpravodaje|novinky|novinek', pub: 'marketingový|marketingová|marketingové|marketingu|obchodní|obchodních|sdělení', accord: 'souhlas|souhlasí|souhlasím|souhlasu',
    inscrit: 'přihlášen|přihlášena|přihlášený|přihlášená|přihlášeno|odběratel|odebírá', actif: 'aktivní|potvrzen|potvrzena|potvrzený|potvrzená|potvrzeno', negation: 'ne|není|nikdy|bez', attente: 'čeká*|nepotvrzen*|k potvrzení',
    parti: 'odhlás*|odhláš*|zrušil odběr|zrušila odběr|zrušený odběr|odběr zrušen|černá listina', rejet: 'nedoručiteln*', refuse: 'odmítnut*|odmítl*|zamítnut*|odvolán*|zablokovan*|blokovan*', oui: 'ano|pravda', non: 'ne|nepravda|nikdy',
  },
  ro: {
    email: 'adresă de email|adresa de email|adresă email|adresa email|poștă electronică|poșta electronică', prenom: 'prenume|prenumele', famille: 'nume de familie|numele de familie', nom: 'nume|numele|nume complet|numele complet|prenume și nume', tags: 'etichetă|etichete',
    tel: 'telefon|număr de telefon|număr telefon|numărul de telefon|nr telefon|nr de telefon|telefon mobil|număr de mobil|mobil', statut: 'stare|starea|statut|statutul', abo: 'abonament|abonamentului|abonare|abonării|abonat|abonatului|înscriere|înscrierii', lettre: 'newsletterul|newsletterului|buletin informativ',
    pub: 'comercial|comerciale', accord: 'consimțământ|consimțământul|consimțământului|acord|acordul|acordului', inscrit: 'abonat|abonată|înscris|înscrisă', actif: 'activ|activă|confirmat|confirmată', negation: 'ne|nu|niciodată|fără', attente: 'în așteptare|de confirmat|așteaptă*',
    parti: 'dezabon*|abonare anulată|abonament anulat|lista neagră', refuse: 'refuz*|respins*|retras|retrasă|revocat*|blocat|blocată', oui: 'da|adevărat', non: 'nu|fals|niciodată',
  },
  tr: {
    email: 'e posta|eposta|e posta adresi|eposta adresi|email adresi|mail adresi|elektronik posta', prenom: 'ilk ad|ilk isim', famille: 'soyad|soyadı|soy ad|soy adı|soyisim|soy isim', nom: 'ad|adı|isim|ismi|ad soyad|adı soyadı|ad soyadı|isim soyisim|tam ad|tam adı', nomInverse: 'soyad ad|soyadı adı', tags: 'etiket|etiketler',
    tel: 'telefon|telefon numarası|telefon no|tel no|cep telefonu|cep telefonu numarası|cep numarası|cep tel|cep no|gsm|gsm no|mobil telefon', statut: 'durum|durumu|statü|statüsü', abo: 'abonelik|abone', lettre: 'bülten|bülteni|haber bülteni|e bülten|ebülten', courrier: 'e posta*|eposta*', pub: 'pazarlama|reklam|ticari|ileti|iletisi',
    accord: 'onay|onayı|izin|izni|rıza|rızası|kabul', inscrit: 'abone|abone oldu|kayıtlı', actif: 'aktif|onaylı|onaylandı|onaylanmış', attente: 'beklemede|bekliyor|bekleniyor|onay bekl*|onaylanmadı|onaylanmamış|aktif değil|onaylı değil',
    parti: 'abonelikten çık*|aboneliği iptal*|aboneliğini iptal*|abonelik iptal*|abone değil|abone olmadı|kayıtlı değil|listeden çık*|bültenden çık*|izin yok|izni yok|onay yok|onayı yok|kabul etm*|istemiyor*|kara liste*', rejet: 'teslim edilemedi', refuse: 'reddet*|reddedil*|geri çek*|engellen*|engelli', oui: 'evet|doğru|var', non: 'hayır|yanlış|yok|asla',
  },
  ru: {
    email: 'электронная почта|адрес электронной почты|эл почта|эл адрес|электронный адрес|почта|имейл|емейл|емайл|адрес email|email адрес', famille: 'фамилия', nom: 'имя|полное имя|имя и фамилия|имя фамилия|имя контакта', nomInverse: 'фио|ф и о|фамилия и имя|фамилия имя|фамилия имя отчество', tags: 'тег|теги|тэг|тэги|метка|метки',
    tel: 'телефон|номер телефона|мобильный|мобильный телефон|мобильный номер|номер мобильного|номер мобильного телефона|сотовый|сотовый телефон|тел|контактный телефон', statut: 'статус|состояние', abo: 'подписка|подписки|подписку|подписчик|подписчика', lettre: 'рассылка|рассылки|рассылку|рассылок|новости|новостей', courrier: 'письма|писем|электронной почты|электронной почте',
    pub: 'маркетинг|маркетинга|маркетинговый|маркетинговые|маркетинговых|реклама|рекламы|рекламная|рекламную|рекламные|рекламных', accord: 'согласие|согласия|согласен|согласна|разрешение|разрешения', inscrit: 'подписан|подписана|подписаны|подписано|подписчик|подписался|подписалась',
    actif: 'активен|активна|активный|активная|активно|подтвержден|подтверждена|подтвержденный|подтверждено', negation: 'не|никогда не|нет|без', attente: 'ожида*|в ожидании|неподтвержд*|не подтвержд*', parti: 'отпис*|отказался от рассыл*|отказалась от рассыл*|отказ от рассыл*|отказ от подпис*|черный список|в черном списке',
    rejet: 'недоставлен*|не доставлен*|спам', refuse: 'отказ*|отклон*|отозван*|заблокирован*', oui: 'да|истина', non: 'нет|ложь|никогда',
  },
  uk: {
    email: 'електронна пошта|адреса електронної пошти|електронна адреса|ел пошта|ел адреса|пошта|імейл|емейл|email адреса|адреса email', famille: 'прізвище', nom: 'ім’я|повне ім’я|ім’я та прізвище|ім’я і прізвище|ім’я й прізвище|ім’я прізвище',
    nomInverse: 'піб|п і б|прізвище та ім’я|прізвище і ім’я|прізвище й ім’я|прізвище ім’я|прізвище ім’я по батькові|прізвище ім’я та по батькові', tags: 'тег|теги|мітка|мітки', tel: 'телефон|номер телефону|мобільний|мобільний телефон|мобільний номер|номер мобільного|номер мобільного телефону|тел|контактний телефон',
    statut: 'статус|стан', abo: 'підписка|підписки|підписку|підписник|підписника', lettre: 'розсилка|розсилки|розсилку|розсилок|новини|новин', courrier: 'листи|листів|електронної пошти|електронній пошті', pub: 'маркетинг|маркетингу|маркетинговий|маркетингові|маркетингових|реклама|реклами|рекламна|рекламну|рекламні|рекламних',
    accord: 'згода|згоди|згоду|згоден|згодна|дозвіл', inscrit: 'підписаний|підписана|підписані|підписано|підписник|підписниця|підписався|підписалася|підписалась', actif: 'активний|активна|активно|підтверджений|підтверджена|підтверджено', negation: 'не|ніколи не|немає|без', attente: 'очіку*|в очікуванні|непідтвердж*|не підтвердж*',
    parti: 'відпис*|відмовився від розсил*|відмовилася від розсил*|відмовилась від розсил*|відмова від розсил*|чорний список|у чорному списку', rejet: 'недоставлен*|не доставлен*|спам', refuse: 'відмов*|відхил*|відклика*|заблокован*', oui: 'так|істина|правда', non: 'ні|хибність|неправда|ніколи',
  },
  ar: {
    email: 'البريد الإلكتروني|بريد إلكتروني|عنوان البريد الإلكتروني|عنوان بريد إلكتروني|البريد|الإيميل|إيميل', prenom: 'الاسم الأول', famille: 'اسم العائلة|الاسم الأخير|العائلة', nom: 'الاسم|اسم|الاسم الكامل|الاسم كاملا|الاسم بالكامل|الاسم الثلاثي', tags: 'الوسوم|وسوم|الوسم|وسم|العلامات',
    tel: 'الهاتف|رقم الهاتف|هاتف|رقم هاتف|الجوال|رقم الجوال|جوال|الموبايل|رقم الموبايل|موبايل|الهاتف المحمول|رقم الهاتف المحمول|المحمول|رقم المحمول|الهاتف الجوال|التليفون|رقم التليفون', telAutre: 'واتساب|رقم الواتساب|رقم واتساب',
    statut: 'الحالة|حالة', abo: 'الاشتراك|اشتراك|المشترك', lettre: 'النشرة|النشرة البريدية|النشرة الإخبارية|نشرة', courrier: 'رسائل|الرسائل', pub: 'التسويق|التسويقية|التسويقي|الإعلانات', accord: 'الموافقة|موافقة|موافق|أوافق', inscrit: 'مشترك|مشتركة|مسجل|مسجلة', actif: 'نشط|نشطة|مؤكد|مؤكدة|فعال|فعالة|مفعل|مفعلة',
    negation: 'غير|ليس|لم يعد|لا', attente: 'قيد الانتظار|في الانتظار|بانتظار|لم يتم التأكيد|قيد التأكيد', parti: 'إلغاء الاشتراك|إلغاء اشتراك|ألغى الاشتراك|ألغى اشتراكه|ألغت الاشتراك|ألغت اشتراكها|ملغى الاشتراك|ملغي الاشتراك|لم يشترك|القائمة السوداء', rejet: 'مرتد|مرتدة', refuse: 'مرفوض|مرفوضة|رفض|رفضت|محظور|محظورة',
    oui: 'نعم|صحيح', non: 'لا|خطأ|أبدا',
  },
  hi: {
    email: 'ईमेल|ई मेल|ईमेल पता|ई मेल पता|ईमेल आईडी', prenom: 'पहला नाम|प्रथम नाम', famille: 'उपनाम|अंतिम नाम|कुलनाम|सरनेम', nom: 'नाम|पूरा नाम', tags: 'टैग|टैग्स', tel: 'फ़ोन|फ़ोन नंबर|फ़ोन नम्बर|मोबाइल|मोबाइल नंबर|मोबाइल नम्बर|दूरभाष|संपर्क नंबर',
    statut: 'स्थिति|स्टेटस', abo: 'सदस्यता|सब्सक्रिप्शन|सब्सक्राइबर', lettre: 'न्यूज़लेटर|समाचार पत्र', pub: 'मार्केटिंग|विपणन', accord: 'सहमति|सहमत|अनुमति', inscrit: 'सब्सक्राइब|सब्सक्राइब्ड|सब्सक्राइबर|सदस्य', actif: 'सक्रिय|पुष्टि|पुष्ट', attente: 'लंबित|अपुष्ट|पुष्टि नहीं|प्रतीक्षा*|सक्रिय नहीं',
    parti: 'अनसब्सक्राइब*|सदस्यता समाप्त|सदस्यता रद्द|सब्सक्राइब नहीं|सब्सक्राइब्ड नहीं|सदस्य नहीं|सहमति नहीं|सहमत नहीं|अनुमति नहीं|ब्लैकलिस्ट*', rejet: 'बाउंस*|स्पैम', refuse: 'अस्वीकार*|अस्वीकृत|अवरुद्ध|ब्लॉक*', oui: 'हाँ|हां|सही|सत्य', non: 'नहीं|गलत|असत्य',
  },
  id: {
    email: 'surel|alamat email|alamat surel', prenom: 'nama depan|nama pertama', famille: 'nama belakang|nama keluarga|nama akhir', nom: 'nama|nama lengkap', tags: 'label', telAutre: 'nomor whatsapp|no whatsapp|nomor wa|no wa',
    tel: 'telepon|nomor telepon|no telepon|telp|no telp|telpon|nomor telpon|ponsel|nomor ponsel|no ponsel|handphone|nomor handphone|no handphone|nomor hp|no hp', abo: 'langganan|berlangganan|pelanggan', lettre: 'buletin|nawala', pub: 'pemasaran|promosi', accord: 'persetujuan|izin|setuju',
    inscrit: 'berlangganan|terdaftar', actif: 'aktif|terkonfirmasi|dikonfirmasi', negation: 'tidak|belum|bukan|tanpa', attente: 'menunggu*|tertunda', parti: 'berhenti berlangganan|berhenti langganan|batal berlangganan|batal langganan|langganan dibatalkan|membatalkan langganan|daftar hitam', rejet: 'terpental', refuse: 'ditolak|menolak|dicabut|diblokir',
    oui: 'ya|iya|benar', non: 'tidak|salah|bukan',
  },
  ja: {
    email: 'メール|メールアドレス|eメール|eメールアドレス|電子メール|電子メールアドレス|メアド', prenom: '名', famille: '姓|苗字', nomInverse: '氏名|お名前|名前|フルネーム', tags: 'タグ', tel: '電話|電話番号|お電話番号|携帯|携帯電話|携帯番号|携帯電話番号|連絡先電話番号',
    statut: 'ステータス|状態|状況', abo: '購読|配信|登録|受信|会員', lettre: 'メルマガ|メールマガジン|ニュースレター', pub: 'マーケティング|広告', accord: '同意|許諾|承諾|オプトイン', inscrit: '購読|購読中|購読済|購読済み|登録|登録済|登録済み|登録中|配信中|受信可|受信許可|配信許可|希望する|希望します', actif: '有効|アクティブ|確認済|確認済み',
    negation: '未|非|不', attente: '確認待ち|承認待ち|仮登録|保留',
    parti: '配信停止|配信解除|配信拒否|配信不要|購読解除|購読停止|購読中止|購読していない|登録解除|登録なし|停止中|解除済|退会|受信拒否|希望しない|希望しません|同意しない|同意しません|同意していない|同意なし|ブラックリスト|オプトアウト', rejet: '配信不可|不達|バウンス|迷惑メール', refuse: '拒否|撤回|却下|ブロック', oui: 'はい|真|有|有り|あり', non: 'いいえ|偽|無|無し|なし',
  },
  ko: {
    email: '이메일|이메일 주소|메일|메일 주소|전자우편|전자메일', famille: '성|성씨', nomInverse: '이름|성명|성함', tags: '태그', tel: '전화|전화번호|휴대폰|휴대폰 번호|휴대전화|휴대전화 번호|핸드폰|핸드폰 번호|연락처', statut: '상태', abo: '구독|구독자|수신|가입', lettre: '뉴스레터|메일링|소식지', pub: '마케팅|광고성|광고|홍보|정보', accord: '동의',
    inscrit: '구독|구독 중|구독됨|구독함|수신|수신 동의|가입|가입됨', actif: '활성|활성화|활성화됨|확인됨|확인 완료', negation: '미|비', attente: '대기|미확인|미인증|보류', parti: '구독 취소|구독 해지|구독 해제|구독 안|구독하지 않|수신 거부|수신 안|수신하지 않|수신 미동의|동의 안|동의하지 않|탈퇴|자동 삭제|블랙리스트', rejet: '반송|스팸', refuse: '거부|거절|철회|차단',
    oui: '예|네|참|있음', non: '아니요|아니오|아니|거짓|없음',
  },
  vi: {
    email: 'địa chỉ email|thư điện tử|địa chỉ thư điện tử|hộp thư', famille: 'họ|họ đệm|họ và đệm|họ tên đệm|họ và tên đệm|đệm|tên đệm|chữ đệm', nomFin: 'tên|họ tên|họ và tên|tên đầy đủ|họ và tên đầy đủ', tags: 'thẻ|nhãn', tel: 'điện thoại|số điện thoại|điện thoại di động|số điện thoại di động|di động|số di động|sđt|số đt',
    statut: 'trạng thái|tình trạng', abo: 'đăng ký|theo dõi|nhận tin|người đăng ký', lettre: 'bản tin', courrier: 'thư điện tử|nhận thư', pub: 'tiếp thị|quảng cáo', accord: 'đồng ý|sự đồng ý|cho phép', inscrit: 'đã đăng ký|đăng ký|đang đăng ký|đang theo dõi', actif: 'hoạt động|đang hoạt động|đã xác nhận|đã kích hoạt|xác nhận',
    negation: 'không|chưa|ngừng', attente: 'chờ xác nhận|đang chờ|chờ kích hoạt', parti: 'hủy đăng ký|bỏ đăng ký|ngừng nhận|không nhận|từ chối nhận|hủy theo dõi|danh sách đen', rejet: 'bị trả lại|thư rác', refuse: 'từ chối|rút lại|phản đối|bị chặn', oui: 'có|đúng', non: 'không|sai|chưa',
  },
  zh: {
    email: '邮箱|邮箱地址|电子邮箱|电子邮件|电子邮件地址|邮件|邮件地址|电邮|郵箱|電子郵件|電子郵件地址|電子信箱|信箱|電郵|電郵地址', prenom: '名', famille: '姓|姓氏', nomInverse: '姓名|名字|全名|客户姓名|联系人姓名|客戶姓名|聯絡人姓名', tags: '标签|標籤',
    tel: '电话|电话号码|手机|手机号|手机号码|移动电话|联系电话|電話|電話號碼|手機|手機號碼|行動電話|聯絡電話|聯繫電話', statut: '状态|狀態', abo: '订阅|订阅者|訂閱|訂閱者', lettre: '通讯|通訊|电子报|電子報|简报|簡報', pub: '营销|營銷|行銷|广告|廣告|推广|推廣', accord: '同意|授权|授權|许可|許可',
    inscrit: '订阅|已订阅|订阅中|訂閱|已訂閱|訂閱中', actif: '活跃|活躍|已激活|有效|已确认|已確認|正常', negation: '未|不|非|没有|沒有|尚未|不再', attente: '待确认|待確認|待验证|待驗證|待定|等待', parti: '退订|取消订阅|退訂|取消訂閱|拒收|不接收|黑名单|黑名單', rejet: '退信|弹回|彈回|垃圾邮件|垃圾郵件|投诉|投訴', refuse: '拒绝|拒絕|撤回|撤销|撤銷|反对|反對|屏蔽|封锁|封鎖',
    oui: '是|真|有', non: '否|假|无|無',
  },
};
