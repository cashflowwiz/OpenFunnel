---
source: 7c0d0f5ae1
slug: platnosci-stripe-whop
title: Sprzedawaj przez własne konto Stripe lub Whop | OpenFunnel
h1: Twoje własne konto Stripe lub Whop, bez dodatkowej prowizji.
description: Podłącz własne konto Stripe lub Whop, a pieniądze trafią prosto do ciebie. Zwroty, spory i nieudane płatności są obsłużone, a dostępy zmieniają się same.
alt: Pulpit OpenFunnela z przychodem, zamówieniami i subskrypcjami
---

OpenFunnel nigdy nie przetrzymuje twoich pieniędzy. Podłączasz własne konto Stripe lub Whop, klienci płacą prosto na nie, a program nie zabiera nic z twojej sprzedaży.

> - **Pieniądze trafiają prosto na twoje konto**, w terminach, które masz w Stripe lub Whop.
> - **0% dodatkowej prowizji** od każdej sprzedaży i każdego odnowienia.
> - **Zwroty, spory i odrzucone karty są obsłużone**, a dostęp do kursów zmienia się razem z nimi.
> - **Wszystko możesz najpierw wypróbować** na wbudowanych kartach testowych, jeszcze przed podłączeniem konta.

## Co wybrać

| | Stripe | Whop |
| --- | --- | --- |
| Opłata za kartę z USA | 2,9% + 0,30 USD | 2,7% + 0,30 USD |
| Dopłata przy subskrypcjach | 0,7% | 0,5%, jeśli subskrypcje rozlicza Whop, czego OpenFunnel nie potrzebuje |
| Gdzie klient wpisuje kartę | Na stronie płatności Stripe | Na twojej własnej stronie |
| Upselle jednym kliknięciem | Tak | Tak |
| Ponowne próby po odrzuceniu karty | Według harmonogramu ustawionego w Stripe | Po 1, 3, 5 i 7 dniach |

Opłaty z cenników [Stripe](https://stripe.com/pricing) i [Whop](https://docs.whop.com/fees), sprawdzonych 19 grudnia 2026.

## SquidLane do płatności jednorazowych

Możesz też podłączyć SquidLane. Klient płaci na jego stronie, w euro, dolarach lub funtach, od 3 wzwyż, także za order bumpy. Oferta przyjmowana jednym kliknięciem otwiera tę stronę ponownie z kartą, której klient przed chwilą użył, a bank może poprosić o potwierdzenie.

Subskrypcje, darmowe okresy próbne i płatności w ratach w twoich lejkach wymagają Stripe lub Whop. Subskrypcja sprzedana bezpośrednio w SquidLane też może otworzyć [kurs](/features/online-courses).

## Co OpenFunnel załatwia za ciebie

- **Zwroty.** Całość lub część zamówienia zwracasz w OpenFunnelu, Stripe albo Whop. Zamówienie, dostęp i [prowizja partnera](/features/affiliate-program) zmieniają się za każdym razem tak samo.
- **Spory.** Dostęp zamyka się, gdy klient otworzy spór. Jeśli wygrasz, wraca. Jeśli przegrasz, płatność liczy się jako zwrócona, a subskrypcja się kończy. Dopóki bank nie zdecyduje, kolejne płatności są nadal pobierane, chyba że zakończysz subskrypcję.
- **Odrzucone płatności.** Klient dostaje link do zmiany karty, a płatność jest ponawiana.
- **Spóźnione powiadomienia.** Stripe i Whop czasem wysyłają to samo powiadomienie dwa razy albo w złej kolejności. Nic nie zostanie przez to policzone ani otwarte podwójnie.

## Co się dzieje z twoimi kluczami

Wklejone klucze są szyfrowane w twojej własnej bazie danych. Numery kart nigdy nie docierają na twój serwer: klienci wpisują je na stronie Stripe albo w formularzu Whop. Każde powiadomienie ze Stripe lub Whop jest sprawdzane, zanim cokolwiek zmieni.

## Sprzedajesz już przez Stripe?

Wpisz w kursie identyfikator produktu lub ceny ze Stripe, a subskrypcje, które już działają na twoim koncie, otworzą ten [kurs](/features/online-courses) od następnej płatności. Jeśli chcesz wpuścić klientów wcześniej, wyślij im link z zaproszeniem. Logują się adresem e-mail, którego użyli przy płatności.

## Czego jeszcze brakuje

- **PayPal.**
- **Podatek od sprzedaży i VAT** oraz faktury wystawiane w imieniu twojej firmy.

## Pytania i odpowiedzi

### Czy OpenFunnel pobiera prowizję?

Nie, nie ma też płatnej wersji, która by to robiła. Niektóre platformy pobierają prowizję w mniejszych planach: 5% w [Podii](/compare/podia), 7,5% w [Teachable](/compare/teachable), 10% na [Skoolu](/compare/skool).

### Czy mogę przejść z jednego na drugie?

Tak, w *Sales*, potem *Payments*. Nowe zamówienia idą przez konto, które wybierzesz, a zamówienie już opłacone zostaje przy tym, które przyjęło płatność, więc zwroty i odnowienia dalej działają.

### Czy działają też inni operatorzy płatności?

SquidLane, do płatności jednorazowych. Jeden plik w kodzie opisuje, co musi robić operator płatności, więc programista może dodać kolejnego.

### Czy moje pieniądze przechodzą przez was?

Nie. Po drodze nie ma żadnego konta OpenFunnela. Instalujesz program na własnym hostingu, a on łączy się ze Stripe lub Whop za pomocą twoich kluczy.
