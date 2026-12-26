// Les outils des contacts : fichiers CSV, import, effacement, champs personnalisés. Base en mémoire.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { appliquerSchema, q, one } from '../src/lib/db';
import { lireCsv, lireOctets, cellule } from '../src/lib/studio/contacts-outils/csv';
import { importerContacts, resumerImport } from '../src/lib/studio/contacts-outils/import';
import { lireNombre, lireValeur } from '../src/lib/studio/contacts-outils/champs';
import { accordDe, cle, colonneDe, lireAccord, ouiNon } from '../src/lib/studio/contacts-outils/colonnes';
import { MOTS, type Sorte } from '../src/lib/studio/contacts-outils/mots';
import { chercherContacts, contactParEmail, effacerContact, enregistrerContact, changerStatutSms, ajouterTag } from '../src/lib/studio/contacts';
import { numeroCherche } from '../src/lib/studio/recherche';

test('un CSV se lit avec ses guillemets, ses retours à la ligne et son séparateur', () => {
  assert.deepEqual(lireCsv('﻿Email;Nom\r\na@example.com;"Dupont; ""Jo"""\r\n\r\nb@example.com;"deux\nlignes"'), [['Email', 'Nom'], ['a@example.com', 'Dupont; "Jo"'], ['b@example.com', 'deux\nlignes']]);
});
test('une cellule qui serait lue comme une formule est neutralisée, pas un téléphone', () => {
  assert.equal(cellule('=HYPERLINK("http://x")'), '"\'=HYPERLINK(""http://x"")"');
  assert.equal(cellule('@SUM(A1)'), "'@SUM(A1)");
  assert.equal(cellule('+33612345678'), '+33612345678');
  assert.equal(cellule(-12), '-12');
});
test('un import complète, n\'écrase pas par du vide, garde les désinscrits', async () => {
  await enregistrerContact({ email: 'lea@example.com', first_name: 'Léa', last_name: 'Martin' });
  await q(`insert into contact_fields (key, label, type) values ('ville', 'City', 'text') on conflict do nothing`);
  const r = await importerContacts('Email,First name,City,Subscribed,Tags\nLEA@example.com,,Lyon,yes,"Lead, VIP"\nparti@example.com,Tom,,no,\nfaux,x,y,yes,', { tag: 'Import mars' });
  assert.deepEqual([r.lus, r.crees, r.completes, r.ignores], [3, 1, 1, 1]);
  const lea = (await contactParEmail('lea@example.com'))!;
  assert.equal(lea.first_name, 'Léa');
  assert.equal(lea.fields.ville, 'Lyon');
  assert.equal((await contactParEmail('parti@example.com'))!.email_status, 'unsubscribed');
  // Un second fichier ne réinscrit personne.
  await importerContacts('Email,Subscribed\nparti@example.com,yes', {});
  // Un tableur retire le « + » d'un numéro ; d'autres fichiers n'ont jamais eu d'indicatif.
  await importerContacts('Email,Phone\ntel1@example.com,33612345671\ntel2@example.com,06 12 34 56 72\ntel3@example.com,+14155550173', { indicatif: '+33' });
  assert.deepEqual(await Promise.all([1, 2, 3].map(async (n) => (await contactParEmail(`tel${n}@example.com`))!.phone)), ['+33612345671', '+33612345672', '+14155550173']);
  assert.equal((await contactParEmail('parti@example.com'))!.email_status, 'unsubscribed');
  const tags = (await q<{ name: string }>(`select t.name from contact_tags c join tags t on t.id = c.tag_id where c.contact_id = $1 order by 1`, [lea.id])).map((t) => t.name);
  assert.deepEqual(tags, ['Import mars', 'Lead', 'VIP']);
});
test('un import ne réinscrit personne, quels que soient les mots de l\'outil quitté', async () => {
  const etats = async (fichier: string) => {
    await importerContacts(fichier, {});
    return Promise.all(fichier.split('\n').slice(1).map(async (l) => (await contactParEmail(l.split(',')[0]))!.email_status));
  };
  assert.deepEqual(await etats('Email,Subscription Status\np1@example.com,Subscribed\np2@example.com,Not subscribed\np3@example.com,Unconfirmed\np4@example.com,UNSUBSCRIBED'),
    ['active', 'unsubscribed', 'unconfirmed', 'unsubscribed']);
  assert.deepEqual(await etats('Email,Email Marketing Status\nm1@example.com,opted_out\nm2@example.com,NEVER_SUBSCRIBED\nm3@example.com,opted in\nm4@example.com,'),
    ['unsubscribed', 'unsubscribed', 'active', 'active']);
  assert.deepEqual(await etats('Email,Unsubscribed\nu1@example.com,true\nu2@example.com,false\nu3@example.com,2026-03-04\nu4@example.com,'),
    ['unsubscribed', 'active', 'unsubscribed', 'active']);
  assert.deepEqual(await etats('Email,Unsubscribed from marketing emails,Accepts marketing\nc1@example.com,true,\nc2@example.com,false,yes\nc3@example.com,,no'),
    ['unsubscribed', 'active', 'unsubscribed']);
  // Une date, un motif : une colonne de désinscription remplie veut dire que la personne est partie. Un lien, non.
  assert.deepEqual(await etats('Email Address,OPTIN_TIME,OPTIN_IP,UNSUB_TIME,UNSUB_REASON\nk1@example.com,2023-01-02 10:00:00,192.0.2.7,2024-05-06 11:00:00,\nk2@example.com,2023-01-02 10:00:00,192.0.2.8,,\nk3@example.com,,,,Too many emails'),
    ['unsubscribed', 'active', 'unsubscribed']);
  assert.deepEqual(await etats('Email,Unsubscribe link\nl1@example.com,https://example.com/u/1'), ['active']);
  // Un statut inconnu n'est pas un oui ; un « Status » qui ne parle pas d'e-mails ne compte pas.
  assert.deepEqual(await etats('Email,Statut\nd1@example.com,Désabonné\nd2@example.com,Abonné\nd3@example.com,Archivé\nd4@example.com,Non abonné'),
    ['unsubscribed', 'active', 'unconfirmed', 'unsubscribed']);
  assert.deepEqual(await etats('Email,Status\na1@example.com,Active\na2@example.com,Cancelled\na3@example.com,Non-Subscribed\na4@example.com,'),
    ['active', 'unconfirmed', 'unsubscribed', 'active']);
  assert.deepEqual(await etats('Email,Status\nv1@example.com,Lead\nv2@example.com,Customer'), ['active', 'active']);
  assert.deepEqual(await etats('Email,Email status\nw1@example.com,2\nw2@example.com,yes\nw3@example.com,no'), ['unconfirmed', 'active', 'unsubscribed']);
  assert.equal((await importerContacts('Email,Email status\nz1@example.com,Archived\nz2@example.com,Subscribed\nw1@example.com,Archived', {})).attente, 1);
  // Ce qui est dit des SMS ne dit rien des e-mails.
  assert.deepEqual(await etats('Email,Accepts Email Marketing,Accepts SMS Marketing\ns1@example.com,yes,no\ns2@example.com,no,yes'), ['active', 'unsubscribed']);
  assert.deepEqual(await etats('Email,SMS opt-out,Email and SMS opt-out\ns3@example.com,yes,\ns4@example.com,,yes'), ['active', 'unsubscribed']);
  // Quelqu'un qui reçoit déjà nos e-mails ne repasse pas en attente.
  assert.deepEqual(await etats('Email,Status\np1@example.com,Pending'), ['active']);
});
// Une langue par ligne : les colonnes, puis ce qu'elle écrit pour un inscrit, un désinscrit, quelqu'un qui n'a pas dit oui, une adresse pas confirmée.
const FICHIERS: Record<string, [string, string, string, string, string]> = {
  en: ['Email;First name;Last name;Email status', 'Subscribed', 'Unsubscribed', 'Not subscribed', 'Not confirmed'],
  fr: ['Adresse e-mail;Prénom;Nom;Statut d’abonnement', 'Abonnée', 'Désabonnée', 'Pas abonnée', 'Pas encore confirmée'],
  es: ['Correo electrónico;Nombre;Apellidos;Estado', 'Suscrito', 'Baja', 'No está suscrito', 'Sin confirmar'],
  pt: ['Endereço de e-mail;Nome;Sobrenome;Status da inscrição', 'Inscrita', 'Descadastrada', 'Não inscrita', 'Não confirmada'],
  it: ['Indirizzo e-mail;Nome;Cognome;Stato', 'Iscritta', 'Disiscritta', 'Non iscritta', 'In attesa di conferma'],
  de: ['E-Mail-Adresse;Vorname;Name;Newsletter-Status', 'Angemeldet', 'Abgemeldet', 'Nicht angemeldet', 'Noch nicht bestätigt'],
  nl: ['E-mailadres;Voornaam;Achternaam;Status', 'Ingeschreven', 'Uitgeschreven', 'Niet ingeschreven', 'Onbevestigd'],
  pl: ['Adres e-mail;Imię;Nazwisko;Status subskrypcji', 'Zapisana', 'Wypisana', 'Nie zapisana', 'Niepotwierdzona'],
  cs: ['E-mail;Křestní jméno;Příjmení;Stav odběru', 'Přihlášena', 'Odhlášena', 'Nepřihlášena', 'Nepotvrzena'],
  ro: ['Adresă de e-mail;Prenume;Nume;Stare', 'Abonat', 'Dezabonat', 'Nu este abonat', 'În așteptare'],
  tr: ['E-posta;Ad;Soyad;Abonelik durumu', 'Abone', 'Abonelikten çıktı', 'Abone değil', 'Onaylanmadı'],
  ru: ['Эл. почта;Имя;Фамилия;Статус подписки', 'Подписана', 'Отписалась', 'Не подписана', 'Не подтверждена'],
  uk: ['Електронна пошта;Ім’я;Прізвище;Статус', 'Підписана', 'Відписалася', 'Не підписана', 'Не підтверджена'],
  ar: ['البريد الإلكتروني;الاسم الأول;اسم العائلة;حالة الاشتراك', 'مشترك', 'ألغى الاشتراك', 'غير مشترك', 'غير مؤكد'],
  hi: ['ईमेल;पहला नाम;उपनाम;स्थिति', 'सब्सक्राइब किया', 'अनसब्सक्राइब किया', 'सब्सक्राइब नहीं किया', 'पुष्टि नहीं हुई'],
  id: ['Alamat email;Nama depan;Nama belakang;Status langganan', 'Berlangganan', 'Berhenti berlangganan', 'Tidak berlangganan', 'Belum dikonfirmasi'],
  ja: ['メールアドレス;名;姓;配信状況', '配信中', '配信停止', '未登録', '未確認'],
  ko: ['이메일 주소;이름;성;수신 상태', '수신 동의', '수신거부', '미동의', '미확인'],
  vi: ['Địa chỉ email;Tên;Họ;Trạng thái', 'Đã đăng ký', 'Đã hủy đăng ký', 'Chưa đăng ký', 'Chưa xác nhận'],
  zh: ['邮箱;名;姓;订阅状态', '已订阅', '已退订', '未订阅', '待确认'],
};
test('un fichier de contacts se lit dans les vingt langues, et un désinscrit le reste dans chacune', async () => {
  assert.deepEqual(Object.keys(FICHIERS).sort(), Object.keys(MOTS).sort());
  for (const [langue, [colonnes, ...etats]] of Object.entries(FICHIERS)) {
    const r = await importerContacts([colonnes, ...etats.map((e, i) => `${langue}${i}@example.org;Ana Clara;Silva;${e}`)].join('\n'), {});
    const lus = await Promise.all(etats.map((_, i) => contactParEmail(`${langue}${i}@example.org`)));
    assert.equal(r.desinscrits, lus.filter((c) => c!.email_status === 'unsubscribed').length, 'les désinscrits du fichier sont comptés');
    assert.deepEqual([r.crees, r.attente, r.laissees, lus.map((c) => c!.email_status), lus[0]!.first_name, lus[0]!.last_name],
      [4, 1, [], ['active', 'unsubscribed', 'unsubscribed', 'unconfirmed'], 'Ana Clara', 'Silva'], langue);
  }
});
test('aucun mot d\'une langue ne dit le contraire dans une autre', () => {
  const FICHE: Sorte[] = ['email', 'tel', 'telAutre', 'prenom', 'famille', 'particule', 'nom', 'nomInverse', 'nomFin', 'tags'];
  const DIT: [Sorte, string | null][] = [['parti', 'unsubscribed'], ['rejet', 'unsubscribed'], ['refuse', 'unsubscribed'], ['attente', 'unconfirmed'], ['inscrit', null], ['actif', null]];
  for (const [langue, bloc] of Object.entries(MOTS)) {
    const mots = (s: Sorte, sauf = '') => (bloc[s]?.split('|') ?? []).filter((m) => !sauf || !m.startsWith(sauf)).map((m) => m.replace(/^=|\*$/g, ''));
    for (const s of FICHE) for (const m of mots(s)) assert.deepEqual([colonneDe(cle(m)), accordDe(cle(m), ['Oui', 'Non'])], [s, null], `${langue} ${m}`);
    for (const [s, etat] of DIT) for (const m of mots(s)) assert.deepEqual([lireAccord('statut', m), lireAccord('accord', m)], [etat, etat], `${langue} ${m}`);
    for (const n of mots('negation')) for (const [s, etat] of [['inscrit', 'unsubscribed'], ['accord', 'unsubscribed'], ['actif', 'unconfirmed']] as [Sorte, string][])
      for (const m of mots(s, '=')) assert.equal(lireAccord('statut', `${n} ${m}`), etat, `${langue} ${n} ${m}`);
    for (const m of mots('oui')) assert.deepEqual([ouiNon(m), lireAccord('accord', m), lireAccord('refus', m)], [true, null, 'unsubscribed'], `${langue} ${m}`);
    for (const m of mots('non')) assert.deepEqual([ouiNon(m), lireAccord('accord', m), lireAccord('refus', m)], [false, 'unsubscribed', null], `${langue} ${m}`);
    for (const m of mots('parti')) assert.equal(accordDe(cle(m), []), 'refus', `${langue} ${m}`);
  }
});
test('les vraies colonnes des outils : celles qui parlent d\'e-mails comptent, les autres non', () => {
  const type = (t: string, valeurs = ['x']) => accordDe(cle(t), valeurs);
  for (const t of ['HasOptedOutOfEmail', '_BLOCKLISTED', 'unsubscribe_from_marketing_emails', 'Désabonnement de tous les e-mails', 'Darse de baja de todo el correo electrónico', 'Não inscrito em todos os emails', 'Disiscrizione da tutte le email', 'Von allen E-Mails abgemeldet',
    'Afgemeld voor alle e-mails', 'Wypisano się ze wszystkich wiadomości e-mail', 'すべてのEメールを配信解除済み', '구독 해지 사유', 'Дата отписки']) assert.equal(type(t), 'refus', t);
  for (const t of ['_SUBSCRIBED', 'subscribed_to_emails', 'Double Opt-In', 'Newsletter', 'GDPR consent', 'Consentement marketing', 'Acepta recibir publicidad', 'Newsletter-Anmeldung', 'Zgoda na newsletter', 'Согласие на рассылку', 'メルマガ登録', '광고성 정보 수신 동의']) assert.equal(type(t), 'accord', t);
  for (const t of ['Email Marketing Status', 'Estado de marketing', 'Statut marketing', 'Marketingstatus', 'Status marketingowy', 'Маркетинговий статус', 'Pazarlama durumu', 'マーケティングステータス', '마케팅 상태']) assert.equal(type(t), 'statut', t);
  // Le statut d'une affaire, une région, les SMS, l'enrichissement d'une fiche, un nombre d'envois.
  for (const t of ['Lead Status', 'Statut du lead', 'Estado/Región', 'Email verification status', 'Marketing contact status', 'SMS opt-out', 'Consentement SMS', 'WhatsApp opt-in', 'unsubscribe_token', 'Désinscription de l’enrichissement', 'Abmeldung von der Anreicherung', 'Rezygnacja z wzbogacania danych',
    'Nombre de séquences inscrites', 'Última secuencia inscrita', 'No. of subscribed lists', 'Emails', 'Company', '個人情報の取り扱いに同意']) assert.equal(type(t), null, t);
  assert.deepEqual([type('Estado', ['São Paulo', 'Baja California']), type('Estado', ['Alta', 'Baja']), type('Abonnement', ['Premium', 'Non']), type('Marketing', ['Oui', 'Non']), type('Marketing', ['Facebook'])], [null, 'statut', null, 'accord', null]);
  // Une date vide de base de données, un lien, un « non » ne désinscrivent personne ; un refus écrit en toutes lettres, si.
  for (const v of ['', '0', '-', 'FAUX', 'いいえ', '0000-00-00 00:00:00', '1970-01-01', 'https://example.com/u/1']) assert.equal(lireAccord('refus', v), null, v);
  for (const v of ['No longer subscribed', 'No consent', 'Refusé', 'Aucun e-mail', 'Kein Newsletter', 'Brak zgody', 'Нет согласия', '동의하지 않음', '不同意']) assert.equal(lireAccord('accord', v), 'unsubscribed', v);
  assert.deepEqual([lireAccord('accord', 'Non merci'), lireAccord('accord', '2023-01-02'), lireAccord('accord', 'Website form')], ['unconfirmed', null, null]);
});
test('les noms suivent l\'ordre de leur colonne', async () => {
  const noms = async (colonnes: string, ...lignes: string[]) => {
    await importerContacts([`Email;${colonnes}`, ...lignes.map((l, i) => `noms${i}@example.org;${l}`)].join('\n'), {});
    const lus = await Promise.all(lignes.map((_, i) => contactParEmail(`noms${i}@example.org`)));
    await q(`delete from contacts where email like 'noms%@example.org'`);
    return lus.map((c) => `${c!.first_name ?? ''}|${c!.last_name ?? ''}`);
  };
  assert.deepEqual(await noms('Name', 'Marie Dupont', '"Dupont, Marie"', 'Marie', '"John Smith, Jr."'), ['Marie|Dupont', 'Marie|Dupont', 'Marie|', 'John|Smith, Jr.']);
  assert.deepEqual(await noms('Nombre;Apellido 1;Apellido 2', 'Ana María;García;López', 'Ana María;;'), ['Ana María|García López', 'Ana María|']);
  assert.deepEqual(await noms('Vorname;Name', 'Anna;Müller', 'Anna;Anna Müller', ';Müller'), ['Anna|Müller', 'Anna|Müller', '|Müller']);
  assert.deepEqual(await noms('Name;Surname', 'Anna;Smith', 'Anna Smith;Smith', '"Smith, Anna";Smith'), ['Anna|Smith', 'Anna|Smith', 'Anna|Smith']);
  assert.deepEqual(await noms('Achternaam;Tussenvoegsel;Voornaam', 'Berg;van den;Jan'), ['Jan|van den Berg']);
  assert.deepEqual([await noms('ФИО', 'Иванов Иван Иванович'), await noms('氏名', '山田 太郎', '山田太郎'), await noms('Họ và tên', 'Nguyễn Văn An')], [['Иван Иванович|Иванов'], ['太郎|山田', '山田太郎|'], ['An|Nguyễn Văn']]);
});
test('les champs personnalisés : dates, nombres et choix comme chaque pays les écrit ; ce qui n\'est pas lu est dit', async () => {
  await q(`insert into contact_fields (key, label, type, options) values ('naissance', 'Birthday', 'date', '[]'), ('budget', 'Budget (€)', 'number', '[]'), ('offre', 'Plan', 'select', '["Débutant","Pro"]'), ('cliente', 'Customer', 'checkbox', '[]') on conflict do nothing`);
  const lire = async (colonnes: string, ...lignes: string[]) => {
    const r = await importerContacts([`Email\t${colonnes}`, ...lignes.map((l, i) => `champs${i}@example.org\t${l}`)].join('\n'), {});
    const lus = await Promise.all(lignes.map((_, i) => contactParEmail(`champs${i}@example.org`)));
    await q(`delete from contacts where email like 'champs%@example.org'`);
    return { valeurs: lus.map((c) => c!.fields), r };
  };
  const a = await lire('Birthday\tbudget\tPLAN\tCustomer\tNotes', '04/03/1990\t1 234,56 €\tdebutant\tJa\tx', '31/12/1990 00:00\t1.234\tPRO\tFAUX\t', '\t12.000\tGold\tmaybe\t');
  assert.deepEqual(a.valeurs, [{ naissance: '1990-03-04', budget: 1234.56, offre: 'Débutant', cliente: true }, { naissance: '1990-12-31', budget: 1234, offre: 'Pro', cliente: false }, { budget: 12000 }]);
  assert.deepEqual([a.r.illisibles.map((c) => c.label).sort(), a.r.laissees], [['Customer', 'Plan'], ['Notes']]);
  assert.match(resumerImport({ ...a.r, desinscrits: 2, attente: 0 }), /skipped \(no valid email or phone\)\. 2 are marked as unsubscribed, as in your file\. Some/);
  assert.match(resumerImport(a.r), /3 rows read: 3 added.* Some values of “(Plan|Customer)” and “(Plan|Customer)” couldn’t be read.*Not imported: “Notes”\./);
  // Rien ne dit l'ordre du jour et du mois, ni le sens de la virgule : on ne devine pas, on le signale.
  const b = await lire('Birthday\tBudget', '04/03/1990\t1,234', '05/06/1991\t2,500');
  assert.deepEqual([b.valeurs, b.r.illisibles.map((c) => c.label).sort()], [[{}, {}], ['Birthday', 'Budget (€)']]);
  assert.deepEqual((await lire('Birthday\tBudget', '04/13/1990\t1,234', '05/06/1991\t2.5')).valeurs, [{ naissance: '1990-04-13', budget: 1234 }, { naissance: '1991-05-06', budget: 2.5 }]);
  assert.deepEqual((await lire('Birthday', '1990年12月31日', '1990. 2. 3.', '٣١/١٢/١٩٩٠', '1990-12-31T10:00:00Z', '1990-02-30', '31.12.90')).valeurs.map((v) => v.naissance), ['1990-12-31', '1990-02-03', '1990-12-31', '1990-12-31', undefined, undefined]);
  for (const [ecrit, veut] of [['12,5', 12.5], ['1 234 567', 1234567], ['1.234,5', 1234.5], ['1,234.5', 1234.5], ["1'234.5", 1234.5], ['12,34,567.8', 1234567.8], ['1.234.567', 1234567], ['0,125', 0.125], ['-3,75', -3.75], ['١٢٫٥', 12.5], ['१२', 12], ['45 %', 45],
    ['1,234', undefined], ['1.234', undefined], ['1.2.3', undefined], ['12.345,678.9', undefined], ['1e3', undefined], ['.', undefined], ['douze', undefined]] as const) assert.equal(lireNombre(ecrit), veut, ecrit);
});
test('un fichier garde ses accents : UTF-8 ou UTF-16, sinon il est refusé avant d\'être abîmé', () => {
  const lettres = 'Prénom;Nom\nZoé;Lefèvre';
  const utf16 = new Uint8Array(new Uint16Array([0xfeff, ...[...lettres].map((c) => c.charCodeAt(0))]).buffer);
  assert.equal(lireOctets(new TextEncoder().encode(`\ufeff${lettres}`).buffer), lettres);
  assert.equal(lireOctets(utf16.buffer), lettres);
  assert.equal(lireOctets(Uint8Array.from([...lettres], (c) => c.charCodeAt(0)).buffer), null); // le « CSV » simple d'Excel
  assert.equal(lireOctets(new TextEncoder().encode('Email\na@example.com').buffer), 'Email\na@example.com');
  assert.deepEqual(lireCsv('sep=;\r\nEmail;Nom\r\na@example.com;Zoé, Lefèvre'), [['Email', 'Nom'], ['a@example.com', 'Zoé, Lefèvre']]);
});
test('un nouveau numéro repart sans accord SMS', async () => {
  const { contact } = await enregistrerContact({ email: 'num@example.com', phone: '+33612345678' });
  await changerStatutSms(contact.id, 'opted_in', { wording: 'ok' });
  assert.equal((await enregistrerContact({ email: 'num@example.com', phone: '+33612345678' })).contact.sms_status, 'opted_in');
  assert.equal((await enregistrerContact({ email: 'num@example.com', phone: '+33700000000' })).contact.sms_status, 'none');
});
test('effacer : tout part sans achat ; avec un achat, la commande reste, anonyme, et l\'adresse peut revenir', async () => {
  const a = (await enregistrerContact({ email: 'sans@example.com' })).contact;
  await effacerContact(a.id);
  assert.equal(await one(`select 1 from contacts where id = $1`, [a.id]), null);
  const b = (await enregistrerContact({ email: 'client@example.com', first_name: 'Bob', phone: '+33611111111' })).contact;
  await ajouterTag(b.id, { name: 'Customer' });
  await q(`insert into sales (contact_id, provider, currency, status) values ($1, 'test', 'USD', 'paid')`, [b.id]);
  await effacerContact(b.id);
  const reste = await one<{ email: string; phone: string | null; first_name: string | null }>(`select email, phone, first_name from contacts where id = $1`, [b.id]);
  assert.match(reste!.email, /@deleted\.invalid$/);
  assert.deepEqual([reste!.phone, reste!.first_name], [null, null]);
  assert.equal((await one<{ n: number }>(`select count(*)::int as n from events where contact_id = $1`, [b.id]))!.n, 0);
  // Effacé par une version d'avant : le schéma rejoué retire le nom et l'adresse restés sur sa commande.
  const v = await one<{ id: string }>(`update sales set shipping = '{"name":"Bob","city":"Lyon","country":"FR"}' where contact_id = $1 returning id`, [b.id]);
  await q(`insert into checkouts (token_hash, contact_id, sale_id, provider, buyer) values ('bob', $1, $2, 'test', '{"first_name":"Bob"}')`, [b.id, v!.id]);
  await appliquerSchema();
  assert.deepEqual(await one(`select s.shipping, c.buyer from sales s join checkouts c on c.sale_id = s.id where s.id = $1`, [v!.id]), { shipping: { country: 'FR' }, buyer: null });
  assert.equal((await enregistrerContact({ email: 'client@example.com' })).cree, true);
});
test('une valeur de champ doit convenir à son type', () => {
  const c = (type: 'number' | 'date' | 'select', options: string[] = []) => ({ key: 'x', label: 'X', type, options, position: 0 });
  assert.equal(lireValeur(c('number'), '12,5'), 12.5);
  assert.equal(lireValeur(c('number'), 'abc'), undefined);
  assert.equal(lireValeur(c('date'), '2026-02-30x'), undefined);
  assert.equal(lireValeur(c('select', ['A']), 'B'), undefined);
  assert.equal(lireValeur(c('select', ['A']), ''), null);
});

test('on retrouve quelqu\'un par son numéro comme on le compose, et par son nom dans les deux ordres', async () => {
  await enregistrerContact({ email: 'compose@example.com', phone: '+33655443322', first_name: 'Marie', last_name: 'Exemple' });
  await enregistrerContact({ email: 'taro@example.com', phone: '+819055443311', first_name: '太郎', last_name: '山田' });
  const qui = async (texte: string) => (await chercherContacts({ texte })).lignes.map((c) => c.email);
  for (const t of ['06 55 44 33 22', '0655443322', '+33 6 55 44 33 22', '0033655443322', '06.55.44.33.22', '٠٦٥٥٤٤٣٣٢٢', '06 55 44 3', 'marie exemple', 'EXEMPLE Marie']) assert.deepEqual(await qui(t), ['compose@example.com'], t);
  for (const t of ['090-5544-3311', '山田太郎', '山田 太郎', '太郎']) assert.deepEqual(await qui(t), ['taro@example.com'], t);
  assert.deepEqual([numeroCherche('12-3'), numeroCherche('Room 2024'), numeroCherche('2024')], [null, null, '2024']);
});
