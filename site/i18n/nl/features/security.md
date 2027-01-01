---
source: f6f61f04f1
slug: website-beveiliging
title: Beveiliging: wat je site en je klanten beschermt | OpenFunnel
h1: Zes lagen beveiliging, van de kaart tot de server.
description: Zo beschermt OpenFunnel je bedrijf: kaartnummers die nooit op je site komen, inloggen zonder wachtwoord, versleutelde API-sleutels en een database die alleen van jou is.
alt: De inlogpagina van een OpenFunnel-site, die vraagt om de code van zes cijfers uit de e-mail
---

Je site bewaart de gegevens van je klanten, je cursussen en de sleutels van je betaalaccount. Hier lees je laag voor laag wat ze beschermt, en waar je zelf voor zorgt.

> - **Kaartnummers komen nooit bij je site terecht.** Die gaan naar Stripe, Whop of SquidLane.
> - **Er valt geen wachtwoord te stelen.** Inloggen gaat met een code per e-mail.
> - **Iedereen ziet alleen wat bij het eigen account hoort**, en je server controleert dat elke keer.
> - **Je API-sleutels zijn versleuteld**, en je database is alleen van jou.

## Laag 1: betalen

Kopers vullen hun kaartgegevens in op de pagina van Stripe of SquidLane, of in het formulier van Whop. Je site ziet het nummer nooit. Voor verlengingen en aanbiedingen met één klik bewaart hij een verwijzing die alleen met je eigen account werkt.

- **Niemand kan met een prijs knoeien.** Bij elke bestelling rekent je server de prijs, de korting en het totaal opnieuw uit.
- **Niemand kan een betaling vervalsen.** De berichten van Stripe, Whop en SquidLane zijn ondertekend, en je site vraagt het rechtstreeks bij hen na voordat er een cursus opengaat.
- **Niemand betaalt per ongeluk dubbel.** Een dubbele klik, of een bericht dat twee keer binnenkomt, telt maar één keer.

## Laag 2: inloggen

Er is geen wachtwoord dat iemand kan raden, hergebruiken of kwijtraken. Wie wil inloggen, vult een e-mailadres in en krijgt een link en een code van zes cijfers.

- **De code werkt één keer, en maar 15 minuten.** Na vijf foute pogingen vervalt hij, en per e-mailadres zijn er tien pogingen per dag. Ook de link in de welkomstmail werkt één keer, en die blijft drie dagen geldig.
- **De inlogpagina verklapt niet wie een account heeft.** Elk adres krijgt hetzelfde antwoord, bekend of niet.
- **Je wordt vanzelf uitgelogd**, als lid na 30 dagen en als beheerder na 7 dagen. Met één knop log je uit op al je apparaten.
- **Een nieuwe site wacht op jou.** Zonder de installatiecode die je krijgt als je hem online zet, kan niemand er beheerder van worden.

## Laag 3: wie ziet wat

Bij elke pagina en elke actie controleert je server wie erom vraagt.

- **Cursussen.** Van een vergrendelde les wordt alleen de titel verstuurd. In de pagina zit geen verborgen video of tekst die iemand eruit kan vissen.
- **Beheer.** De beheerpagina's gaan alleen open voor beheerders. Een lid krijgt "niet gevonden" te zien.
- **Leden.** Ze zien nooit elkaars e-mailadres. Een post met een link, een video of een bestand wacht op jouw goedkeuring, en in reacties kunnen geen links staan.
- **AI-apps.** Zet je MCP aan, dan kan een lid een app zijn cursussen laten lezen, en verder niets. De app verliest de toegang samen met het lid, en je kunt die afsluiten voor één lid of voor iedereen.
- **Affiliates.** Ze zien hun verkopen en hun commissies, niet wie er heeft gekocht.

## Laag 4: je API-sleutels

De sleutels die je plakt, van Stripe, Whop, SquidLane, Twilio of systeme.io, worden versleuteld voordat ze worden opgeslagen.

