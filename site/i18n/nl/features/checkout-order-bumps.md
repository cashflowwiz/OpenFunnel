---
source: f6af7200be
slug: checkout-met-order-bumps
title: Checkout met order bumps, gratis en open source | OpenFunnel
h1: Een checkout met order bumps.
description: Voeg gratis een order bump toe aan je checkout. OpenFunnel zet prijsopties, extra's en kortingscodes op één pagina, via je eigen Stripe- of Whop-account.
alt: De checkout van OpenFunnel, met twee manieren om te betalen en een order bump
---

Een order bump, ook wel kassakoopje, is een kleine extra die je koper aanvinkt vlak voor het betalen. OpenFunnel zet hem op een checkout van één pagina, met een keuze uit prijzen, kortingscodes en één betaling voor alles.

> - **Order bumps** als vinkjes op het formulier, afgerekend samen met de bestelling. Tot tien per checkout.
> - **Keuze uit prijzen**, zoals in één keer of in drie termijnen, op dezelfde pagina.
> - **Eén betaling, één betaalbewijs**, ook als een abonnement en een eenmalig product in dezelfde bestelling zitten.
> - **Geen extra kosten.** Stripe of Whop rekent de gewone transactiekosten, en de rest gaat naar je account.

## Wat kopers zien

- De prijzen die je aanbiedt, met de eerste al aangevinkt.
- Je order bumps, elk met een eigen tekst en prijs.
- Een veld voor een kortingscode.
- Wat ze vandaag betalen, en wat ze later betalen bij een abonnement of een termijnbetaling.
- Het verzendadres, alleen als het product wordt verstuurd.

Bij Stripe vult de koper de kaartgegevens in op de betaalpagina van Stripe zelf. Bij Whop staat het kaartformulier op je eigen site, met Apple Pay en Google Pay. Kaartnummers komen nooit op je server.

## Kortingscodes

Een code geeft een percentage of een vast bedrag korting. Jij kiest of hij alleen voor de eerste betaling geldt of ook voor verlengingen, hoe vaak hij te gebruiken is, tot welke dag en voor welk aanbod.

## Zo gebouwd dat niemand dubbel betaalt

- Komt een bestelling twee keer binnen, door een dubbele klik of een trage verbinding, dan wordt er maar één keer betaald.
- De server rekent het totaal opnieuw uit. Is een prijs veranderd terwijl de pagina openstond, dan ziet de koper de nieuwe prijs voordat die betaalt.
- Is het aantal plaatsen beperkt, dan blijft er een voor de koper gereserveerd tijdens het betalen.
- Is een code of een aanbod een minuut geleden verlopen, dan werkt het niet meer, ook niet op een pagina die al openstond.

## Na de betaling

Kopers zien je [upsell met één klik](/features/one-click-upsells), als je die hebt, en daarna een betaalbewijs met alles erop. De toegang tot [cursussen](/features/online-courses), bestanden, tags en e-mails volgt vanzelf. Betaal je een product volledig terug, dan vervalt ook de toegang die erbij hoorde.

## Wat het nog niet kan

- **PayPal.**
- **Btw en andere omzetbelasting**, of facturen op naam van je bedrijf.
- **Een vinkje om je voorwaarden te accepteren** vóór het betalen.
- **Verzendkosten, en meerdere exemplaren per bestelling.** De checkout vraagt om het adres, en je prijs moet de verzending dekken.
- **Een herinnering** aan mensen die hun e-mailadres invulden en weggingen.
- **Schermen in andere talen.** Wat je klanten rond je eigen teksten zien, is voorlopig in het Engels.

## Veelgestelde vragen

### Wat is het verschil tussen een order bump en een upsell?

De order bump staat in de checkout, vóór de betaling. De [upsell](/features/one-click-upsells) is een aparte pagina direct erna, en de koper accepteert hem met één klik.

### Kan de order bump een abonnement zijn?

Ja. Elk [aanbod](/features/subscriptions-payment-plans) kan een order bump zijn, en elk abonnement houdt zijn eigen verlengingsdata.

### Hoe test ik het zonder te betalen?

Als beheerder krijg je testkaarten in de checkout, ook een die wordt geweigerd. Er wordt niets afgeschreven, en testbestellingen tellen niet mee in je cijfers.

### Bij welke tools betaal je extra voor order bumps?

Bij SamCart beginnen order bumps bij het pakket van $ 199 per maand, zoals [de vergelijking](/compare/samcart) laat zien. Bij ClickFunnels zitten ze erbij vanaf $ 97 per maand. In OpenFunnel horen ze bij de gratis software.
