---
source: 17f7084f1d
slug: sms-marketing
title: SMS-Marketing mit eigenem Twilio-Konto | OpenFunnel
h1: SMS-Marketing über dein eigenes Twilio-Konto.
description: Verschicke SMS von deiner eigenen Twilio-Nummer, einzeln oder in E-Mail-Sequenzen. Posteingang für Antworten, Abmeldung per STOP, Versandzeiten pro Land. Open Source.
alt: Eine SMS-Unterhaltung mit einem Kunden in OpenFunnel
---

Verbinde deine Twilio-Nummer, und OpenFunnel verschickt deine SMS darüber: an eine ganze Gruppe, innerhalb einer E-Mail-Sequenz oder aus einer Automation heraus. Twilio rechnet direkt mit dir ab, und OpenFunnel schlägt nichts auf.

> - **Der Preis von Twilio**: 0,0083 $ für eine SMS in den USA, plus die Gebühr des Netzbetreibers, laut [Preisseite](https://www.twilio.com/en-us/sms/pricing/us) vom 19. Dezember 2026.
> - **Ein Posteingang für Antworten**: Sie landen in OpenFunnel, und du schreibst von dort zurück.
> - **STOP, START und HELP werden automatisch verarbeitet**, auf Englisch und auf Französisch.
> - **Niemand wird geweckt**: SMS gehen nur in den Zeiten raus, die du erlaubst, nach der Uhr des Empfängers.

## Wo du SMS einsetzen kannst

- **Als SMS-Newsletter**, an alle, die eingewilligt haben, oder nur an bestimmte Tags.
- **In einer Sequenz**, zwischen zwei E-Mails: am Montag eine E-Mail, am Donnerstag eine SMS.
- **In einer [Automation](/features/marketing-automation)**: eine Stunde nach einer Anmeldung, oder wenn eine Zahlung scheitert.

Vor dem Versand siehst du, wie viele Leute die SMS bekommen und aus wie vielen Teilen sie besteht. Ein Emoji oder ein Buchstabe mit Akzent kann aus einer SMS zwei machen und den Preis verdoppeln.

## Versandzeiten pro Land

| Wer sie bekommt | Tage | Uhrzeit, nach Ortszeit des Empfängers |
| --- | --- | --- |
| USA | Jeden Tag | 8 bis 21 Uhr |
| Frankreich | Montag bis Samstag, nie an Feiertagen | 8 bis 21:30 Uhr |
| Überall sonst | Montag bis Samstag | 9 bis 20 Uhr |

Diese Regeln sind voreingestellt. Du kannst sie ändern und ein Land hinzufügen. Eine SMS, die außerhalb dieser Zeiten geschrieben wird, wartet bis zum nächsten erlaubten Zeitpunkt.

## Einwilligung, mit Nachweis

Die Leute willigen in einem [Formular](/features/landing-page-builder) ein, neben dem Telefonfeld, mit dem Wortlaut, den du geschrieben hast. OpenFunnel speichert diesen Wortlaut, die Seite und das Datum. Wer mit STOP antwortet, bekommt nichts mehr, bis er START schickt.

## Was OpenFunnel nicht macht

- **Dich bei den Netzbetreibern registrieren.** In den USA müssen Unternehmen ihre Marke und ihre Kampagne registrieren, bevor sie SMS verschicken. Das machst du in Twilio.
- **Bilder.** Vorerst geht nur Text.
- **WhatsApp.**

## Häufige Fragen

### Kann ich einen anderen Anbieter als Twilio nutzen?

Noch nicht. Bisher ist nur Twilio angebunden.

### In welche Länder kann ich SMS schicken?

In die Länder, die dein Twilio-Konto und deine Nummer erlauben. Preise und Regeln sind von Land zu Land sehr verschieden, schau also zuerst in Twilio nach.

### Können die Leute antworten?

Ja, wenn deine Nummer SMS empfangen kann. Die Nachricht öffnet eine Unterhaltung in OpenFunnel und erscheint beim [Kontakt](/features/contacts). Ein Absender, der nur aus einem Namen besteht, kann keine Antworten empfangen.

### Wie rechnen andere Plattformen SMS ab?

ClickFunnels läuft auch über dein Twilio-Konto. HighLevel berechnet jede SMS zusätzlich zum Tarif, und SamCart braucht ein anderes Tool. Die Einzelheiten stehen im [Vergleich mit HighLevel](/compare/gohighlevel).
