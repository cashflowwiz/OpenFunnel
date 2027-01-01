---
source: f6f61f04f1
slug: website-sicherheit
title: Website-Sicherheit: was dich und deine Käufer schützt | OpenFunnel
h1: Sicherheit auf sechs Ebenen, von der Karte bis zum Server.
description: So schützt OpenFunnel dein Unternehmen: keine Kartennummern auf deiner Website, Login ohne Passwort, verschlüsselte API-Schlüssel und eine Datenbank, die nur dir gehört.
alt: Die Login-Seite einer OpenFunnel-Website mit dem Feld für den sechsstelligen Code aus der E-Mail
---

In deiner Website stecken die Daten deiner Kunden, deine Kurse und die Schlüssel zu deinem Stripe- oder Whop-Konto. Hier liest du, was sie schützt, Ebene für Ebene, und worum du dich selbst kümmerst.

> - **Kartennummern landen nie auf deiner Website.** Stripe, Whop oder SquidLane nimmt sie entgegen.
> - **Es gibt kein Passwort, das jemand stehlen könnte.** Eingeloggt wird mit einem Code, der per E-Mail kommt.
> - **Jeder sieht nur, was für ihn bestimmt ist**, und dein Server prüft das jedes Mal.
> - **Deine API-Schlüssel sind verschlüsselt**, und deine Datenbank gehört nur dir.

## Ebene 1: Zahlungen

Käufer geben ihre Kartendaten auf der Seite von Stripe oder SquidLane oder im Formular von Whop ein. Deine Website bekommt die Nummer nie zu sehen. Für Verlängerungen und One-Click-Angebote speichert sie eine Kennung, die nur mit deinem eigenen Stripe- oder Whop-Konto funktioniert.

- **Niemand kann einen Preis manipulieren.** Bei jeder Bestellung prüft dein Server Angebot und Rabatt und rechnet die Summe noch einmal nach.
- **Niemand kann eine Zahlung vortäuschen.** Meldungen von Stripe, Whop und SquidLane sind signiert, und deine Website fragt dort direkt nach, bevor sie einen Kurs freischaltet.
- **Niemand zahlt aus Versehen doppelt.** Ein Doppelklick zählt nur einmal, und eine Meldung, die zweimal ankommt, auch.

## Ebene 2: Login

Es gibt kein Passwort, das man erraten, mehrfach verwenden oder vergessen kann. Man gibt seine E-Mail-Adresse ein und bekommt einen Link und einen sechsstelligen Code.

- **Der Code gilt nur einmal und 15 Minuten lang.** Nach fünf Fehlversuchen verfällt er, und pro E-Mail-Adresse sind zehn Versuche am Tag möglich. Auch der Link in der Willkommens-E-Mail gilt nur einmal, dafür drei Tage lang.
- **Die Login-Seite verrät nicht, wer ein Konto hat.** Jede E-Mail-Adresse bekommt dieselbe Antwort, ob bekannt oder nicht.
- **Jeder Login läuft von selbst ab**, bei Mitgliedern nach 30 Tagen, bei Administratoren nach 7 Tagen. Mit einem Button loggst du dich auf allen Geräten aus.
- **Eine neue Website wartet auf dich.** Ohne den Einrichtungscode, den du beim Start bekommst, kann niemand sie übernehmen.

## Ebene 3: wer was sehen darf

Auf jeder Seite und bei jeder Aktion prüft dein Server, wer da anfragt.

- **Kurse.** Eine gesperrte Lektion schickt nur ihren Titel. Video und Text sind nicht irgendwo in der Seite versteckt, wo man sie herausholen könnte.
- **Adminbereich.** Seine Seiten öffnen sich nur für Administratoren. Mitglieder bekommen dort "nicht gefunden" zu sehen.
- **Mitglieder.** Die E-Mail-Adressen der anderen sehen sie nie. Ein Beitrag mit einem Link, einem Video oder einer Datei wartet auf deine Freigabe, und in Kommentaren sind Links nicht erlaubt.
- **KI-Apps.** Wenn du MCP einschaltest, kann ein Mitglied eine App seine Kurse lesen lassen, und sonst nichts. Sie verliert den Zugang zusammen mit ihm, und du kannst sie für ein Mitglied oder für alle sperren.
- **Affiliates.** Sie sehen ihre Verkäufe und Provisionen, aber nicht, wer gekauft hat.

## Ebene 4: deine API-Schlüssel

Die API-Schlüssel, die du einfügst, ob von Stripe, Whop, SquidLane, Twilio oder systeme.io, werden verschlüsselt, bevor sie gespeichert werden.

