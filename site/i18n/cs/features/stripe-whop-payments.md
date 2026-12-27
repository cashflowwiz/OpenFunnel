---
source: 7c0d0f5ae1
slug: platby-stripe-whop
title: Prodávejte přes vlastní účet Stripe nebo Whop | OpenFunnel
h1: Váš vlastní účet Stripe nebo Whop, bez poplatku navíc.
description: Připojte vlastní účet Stripe nebo Whop a peníze jdou přímo vám. Vrácené a neúspěšné platby i spory OpenFunnel vyřídí a přístupy se jim samy přizpůsobí.
alt: Přehled v OpenFunnelu s tržbami, objednávkami a předplatným
---

OpenFunnel vaše peníze nikdy nedrží. Připojíte vlastní účet Stripe nebo Whop, zákazníci platí rovnou na něj a software si z prodejů nebere nic.

> - **Peníze jdou přímo na váš účet**, v termínech, které máte u Stripe nebo Whopu.
> - **0 % navíc**, u každého prodeje i každého obnovení.
> - **O vrácené platby, spory i zamítnuté karty je postaráno** a přístup do kurzů se jim přizpůsobí.
> - **Nejdřív si všechno vyzkoušejte** s vestavěnými testovacími kartami, ještě než účet připojíte.

## Co si vybrat

| | Stripe | Whop |
| --- | --- | --- |
| Poplatek u americké karty | 2,9 % + 0,30 USD | 2,7 % + 0,30 USD |
| Navíc u předplatného | 0,7 % | 0,5 % s vlastním účtováním Whopu, které OpenFunnel nepotřebuje |
| Kde se zadává karta | Na platební stránce Stripe | Na vašem vlastním webu |
| Upselly na jedno kliknutí | Ano | Ano |
| Opakované pokusy u zamítnuté karty | Podle rozvrhu nastaveného ve Stripe | Po 1, 3, 5 a 7 dnech |

Poplatky podle ceníků [Stripe](https://stripe.com/pricing) a [Whopu](https://docs.whop.com/fees) k 19. prosinci 2026.

## SquidLane pro jednorázové platby

Můžete připojit i SquidLane. Zákazník platí na jeho stránce, v eurech, dolarech nebo librách, od 3 výš, včetně order bumpů. Nabídka na jedno kliknutí tuto stránku znovu otevře s právě použitou kartou a banka může chtít potvrzení.

Předplatné, zkušební období zdarma a splátky ve vašich trychtýřích potřebují Stripe nebo Whop. Předplatné prodané přímo na SquidLane ale může otevřít [kurz](/features/online-courses).

## Co vyřídí za vás

- **Vrácení peněz.** Peníze za celou objednávku nebo za její část vrátíte z OpenFunnelu, ze Stripe i z Whopu. Objednávka, přístup a [affiliate provize](/features/affiliate-program) se pokaždé samy upraví.
- **Spory.** Když zákazník platbu napadne u banky (chargeback), přístup se zavře. Pokud spor vyhrajete, znovu se otevře. Pokud ho prohrajete, platba se počítá jako vrácená a předplatné skončí. Než banka rozhodne, další platby se strhávají dál, pokud předplatné neukončíte.
- **Zamítnuté platby.** Zákazník dostane odkaz na změnu karty a platba se zkusí znovu.
- **Opožděné zprávy.** Stripe i Whop občas pošlou stejnou zprávu dvakrát nebo ve špatném pořadí. Nic se přesto nezapočítá ani neotevře dvakrát.

## Kde jsou vaše klíče

Klíče, které vložíte, se zašifrují ve vaší vlastní databázi. Čísla karet se na váš server nikdy nedostanou: zákazníci je zadávají na stránce Stripe nebo ve formuláři Whopu. Každá zpráva od Stripe nebo Whopu se ověří dřív, než cokoli změní.

## Už prodáváte přes Stripe?

Zadejte ke kurzu ID produktu nebo ceny ze Stripe. Předplatné, které už na vašem účtu běží, pak [kurz](/features/online-courses) otevře od příští platby. Když chcete lidi pustit dovnitř dřív, pošlete jim odkaz s pozvánkou. Zákazníci se přihlašují e-mailem, který zadali při placení.

## Co zatím chybí

- **PayPal.**
- **Daň z prodeje a DPH** a také faktury s údaji vaší firmy.

## Časté dotazy

### Bere si OpenFunnel provizi?

Ne. Neexistuje ani placená verze, která by si ji brala. Některé platformy si ji v menších tarifech berou: [Podia](/compare/podia) 5 %, [Teachable](/compare/teachable) 7,5 %, [Skool](/compare/skool) 10 %.

### Můžu přejít z jednoho na druhý?

Ano, v *Sales*, pak *Payments*. Nové objednávky půjdou na účet, který vyberete. Už zaplacená objednávka zůstane u toho, přes který prošla, takže vracení peněz i obnovení fungují dál.

### Podporujete i jiné platební brány?

SquidLane, pro jednorázové platby. Co musí platební brána umět, popisuje v kódu jediný soubor, takže vývojář může přidat další.

### Jsou moje peníze někdy u vás?

Ne. Žádný účet OpenFunnelu mezi vámi a zákazníkem není. Software si nainstalujete na vlastní hosting a ten se Stripe nebo Whopem komunikuje pomocí vašich klíčů.
