---
source: 7c0d0f5ae1
slug: zahlungen-stripe-whop
title: Mit eigenem Stripe- oder Whop-Konto verkaufen | OpenFunnel
h1: Dein eigenes Stripe- oder Whop-Konto, ohne Aufschlag.
description: Verbinde dein eigenes Stripe- oder Whop-Konto, und das Geld geht direkt an dich. Rückerstattungen, Anfechtungen und geplatzte Zahlungen werden für dich verarbeitet.
alt: Das Dashboard von OpenFunnel mit Umsatz, Bestellungen und Abos
---

OpenFunnel hat dein Geld nie in der Hand. Du verbindest dein eigenes Stripe- oder Whop-Konto, dort landet das Geld deiner Käufer, und die Software behält nichts von deinen Verkäufen.

> - **Das Geld geht direkt auf dein Konto**, zu den Auszahlungsterminen, die du mit Stripe oder Whop vereinbart hast.
> - **0 % Aufschlag**, auf jeden Verkauf und jede Verlängerung.
> - **Rückerstattungen, angefochtene Zahlungen und abgelehnte Karten werden verarbeitet**, und der Zugang zu deinen Kursen passt sich an.
> - **Erst alles ausprobieren**, mit eingebauten Testkarten, bevor du ein Konto verbindest.

## Stripe oder Whop?

| | Stripe | Whop |
| --- | --- | --- |
| Gebühr für eine US-Karte | 2,9 % + 0,30 $ | 2,7 % + 0,30 $ |
| Zusätzlich bei Abos | 0,7 % | 0,5 % mit der eigenen Abrechnung von Whop, die OpenFunnel nicht braucht |
| Wo die Kartendaten eingegeben werden | Auf der Zahlungsseite von Stripe | Auf deiner eigenen Website |
| One-Click-Upsells | Ja | Ja |
| Neue Versuche bei abgelehnter Karte | Nach dem Zeitplan, der in Stripe eingestellt ist | Nach 1, 3, 5 und 7 Tagen |

Gebühren laut den Preisseiten von [Stripe](https://stripe.com/pricing) und [Whop](https://docs.whop.com/fees), Stand 19. Dezember 2026.

## SquidLane, für Einmalzahlungen

Du kannst auch SquidLane anbinden. Käufer zahlen auf der Seite von SquidLane, in Euro, Dollar oder Pfund, ab 3, Order Bumps inklusive. Ein One-Click-Angebot öffnet diese Seite noch einmal mit der gerade benutzten Karte, und die Bank kann eine Bestätigung verlangen.

Abos, kostenlose Testphasen und Ratenzahlungen in deinen Funnels brauchen Stripe oder Whop. Ein Abo, das du direkt bei SquidLane verkaufst, kann trotzdem einen [Kurs](/features/online-courses) freischalten.

## Was dir abgenommen wird

- **Rückerstattungen.** Erstatte eine Bestellung ganz oder teilweise, in OpenFunnel oder bei Stripe oder Whop. Bestellung, Zugang und [Affiliate-Provision](/features/affiliate-program) werden in jedem Fall angepasst.
- **Angefochtene Zahlungen.** Sobald eine Zahlung angefochten wird, ist der Zugang gesperrt. Gewinnst du, öffnet er sich wieder. Verlierst du, zählt die Zahlung als erstattet, und das Abo endet. Bis die Bank entscheidet, werden die nächsten Zahlungen weiter abgebucht, es sei denn, du beendest das Abo.
- **Abgelehnte Zahlungen.** Der Kunde bekommt einen Link, um seine Karte zu ändern, und die Zahlung wird noch einmal versucht.
- **Verspätete Meldungen.** Stripe und Whop schicken dieselbe Meldung manchmal doppelt oder in der falschen Reihenfolge. Trotzdem wird nichts zweimal gezählt oder freigeschaltet.

## Wo deine API-Schlüssel landen

Die API-Schlüssel, die du einfügst, liegen verschlüsselt in deiner eigenen Datenbank. Kartennummern landen nie auf deinem Server: Käufer tippen sie auf der Seite von Stripe oder im Formular von Whop ein. Jede Meldung von Stripe oder Whop wird geprüft, bevor sie etwas ändert.

## Du verkaufst schon mit Stripe?

Trag die Produkt- oder Preis-ID von Stripe in einen Kurs ein, und die Abos, die in deinem Konto schon laufen, schalten diesen [Kurs](/features/online-courses) ab ihrer nächsten Zahlung frei. Sollen sie früher Zugang haben, schick ihnen einen Einladungslink. Kunden loggen sich mit der E-Mail-Adresse ein, mit der sie bezahlt haben.

## Was noch fehlt

- **PayPal.**
- **Umsatzsteuer und Sales Tax**, oder Rechnungen im Namen deiner Firma.

## Häufige Fragen

### Nimmt OpenFunnel eine Provision?

Nein, und es gibt auch keine Bezahlversion, in der das anders wäre. Manche Plattformen nehmen eine in ihren kleineren Tarifen: 5 % bei [Podia](/compare/podia), 7,5 % bei [Teachable](/compare/teachable), 10 % bei [Skool](/compare/skool).

### Kann ich zwischen Stripe und Whop wechseln?

Ja, unter *Sales*, dann *Payments*. Neue Bestellungen gehen an das Konto, das du auswählst. Eine schon bezahlte Bestellung bleibt bei dem Konto, über das sie lief, damit Rückerstattungen und Verlängerungen weiter funktionieren.

### Gehen auch andere Zahlungsanbieter?

SquidLane, für Einmalzahlungen. Was ein Anbieter können muss, beschreibt der Code in einer einzigen Datei. Ein Entwickler kann also einen weiteren hinzufügen.

### Liegt mein Geld jemals bei euch?

Nein. Es gibt kein OpenFunnel-Konto dazwischen. Du installierst die Software auf deinem eigenen Hosting, und sie spricht über deine eigenen API-Schlüssel mit Stripe oder Whop.