- **Womit man sie entschlüsselt, steht nicht in der Datenbank**, sondern in den Einstellungen deines Servers. Wer eine Kopie der Datenbank stiehlt, kann deine API-Schlüssel also nicht lesen.
- **Sie werden nie wieder angezeigt**, auch dir nicht. Du siehst nur, dass ein Schlüssel hinterlegt ist.
- **Ein eingeschränkter API-Schlüssel reicht.** Bei Stripe kannst du einen anlegen, der nur die nötigen Rechte hat. Welche das sind, steht in der [Anleitung zur Einrichtung](https://github.com/goulagglobal/OpenFunnel#6-connect-your-services).

## Ebene 5: Angriffe auf deine Seiten

Deine Seiten werden verschlüsselt übertragen (HTTPS), und für jeden der üblichen Angriffe gibt es eine Hürde.

- **Eingeschleuster Code läuft nicht.** Der Browser führt nur Skripte aus, die ein Kennzeichen tragen, und das wird bei jedem Besuch neu ausgelost.
- **Text bleibt Text.** Was Besucher und Mitglieder schreiben, wird nie als Code behandelt, und die Dateien, die sie hochladen, können nichts ausführen.
- **Niemand kann deine Website in seine eigene einbetten**, um Leute zu falschen Klicks zu verleiten.
- **Bots werden ausgebremst.** Bei Logins, Anmeldeformularen, Bestellungen, Rabattcodes, Kommentaren und Nachrichten ist die Zahl der Versuche begrenzt.
- **Sensible Seiten bleiben frei von Tracking-Pixeln.** Auf den Seiten für Login, Einladung und Newsletter-Abmeldung, deren Adresse ein privater Link sein kann, laden die Pixel von Google, Meta und TikTok nicht. Im Mitgliederbereich werden sie dagegen geladen.

## Ebene 6: dein eigenes Hosting

OpenFunnel ist kein Dienst, den sich viele teilen. Deine Website läuft in deinem eigenen Konto, mit ihrer eigenen Datenbank.

- **Du teilst sie mit keinem anderen Unternehmen.** Wird anderswo jemand gehackt, betrifft das deine Kunden nicht.
- **Wir kommen nicht hinein.** Ein Konto bei OpenFunnel gibt es nicht, und deine Website schickt uns nichts.
- **Jeder kann das nachprüfen.** Der [Code ist öffentlich](https://github.com/goulagglobal/OpenFunnel), samt den automatischen Tests für Zahlungen und Zugänge.

## Worum du dich selbst kümmerst

- **Dein Postfach.** Wer deine E-Mails lesen kann, kann sich auch auf deiner Website einloggen. Schalte für dein Postfach die Zwei-Faktor-Authentifizierung ein, und für dein Hosting-Konto auch.
- **Dein Einrichtungscode.** Solange deine Website noch keine E-Mails verschicken kann, reichen dieser Code und deine E-Mail-Adresse, um sich als Administrator einzuloggen. Behalte ihn für dich.
- **Updates.** Eine Korrektur kommt erst auf deine Website, wenn du sie [aktualisierst](/launch#update). Deine Inhalte und Mitglieder bleiben erhalten.
- **Backups.** ExtraOrbital macht sie im bezahlten Tarif, im kostenlosen nicht. Auf deinem eigenen Server richtest du sie selbst ein.
- **Dein Team.** Jeder Administrator kann alles ändern. Nimm also nur Leute dazu, denen du vertraust.

## Was noch fehlt

- **Rollen für dein Team**, die nur einen Teil der Rechte haben.
- **Ein zweiter Schritt beim Login**, zum Beispiel mit einer Authenticator-App.
- **Ein Cookie-Banner** für deine Tracking-Pixel.
- **Eine externe Prüfung.** Keine Firma hat den Code geprüft, und zertifiziert ist er auch nicht.

## Häufige Fragen

### Was findet ein Dieb in einer Kopie meiner Datenbank?

Namen, Kontaktdaten, Bestellungen, Nachrichten und die Texte deiner Kurse. Kartennummern und Passwörter findet er nicht, und deine API-Schlüssel kann er nicht lesen.

### Ist Open-Source-Software weniger sicher?

Den Code kann jeder lesen: alle, die nach Lücken suchen, und alle, die sie schließen. Entscheidend ist, dass deine Website auf dem neuesten Stand ist. Aktualisiere sie also, sobald eine neue Version erscheint. In der [Liste der Updates](/#updates) steht, was sich geändert hat.

### Hilft OpenFunnel bei der DSGVO?

Es speichert zu jeder Einwilligung einen Nachweis, setzt einen Abmeldelink in deine E-Mails und exportiert deine Kontakte. Möchte ein Kontakt gelöscht werden, kannst du ihn löschen. Das Konto eines Mitglieds lässt sich im Adminbereich noch nicht löschen. Deine Datenschutzerklärung schreibst du selbst, und wenn du Tracking-Pixel einsetzt, holst du auch die Einwilligung dafür selbst ein.

### Was macht openfunnel.org/launch mit meinem ExtraOrbital-Konto?

Die Seite legt deine Website an oder aktualisiert sie, sonst nichts. Der Zugriff, den du erlaubst, gilt höchstens eine Stunde. Wir behalten ihn nicht: Er bleibt verschlüsselt in deinem eigenen Browser und wird gelöscht, sobald deine Website online ist.
