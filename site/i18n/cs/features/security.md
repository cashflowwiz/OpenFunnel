---
source: f6f61f04f1
slug: zabezpeceni-webu
title: Zabezpečení webu: co chrání vás a vaše zákazníky | OpenFunnel
h1: Šest úrovní zabezpečení, od platební karty po server.
description: Jak OpenFunnel chrání vaše podnikání: čísla karet se na váš web nikdy nedostanou, přihlašuje se bez hesla, klíče jsou šifrované a databáze patří jen vám.
alt: Přihlašovací stránka webu na OpenFunnelu, která čeká na šestimístný kód z e-mailu
---

Na svém webu máte údaje zákazníků, kurzy i klíče k platebnímu účtu. Tady se dočtete, co je na jednotlivých úrovních chrání a co zůstává na vás.

> - **Čísla karet se na váš web nikdy nedostanou.** Přebírá je Stripe, Whop nebo SquidLane.
> - **Žádné heslo, které by šlo ukrást.** Lidé se přihlašují kódem, který jim přijde e-mailem.
> - **Každý vidí jen to, co mu patří**, a váš server to pokaždé kontroluje.
> - **Klíče jsou šifrované** a databáze patří jen vám.

## Úroveň 1: platby

Zákazník zadává kartu na stránce Stripe či SquidLane nebo ve formuláři Whopu. Její číslo váš web nikdy neuvidí. Pro opakované platby a nabídky na jedno kliknutí si uchovává referenční kód, který funguje jen s vaším vlastním účtem.

- **Cenu nikdo nezmění.** U každé objednávky váš server znovu určí nabídku, slevu i celkovou částku.
- **Platbu nikdo nezfalšuje.** Zprávy od Stripe, Whopu a SquidLane jsou podepsané, a než váš web otevře kurz, zeptá se jich ještě přímo.
- **Nikdo omylem nezaplatí dvakrát.** Dvojklik nebo stejná zpráva poslaná dvakrát se počítá jednou.

## Úroveň 2: přihlášení

Není tu žádné heslo, které by šlo uhodnout, použít na víc místech nebo ztratit. Člověk zadá svou e-mailovou adresu a přijde mu odkaz a šestimístný kód.

- **Kód se dá použít jednou a platí 15 minut.** Po pěti chybných pokusech přestane fungovat a každá adresa má deset pokusů denně. Odkaz v uvítacím e-mailu se dá použít taky jen jednou a platí tři dny.
- **Přihlašovací stránka nikoho neprozradí.** Na každou adresu odpoví stejně, ať ji zná, nebo ne.
- **Přihlášení samo vyprší**, členovi po 30 dnech a administrátorovi po 7 dnech. Jedním tlačítkem se odhlásíte ze všech zařízení.
- **Nový web počká na vás.** Bez instalačního kódu, který dostanete při spuštění, si ho nikdo nepřivlastní.

## Úroveň 3: kdo co vidí

Na každé stránce a při každé akci váš server ověří, kdo o ni žádá.

- **Kurzy.** Zamčená lekce posílá jen svůj název. Ve stránce se neskrývá žádné video ani text, které by se daly vytáhnout.
- **Administrace.** Její stránky se otevřou jen administrátorům. Členovi odpoví "nenalezeno".
- **Členové.** E-mailové adresy ostatních nikdy nevidí. Příspěvek s odkazem, videem nebo souborem čeká na vaše schválení a v komentářích odkazy být nemůžou.
- **AI aplikace.** Když zapnete MCP, může člen dovolit aplikaci číst jeho kurzy a nic jiného. O přístup přijde zároveň s ním a vypnout ji můžete jednomu členovi i všem.
- **Affiliate partneři.** Vidí své prodeje a provize, ale ne to, kdo nakoupil.

## Úroveň 4: vaše klíče

Klíče, které vložíte ze Stripe, Whopu, SquidLane, Twilia nebo systeme.io, se před uložením zašifrují.

