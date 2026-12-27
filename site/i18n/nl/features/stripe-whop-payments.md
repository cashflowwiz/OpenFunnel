---
source: 7c0d0f5ae1
slug: betalingen-stripe-whop
title: Verkopen met je eigen Stripe- of Whop-account | OpenFunnel
h1: Je eigen Stripe- of Whop-account, zonder extra kosten.
description: Koppel je eigen Stripe- of Whop-account: het geld komt direct bij jou. Terugbetalingen, betwistingen en mislukte betalingen worden verwerkt, en de toegang verandert mee.
alt: Het dashboard van OpenFunnel, met omzet, bestellingen en abonnementen
---

Je geld loopt nooit via OpenFunnel. Je koppelt je eigen Stripe- of Whop-account, kopers betalen daar rechtstreeks op, en de software houdt niets in op je verkopen.

> - **Het geld gaat direct naar je account**, volgens het schema dat je bij Stripe of Whop hebt.
> - **0% extra**, op elke verkoop en elke verlenging.
> - **Terugbetalingen, betwistingen en geweigerde kaarten worden verwerkt**, en de toegang tot je cursussen verandert mee.
> - **Probeer eerst alles uit** met ingebouwde testkaarten, voordat je een account koppelt.

## Welke kies je?

| | Stripe | Whop |
| --- | --- | --- |
| Transactiekosten bij een Amerikaanse kaart | 2,9% + $ 0,30 | 2,7% + $ 0,30 |
| Extra bij abonnementen | 0,7% | 0,5% met de eigen facturatie van Whop, die OpenFunnel niet nodig heeft |
| Waar de kaart wordt ingevuld | Op de betaalpagina van Stripe | Op je eigen site |
| Upsells met één klik | Ja | Ja |
| Nieuwe pogingen na een geweigerde kaart | Volgens het schema dat in Stripe staat | Na 1, 3, 5 en 7 dagen |

Kosten volgens de prijspagina's van [Stripe](https://stripe.com/pricing) en [Whop](https://docs.whop.com/fees), bekeken op 19 december 2026.

## SquidLane, voor eenmalige betalingen

Je kunt ook SquidLane koppelen. Kopers betalen op de pagina van SquidLane, in euro's, dollars of ponden, vanaf 3, order bumps inbegrepen. Een aanbieding met één klik opent die pagina opnieuw met de kaart die net is gebruikt, en de bank kan om een bevestiging vragen.

Abonnementen, gratis proefperiodes en betalingen in termijnen in je funnels hebben Stripe of Whop nodig. Een abonnement dat je op SquidLane zelf verkoopt, kan wel een [cursus](/features/online-courses) openen.

## Wat er voor je wordt geregeld

- **Terugbetalingen.** Betaal een bestelling helemaal of gedeeltelijk terug, vanuit OpenFunnel of vanuit Stripe of Whop. De bestelling, de toegang en de [affiliatecommissie](/features/affiliate-program) veranderen hoe dan ook mee.
- **Betwistingen.** Betwist een klant een betaling, dan sluit de toegang. Win je, dan gaat die weer open. Verlies je, dan telt de betaling als terugbetaald en stopt het abonnement. Zolang de bank nog niet heeft beslist, worden de volgende betalingen gewoon afgeschreven, tenzij je het abonnement stopzet.
- **Geweigerde betalingen.** De klant krijgt een link om de kaart te wijzigen, en de betaling wordt opnieuw geprobeerd.
- **Late berichten.** Stripe en Whop sturen hetzelfde bericht soms twee keer, of in de verkeerde volgorde. Er wordt niets dubbel geteld of dubbel geopend.

## Waar je sleutels blijven

De API-sleutels die je plakt, staan versleuteld in je eigen database. Kaartnummers komen nooit op je server: kopers vullen ze in op de pagina van Stripe of in het formulier van Whop. Elk bericht van Stripe of Whop wordt gecontroleerd voordat het iets verandert.

## Verkoop je al via Stripe?

Vul het product- of prijs-ID van Stripe in bij een cursus, en de abonnementen die al in je account lopen, geven vanaf hun volgende betaling toegang tot die [cursus](/features/online-courses). Wil je mensen eerder binnenlaten, stuur ze dan een uitnodigingslink. Klanten loggen in met het e-mailadres waarmee ze hebben betaald.

## Wat het nog niet kan

- **PayPal.**
- **Btw en andere omzetbelasting**, of facturen op naam van je bedrijf.

## Veelgestelde vragen

### Rekent OpenFunnel commissie?

Nee, en er is ook geen betaalde versie die dat wel doet. Sommige platforms doen het bij hun kleinere pakketten: 5% bij [Podia](/compare/podia), 7,5% bij [Teachable](/compare/teachable), 10% bij [Skool](/compare/skool).

### Kan ik van de ene naar de andere overstappen?

Ja, in *Sales*, dan *Payments*. Nieuwe bestellingen gaan naar het account dat je kiest. Een bestelling die al is betaald, blijft bij het account waar de betaling binnenkwam, dus terugbetalingen en verlengingen blijven werken.

### Werkt het ook met andere betaalproviders?

SquidLane, voor eenmalige betalingen. In de code staat in één bestand wat een betaalprovider moet doen, dus een ontwikkelaar kan er een toevoegen.

### Komt mijn geld ooit bij jullie terecht?

Nee. Er zit geen account van OpenFunnel tussen. Je installeert de software op je eigen hosting, en die praat met Stripe of Whop via jouw sleutels.
