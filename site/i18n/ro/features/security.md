---
source: f6f61f04f1
slug: securitate-site
title: Securitate: ce îți protejează site-ul și clienții | OpenFunnel
h1: Șase niveluri de securitate, de la card la server.
description: Cum îți protejează OpenFunnel afacerea: cardurile nu ajung niciodată pe site, conectarea se face fără parolă, cheile sunt criptate, iar baza de date este doar a ta.
alt: Pagina de conectare a unui site OpenFunnel, care cere codul de șase cifre primit pe email
---

Pe site-ul tău stau datele clienților, cursurile tale și cheile contului tău de plăți. Iată ce le protejează, nivel cu nivel, și ce rămâne în seama ta.

> - **Numerele de card nu ajung niciodată pe site-ul tău.** Le preia Stripe, Whop sau SquidLane.
> - **Nu există nicio parolă de furat.** Oamenii se conectează cu un cod primit pe email.
> - **Fiecare vede doar ce este al lui**, iar serverul tău verifică asta de fiecare dată.
> - **Cheile tale sunt criptate**, iar baza de date este doar a ta.

## Nivelul 1: plățile

Cumpărătorii își scriu datele cardului pe pagina Stripe sau SquidLane ori în formularul Whop. Site-ul tău nu vede niciodată numărul. Pentru reînnoiri și pentru ofertele cu un clic, păstrează un cod de referință care funcționează doar cu propriul tău cont.

- **Nimeni nu poate schimba un preț.** La fiecare comandă, serverul tău reface calculul: oferta, reducerea și totalul.
- **Nimeni nu poate falsifica o plată.** Mesajele de la Stripe, Whop și SquidLane sunt semnate, iar site-ul tău verifică direct la ei înainte să deschidă un curs.
- **Nimeni nu plătește de două ori din greșeală.** Un dublu clic sau același mesaj trimis de două ori se numără o singură dată.

## Nivelul 2: conectarea

Nu există nicio parolă care să poată fi ghicită, refolosită sau pierdută. Oamenii își scriu adresa de email și primesc un link și un cod de șase cifre.

- **Codul merge o singură dată și este valabil 15 minute.** Se anulează după cinci încercări greșite, iar fiecare adresă are dreptul la zece încercări pe zi. Linkul din emailul de bun venit merge și el o singură dată, timp de trei zile.
- **Pagina de conectare nu dă pe nimeni de gol.** Orice adresă primește același răspuns, cunoscută sau nu.
- **Sesiunile se închid singure**, după 30 de zile pentru un membru și după 7 zile pentru un administrator. Un singur buton te deconectează de pe toate dispozitivele.
- **Un site nou te așteaptă pe tine.** Nimeni nu poate pune mâna pe el fără codul de configurare pe care îl primești la lansare.

## Nivelul 3: cine ce vede

La fiecare pagină și la fiecare acțiune, serverul tău verifică cine o cere.

- **Cursurile.** O lecție blocată trimite doar titlul. În pagină nu stă ascuns niciun videoclip și niciun text pe care cineva să-l scoată de acolo.
- **Administrarea.** Paginile ei se deschid doar pentru administratori. Unui membru îi răspund "pagina nu a fost găsită".
- **Membrii.** Nu își văd niciodată unii altora adresa de email. O postare cu un link, un videoclip sau un fișier așteaptă aprobarea ta, iar comentariile nu pot conține linkuri.
- **Aplicațiile de AI.** Dacă activezi MCP, un membru poate lăsa o aplicație să-i citească cursurile, și nimic altceva. Aplicația pierde accesul odată cu el, iar tu o poți opri pentru un membru sau pentru toți.
- **Afiliații.** Își văd vânzările și comisioanele, nu și cine a cumpărat.

## Nivelul 4: cheile tale

Cheile pe care le introduci, de la Stripe, Whop, SquidLane, Twilio sau systeme.io, sunt criptate înainte să fie salvate.