- **To, co je odemyká, v databázi není.** Zůstává to v nastavení vašeho serveru, takže z ukradené kopie databáze vaše klíče nikdo nepřečte.
- **Znovu se nikdy neukážou**, ani vám. Na obrazovce uvidíte jen to, že je klíč uložený.
- **Stačí omezený klíč.** Ve Stripe si můžete vytvořit klíč jen s těmi právy, která jsou potřeba. Jejich seznam je v [návodu k nastavení](https://github.com/goulagglobal/OpenFunnel#6-connect-your-services).

## Úroveň 5: útoky na vaše stránky

Vaše stránky se přenášejí šifrovaně (HTTPS) a každý z běžných útoků narazí na překážku.

- **Kód propašovaný do stránky se nespustí.** Prohlížeč spouští jen skripty se značkou, která se při každé návštěvě náhodně losuje.
- **Text zůstane textem.** Co napíšou návštěvníci a členové, se nikdy nebere jako kód a soubory, které pošlou, nemůžou nic spustit.
- **Nikdo nevloží váš web do svého**, aby z lidí vylákal kliknutí.
- **Roboti narazí na limit.** Počet pokusů je omezený u přihlášení, registračních formulářů, objednávek, slevových kódů, komentářů i zpráv.
- **Reklamní pixely se na citlivé stránky nedostanou.** Pixely Googlu, Mety a TikToku se nenačítají na stránkách pro přihlášení, pozvání a odhlášení z odběru, protože jejich adresa může být soukromý odkaz. V členské sekci se ale načítají.

## Úroveň 6: váš vlastní hosting

OpenFunnel není sdílená služba. Váš web běží na vašem vlastním účtu a má vlastní databázi.

- **Žádná jiná firma v ní není.** Když se někdo nabourá jinam, vašich zákazníků se to nedotkne.
- **My se dovnitř nedostaneme.** Žádný účet u OpenFunnelu neexistuje a váš web nám nic neposílá.
- **Ověřit si to může každý.** [Kód je veřejný](https://github.com/goulagglobal/OpenFunnel), stejně jako automatické testy plateb a přístupů.

## Co zůstává na vás

- **E-mailová schránka.** Kdo čte vaše e-maily, může se přihlásit na váš web. Zapněte si dvoufázové ověření u ní i u účtu k hostingu.
- **Instalační kód.** Dokud váš web neumí posílat e-maily, stačí tento kód a vaše e-mailová adresa k přihlášení do administrace. Nechte si ho pro sebe.
- **Aktualizace.** Oprava se na váš web dostane, až ho aktualizujete [na této stránce](/launch#update). Obsah i členové zůstanou.
- **Zálohy.** ExtraOrbital je dělá v placeném tarifu, v bezplatném ne. Na vlastním serveru si je nastavíte sami.
- **Váš tým.** Každý administrátor může změnit cokoli, takže přidávejte jen lidi, kterým věříte.

## Co zatím chybí

- **Role pro lidi v týmu**, jen s některými právy.
- **Druhý krok při přihlášení**, třeba ověřovací aplikace.
- **Cookie lišta** pro vaše reklamní pixely.
- **Nezávislý audit.** Kód neprověřila žádná firma a nemá žádnou certifikaci.

## Časté dotazy

### Co by zloděj našel v kopii mojí databáze?

Jména, kontaktní údaje, objednávky, zprávy a texty kurzů. Žádná čísla karet, žádná hesla a vaše klíče by přečíst nedokázal.

### Je open source software méně bezpečný?

Kód si může přečíst kdokoli: ti, kdo hledají chyby, i ti, kdo je opravují. Důležité je mít nejnovější verzi, takže web aktualizujte, jakmile nějaká vyjde. Co se změnilo, najdete v [přehledu novinek](/#updates).

### Pomůže mi OpenFunnel s GDPR?

Uchovává doklad o každém souhlasu, do e-mailů dává odkaz na odhlášení, vyexportuje vaše kontakty a umožní vám vymazat kontakt člověka, který o to požádá. Účet člena zatím v administraci vymazat nejde. Zásady ochrany osobních údajů si píšete sami, a pokud používáte reklamní pixely, sami si vyžádáte i souhlas.

### Co dělá s mým účtem ExtraOrbital stránka, ze které web spouštím?

Vytvoří nebo aktualizuje váš web a nic jiného. Přístup, který jí dáte, platí nejvýš hodinu. My si ho nenecháváme: zůstává zašifrovaný ve vašem prohlížeči a smaže se, jakmile je váš web online.
