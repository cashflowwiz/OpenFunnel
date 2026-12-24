---
source: f6af7200be
slug: checkout-order-bumps
title: Checkout mit Order Bumps, Open Source | OpenFunnel
h1: Ein Checkout mit Order Bumps.
description: Order Bumps kostenlos in deinen Checkout einbauen. Preise zur Auswahl, Zusatzangebote und Rabattcodes auf einer Seite, über dein eigenes Stripe- oder Whop-Konto.
alt: Der Checkout von OpenFunnel mit zwei Zahlweisen und einem Order Bump
---

Ein Order Bump ist ein kleines Zusatzangebot, das Käufer direkt vor dem Bezahlen mit einem Häkchen dazunehmen. Bei OpenFunnel steht er in einem Checkout, der auf eine Seite passt, zusammen mit Preisen zur Auswahl, Rabattcodes und einer einzigen Zahlung für alles.

> - **Order Bumps** zum Ankreuzen im Formular, bezahlt zusammen mit der Bestellung. Bis zu zehn pro Checkout.
> - **Preise zur Auswahl**, etwa eine Zahlung oder drei Raten, auf derselben Seite.
> - **Eine Zahlung, ein Beleg**, auch wenn ein Abo und ein Einmalkauf in derselben Bestellung stecken.
> - **Keine zusätzliche Gebühr.** Stripe oder Whop nimmt die übliche Gebühr, und der Rest geht auf dein Konto.

## Was Käufer sehen

- Die Preise, die du anbietest. Der erste ist schon ausgewählt.
- Deine Order Bumps, jeder mit eigenem Text und Preis.
- Ein Feld für einen Rabattcode.
- Was sie heute zahlen und was später dazukommt, wenn ein Abo oder eine Ratenzahlung dabei ist.
- Felder für die Lieferadresse, aber nur, wenn das Produkt verschickt wird.

Bei Stripe geben sie ihre Kartendaten auf der Zahlungsseite von Stripe ein. Bei Whop liegt das Kartenformular auf deiner Website, mit Apple Pay und Google Pay. Kartennummern landen nie auf deinem Server.

## Rabattcodes

Ein Code zieht einen Prozentsatz oder einen Betrag ab. Du bestimmst, ob er nur für die erste Zahlung gilt oder auch für Verlängerungen, wie oft er eingelöst werden kann, wann er abläuft und für welche Angebote er gilt.

## So zahlt niemand doppelt

- Wird eine Bestellung zweimal abgeschickt, durch einen Doppelklick oder eine langsame Verbindung, entsteht nur eine Zahlung.
- Der Server rechnet die Summe noch einmal nach. Hat sich ein Preis geändert, während die Seite offen war, sieht der Käufer den neuen, bevor er bezahlt.
- Hat ein Angebot eine begrenzte Zahl von Plätzen, wird einer für den Käufer reserviert, während er bezahlt.
- Ein Code oder Angebot, das vor einer Minute abgelaufen ist, funktioniert nicht mehr, auch nicht auf einer Seite, die schon vorher offen war.

## Nach der Zahlung

Käufer sehen deinen [One-Click-Upsell](/features/one-click-upsells), falls du einen hast, und danach einen Beleg, auf dem alles steht. [Kurse](/features/online-courses) und Dateien werden von selbst freigeschaltet, Tags gesetzt und E-Mails gestartet. Erstattest du einen Posten ganz, wird wieder gesperrt, was er freigeschaltet hat.

## Was noch fehlt

- **PayPal.**
- **Umsatzsteuer und Sales Tax**, oder Rechnungen im Namen deiner Firma.
- **Eine Checkbox für deine AGB** vor dem Bezahlen.
- **Versandkosten und mehrere Exemplare pro Bestellung.** Der Checkout fragt nach der Adresse, und dein Preis muss den Versand abdecken.
- **Eine Erinnerung** an Leute, die ihre E-Mail-Adresse eingetippt haben und dann gegangen sind.
- **Die Oberfläche in anderen Sprachen.** Alles, was deine Kunden rund um deine eigenen Texte sehen, ist vorerst auf Englisch.

## Häufige Fragen

### Was ist der Unterschied zwischen Order Bump und Upsell?

Der Order Bump steht im Checkout, vor der Zahlung. Der [Upsell](/features/one-click-upsells) ist eine eigene Seite direkt danach, und der Käufer nimmt ihn mit einem Klick an.

### Kann ein Order Bump ein Abo sein?

Ja. Jedes deiner [Angebote](/features/subscriptions-payment-plans) kann ein Order Bump sein, und jedes behält seine eigenen Verlängerungstermine.

### Wie teste ich das, ohne zu bezahlen?

Als Administrator bekommst du im Checkout Testkarten, darunter eine, die abgelehnt wird. Abgebucht wird nichts, und Testbestellungen tauchen nicht in deinen Zahlen auf.

### Bei welchen Tools kosten Order Bumps extra?

Bei SamCart gibt es Order Bumps erst im Tarif für 199 $ im Monat, wie [der Vergleich](/compare/samcart) zeigt. Bei ClickFunnels sind sie ab 97 $ im Monat dabei. In OpenFunnel gehören sie zur kostenlosen Software.