- **Ce le deschide nu se află în baza de date.** Stă în setările serverului tău, așa că cine fură o copie a bazei de date nu îți poate citi cheile.
- **Nu mai sunt afișate niciodată**, nici măcar ție. Pe ecran scrie doar că există o cheie.
- **Ajunge o cheie cu drepturi limitate.** Stripe te lasă să creezi una care are doar drepturile necesare. Lista lor este în [ghidul de configurare](https://github.com/goulagglobal/OpenFunnel#6-connect-your-services).

## Nivelul 5: atacurile asupra paginilor tale

Paginile tale sunt transmise criptat (HTTPS), iar fiecare dintre atacurile obișnuite se lovește de un obstacol.

- **Codul strecurat într-o pagină nu rulează.** Browserul rulează doar scripturile care poartă un semn ales la întâmplare la fiecare vizită.
- **Textul rămâne text.** Ce scriu vizitatorii și membrii nu este tratat niciodată drept cod, iar fișierele trimise de ei nu pot rula nimic.
- **Nimeni nu îți poate afișa site-ul în interiorul altuia** ca să-i păcălească pe oameni să dea clic.
- **Roboții sunt ținuți în frâu.** Există o limită de încercări la conectare, la formularele de înscriere, la comenzi, la codurile de reducere, la comentarii și la mesaje.
- **Pixelii de urmărire nu ajung pe paginile sensibile.** Pixelii Google, Meta și TikTok nu se încarcă pe paginile de conectare, de invitație și de dezabonare, pentru că adresa lor poate fi un link privat. În zona de membri, în schimb, se încarcă.

## Nivelul 6: propria ta găzduire

OpenFunnel nu este un serviciu folosit la comun. Site-ul tău merge în contul tău, cu propria bază de date.

- **Nu împarți locul cu nicio altă afacere.** O spargere în altă parte nu îți afectează clienții.
- **Noi nu avem cum să intrăm.** Nu există niciun cont OpenFunnel, iar site-ul tău nu ne trimite nimic.
- **Oricine poate verifica.** [Codul este public](https://github.com/goulagglobal/OpenFunnel), la fel și testele automate pentru plăți și acces.

## Ce rămâne în seama ta

- **Căsuța ta de email.** Cine îți citește emailurile se poate conecta la site-ul tău. Activează verificarea în doi pași pentru căsuța de email și pentru contul tău de găzduire.
- **Codul tău de configurare.** Cât timp site-ul tău nu poate trimite emailuri, acest cod și adresa ta de email sunt de ajuns ca să te conectezi ca administrator. Nu-l da nimănui.
- **Actualizările.** O corecție ajunge pe site-ul tău când îl actualizezi, de pe [pagina de lansare](/launch#update). Conținutul și membrii rămân la locul lor.
- **Copiile de siguranță.** ExtraOrbital le face în planul plătit, nu și în cel gratuit. Pe un server al tău, le configurezi tu.
- **Echipa ta.** Orice administrator poate modifica tot, așa că adaugă doar oameni în care ai încredere.

## Ce nu face încă

- **Roluri pentru echipa ta**, doar cu o parte din drepturi.
- **Un al doilea pas la conectare**, de exemplu o aplicație de autentificare.
- **Un banner de cookie-uri** pentru pixelii tăi de urmărire.
- **Un audit extern.** Nicio firmă nu a verificat codul, iar programul nu are nicio certificare.

## Întrebări frecvente

### Ce ar găsi un hoț într-o copie a bazei mele de date?

Nume, date de contact, comenzi, mesaje și textul cursurilor tale. Niciun număr de card și nicio parolă, iar cheile tale nu le-ar putea citi.

### Un program open source este mai puțin sigur?

Codul îl poate citi oricine: și cei care caută puncte slabe, și cei care le repară. Contează să ai ultima versiune, așa că actualizează-ți site-ul când apare una nouă. [Lista de noutăți](/#updates) îți spune ce s-a schimbat.

### Mă ajută cu GDPR-ul?

Păstrează dovada fiecărui acord, pune un link de dezabonare în emailurile tale, îți exportă contactele și îți permite să ștergi un contact care cere asta. Contul unui membru încă nu se poate șterge din administrare. Politica de confidențialitate o scrii tu și tot tu ceri acordul, dacă folosești pixeli de urmărire.

### Ce face pagina de lansare cu contul meu ExtraOrbital?

Îți creează site-ul sau îl actualizează, nimic altceva. Accesul pe care îl dai ține cel mult o oră. Noi nu îl păstrăm: rămâne criptat în browserul tău și se șterge imediat ce site-ul tău este online.
