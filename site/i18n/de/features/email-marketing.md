---
source: 471bb9b0ca
slug: e-mail-marketing
title: E-Mail-Marketing, Open Source und selbst gehostet | OpenFunnel
h1: E-Mail-Marketing ohne Preis pro Kontakt.
description: Newsletter und Sequenzen auf deinem eigenen Server, verschickt über Amazon SES, Resend oder ExtraOrbital. Kontakte ohne Limit, ab 0,10 $ pro 1.000 E-Mails.
alt: Eine E-Mail-Sequenz in OpenFunnel mit Öffnungen und Klicks für jede Nachricht
---

Die meisten Newsletter-Tools werden teurer, je länger deine Liste wird, sogar in einem Monat, in dem du nichts verschickst. OpenFunnel ist kostenlos und Open Source: Du verbindest einen E-Mail-Dienst und zahlst nur für die E-Mails, die rausgehen.

> - **Kein Limit bei den Kontakten**, auch nicht bei Newslettern oder Sequenzen.
> - **0,10 $ pro 1.000 E-Mails** mit Amazon SES, laut [Preisseite](https://aws.amazon.com/ses/pricing/).
> - **Sequenzen, die beim Kauf stoppen**, damit niemand Werbung für etwas bekommt, das er schon hat.
> - **E-Mails und SMS in derselben Sequenz**, mit deinen eigenen Abständen, Tagen und Uhrzeiten.

## Was der Versand kostet

| E-Mails im Monat | Amazon SES | Resend |
| --- | --- | --- |
| 3.000 | 0,30 $ | Kostenlos, höchstens 100 pro Tag |
| 50.000 | 5 $ | 20 $ |
| 100.000 | 10 $ | 65 $ |

Amazon nimmt 0,10 $ pro 1.000 E-Mails. Im Tarif für 20 $ von [Resend](https://resend.com/pricing) sind 50.000 E-Mails enthalten, je weitere 1.000 kosten 0,90 $. Beide Preisseiten: Stand 19. Dezember 2026.

## Newsletter

Einmal schreiben, dann an alle schicken oder nur an Leute mit bestimmten Tags. Andere Tags kannst du dabei ausschließen. Vor dem Versand siehst du genau, wie viele Leute den Newsletter bekommen, und du verschickst ihn sofort oder zu einer festen Zeit. Die Auswertung zeigt, wer geöffnet, wer geklickt und wer sich abgemeldet hat.

## Sequenzen

Eine Sequenz verschickt deine Nachrichten nacheinander, ab dem Tag, an dem jemand dazukommt. Das geht über ein [Formular](/features/sales-funnel-builder), ein [Angebot](/features/subscriptions-payment-plans), eine [Automation](/features/marketing-automation) oder von Hand.

- Jede Nachricht wartet so lange, wie du es einstellst, und geht dann am nächsten erlaubten Tag zur erlaubten Uhrzeit raus.
- Die Sequenz kann bei jedem Kauf stoppen oder nur beim Kauf bestimmter Angebote.
- Kommt später eine Nachricht dazu, kannst du sie auch an Leute schicken, die die Sequenz schon durchlaufen hatten.

## Was dir Ärger erspart

- **Abmeldung mit einem Klick**, in der E-Mail und über die Buttons, die Gmail und Apple Mail anzeigen.
- **Deine Postanschrift** am Ende jeder Werbe-E-Mail, wie es das Gesetz verlangt.
- **Double-Opt-in**, wenn die Leute erst einen Link anklicken sollen, bevor sie etwas bekommen.
- **Ein Test an dich selbst** und eine Vorschau im Dark Mode, bevor du verschickst.
- **Personalisierung mit Ersatztext**: `{{first_name|there}}` schreibt "there", wenn du den Namen nicht kennst.

## Was noch fehlt

- **Bounces von selbst entfernen.** Dein E-Mail-Dienst zeigt unzustellbare E-Mails und Beschwerden an, OpenFunnel übernimmt sie aber noch nicht.
- **A/B-Tests** für Betreffzeilen.
- **Eine Auswahl an E-Mail-Vorlagen.** E-Mails bestehen aus Text mit Überschriften, Bildern und Buttons, in deiner Markenfarbe.

## Häufige Fragen

### Brauche ich ein Konto bei einem E-Mail-Dienst?

Wenn du bei ExtraOrbital hostest und deine Domain verbindest, wird der Versand für dich eingerichtet. Überall sonst verbindest du Amazon SES oder Resend mit einem API-Schlüssel.

### Landen meine E-Mails im Spam?

Ausschließen kann das niemand. Sie gehen von deiner eigenen Domain über einen bekannten Dienst raus, mit Abmeldung per Klick. Der Rest hängt von deiner Liste ab und davon, was du schreibst.

### Kann ich meine Liste aus Mailchimp, systeme.io oder Kajabi mitbringen?

Ja, mit einer CSV-Datei. Wer abgemeldet war, bleibt abgemeldet, wenn es in der Datei steht. Die Seite zu den [Kontakten](/features/contacts) nennt die Spalten. Bei [systeme.io](/compare/systeme-io) fügst du stattdessen einen API-Schlüssel ein, und deine Kampagnen kommen gleich mit.

### Ist das günstiger als eine All-in-One-Plattform?

Das hängt von deiner Liste ab. Mit 1.000 Kontakten ist der kostenlose Tarif von [systeme.io](/compare/systeme-io) schwer zu schlagen. Mit 25.000 kostet [ClickFunnels](/compare/clickfunnels) 197 $ im Monat, [Kajabi](/compare/kajabi) 249 $ und [Kartra](/compare/kartra) 549 $. OpenFunnel kostet etwa 50 $, Hosting und E-Mails inklusive.