- **Wat ze weer leesbaar maakt, staat niet in de database.** Dat blijft in de instellingen van je server. Wie een kopie van de database steelt, kan je sleutels dus niet lezen.
- **Ze worden nooit meer getoond**, ook niet aan jou. Op het scherm staat alleen dat er een sleutel is ingevuld.
- **Een beperkte sleutel is genoeg.** Bij Stripe kun je er een maken met alleen de rechten die nodig zijn. In de [installatiegids](https://github.com/goulagglobal/OpenFunnel#6-connect-your-services) staan ze op een rij.

## Laag 5: aanvallen op je pagina's

Je pagina's gaan versleuteld over het internet (HTTPS), en de gangbare aanvallen stuiten elk op een obstakel.

- **Code die iemand in een pagina smokkelt, wordt niet uitgevoerd.** De browser voert alleen scripts uit met een kenmerk dat bij elk bezoek willekeurig wordt gekozen.
- **Tekst blijft tekst.** Wat bezoekers en leden schrijven, wordt nooit als code behandeld, en de bestanden die ze sturen, kunnen niets uitvoeren.
- **Niemand kan jouw site in een eigen site verpakken** om mensen een klik te ontfutselen.
- **Bots worden afgeremd.** Er is een limiet op het aantal pogingen bij inloggen, aanmeldformulieren, bestellingen, kortingscodes, reacties en berichten.
- **Geen advertentiepixels op gevoelige pagina's.** De pixels van Google, Meta en TikTok worden niet geladen op de inlogpagina en op de pagina's voor uitnodigingen en afmeldingen, want het adres daarvan kan een privélink zijn. In de ledenomgeving worden ze wel geladen.

## Laag 6: je eigen hosting

OpenFunnel is geen gedeelde dienst. Je site draait op je eigen account, met een eigen database.

- **Er staan geen andere bedrijven in.** Een inbraak ergens anders raakt jouw klanten niet.
- **Wij kunnen er niet bij.** Er bestaat geen OpenFunnel-account, en je site stuurt ons niets.
- **Iedereen kan het nakijken.** De [code is openbaar](https://github.com/goulagglobal/OpenFunnel), net als de automatische tests voor betalingen en toegang.

## Waar je zelf voor zorgt

- **Je mailbox.** Wie je e-mail kan lezen, kan inloggen op je site. Zet tweestapsverificatie aan voor je mailbox en voor je hostingaccount.
- **Je installatiecode.** Zolang je site nog geen e-mails kan versturen, zijn die code en jouw e-mailadres genoeg om in te loggen als beheerder. Houd de code voor jezelf.
- **Updates.** Is er een fout opgelost, dan krijgt je site die verbetering pas als je hem bijwerkt, op [de pagina Starten](/launch#update). Je content en je leden blijven staan.
- **Back-ups.** ExtraOrbital maakt ze bij het betaalde pakket, niet bij het gratis pakket. Op een eigen server regel je ze zelf.
- **Je team.** Elke beheerder kan alles veranderen, dus voeg alleen mensen toe die je vertrouwt.

## Wat het nog niet kan

- **Rollen voor je team**, met maar een deel van de rechten.
- **Een tweede stap bij het inloggen**, zoals een authenticator-app.
- **Een cookiebanner** voor je advertentiepixels.
- **Een externe audit.** Geen enkel bedrijf heeft de code gecontroleerd, en er is geen certificering.

## Veelgestelde vragen

### Wat vindt een dief in een kopie van mijn database?

Namen, contactgegevens, bestellingen, berichten en de tekst van je cursussen. Geen kaartnummers, geen wachtwoorden, en niets waarmee iemand je sleutels kan lezen.

### Is opensourcesoftware minder veilig?

Iedereen kan de code lezen: wie naar zwakke plekken zoekt, en ook wie ze verhelpt. Het belangrijkste is dat je de nieuwste versie gebruikt, dus werk je site bij als er een uitkomt. In de [lijst met updates](/#updates) staat wat er is veranderd.

### Helpt het bij de AVG?

Het bewaart bewijs van elke toestemming, zet een afmeldlink in je e-mails en exporteert je contacten, en je kunt een contact wissen dat daarom vraagt. Het account van een lid kun je nog niet wissen vanuit het beheer. Je privacyverklaring schrijf je zelf. Gebruik je advertentiepixels, dan vraag je daar ook zelf toestemming voor.

### Wat doet de pagina Starten met mijn ExtraOrbital-account?

Je site aanmaken of bijwerken, en verder niets. De toegang die je geeft, geldt hoogstens een uur. Wij bewaren die toegang niet: hij blijft versleuteld in je eigen browser, en wordt gewist zodra je site online staat.
