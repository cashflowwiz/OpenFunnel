---
source: f6af7200be
slug: strona-zamowienia-order-bump
title: Order bump i strona zamówienia, open source | OpenFunnel
h1: Strona zamówienia z order bumpami.
description: Dodaj order bump do strony zamówienia za darmo. Wybór ceny, dodatki i kody rabatowe są na jednej stronie, a płatność idzie przez twoje konto Stripe lub Whop.
alt: Strona zamówienia w OpenFunnelu z dwiema opcjami płatności i order bumpem
---

Order bump to mały dodatek, który klient dorzuca do zamówienia, zaznaczając pole tuż przed zapłatą. OpenFunnel pokazuje go na jednej stronie zamówienia, razem z wyborem ceny i kodami rabatowymi, a za wszystko płaci się raz.

> - **Order bumpy** jako pola do zaznaczenia w formularzu, opłacane razem z zamówieniem. Do dziesięciu na jednej stronie zamówienia.
> - **Wybór ceny** na tej samej stronie, na przykład jedna płatność albo trzy raty.
> - **Jedna płatność, jedno potwierdzenie**, nawet gdy w zamówieniu są razem subskrypcja i produkt jednorazowy.
> - **Bez dodatkowej prowizji.** Stripe lub Whop pobiera swoją zwykłą opłatę, a reszta trafia na twoje konto.

## Co widzi klient

- Ceny, które oferujesz, z pierwszą już zaznaczoną.
- Twoje order bumpy, każdy z własnym opisem i ceną.
- Pole na kod rabatowy.
- Ile płaci dzisiaj, a ile później, jeśli w zamówieniu jest subskrypcja lub raty.
- Adres dostawy, tylko gdy produkt jest wysyłany.

Jeśli używasz Stripe, klient wpisuje dane karty na stronie płatności Stripe. Jeśli używasz Whop, formularz karty jest na twojej własnej stronie, razem z Apple Pay i Google Pay. Numery kart nigdy nie trafiają na twój serwer.

## Kody rabatowe

Kod obniża cenę o procent albo o kwotę. Decydujesz, czy działa tylko przy pierwszej płatności, czy także przy odnowieniach, ile razy można go użyć, do kiedy jest ważny i które oferty obejmuje.

## Nikt nie zapłaci dwa razy

- Zamówienie wysłane dwa razy, przez podwójne kliknięcie albo wolne łącze, to nadal jedna płatność.
- Suma jest liczona jeszcze raz na serwerze. Jeśli cena zmieniła się, gdy strona była otwarta, klient zobaczy nową, zanim zapłaci.
- Gdy oferta ma ograniczoną liczbę miejsc, jedno z nich jest zarezerwowane dla klienta na czas płatności.
- Kod lub oferta, które skończyły się minutę temu, już nie działają, nawet na stronie otwartej wcześniej.

## Po zapłacie

Klient widzi twój [upsell jednym kliknięciem](/features/one-click-upsells), jeśli go masz, a potem potwierdzenie z listą wszystkiego, co kupił. Dostęp do [kursów](/features/online-courses) i plików, tagi, e-maile: wszystko rusza samo. Jeśli zwrócisz pełną kwotę za jakiś produkt, dostęp do niego się zamyka.

## Czego jeszcze brakuje

- **PayPal.**
- **Podatek od sprzedaży i VAT** oraz faktury wystawiane w imieniu twojej firmy.
- **Pole do akceptacji regulaminu** przed zapłatą.
- **Koszty wysyłki i kilka sztuk w jednym zamówieniu.** Strona zamówienia pyta o adres, a koszt wysyłki musi pokryć twoja cena.
- **Przypomnienie** dla osób, które wpisały e-mail i wyszły.
- **Interfejs w innych językach.** To, co twoi klienci widzą wokół twoich własnych treści, jest na razie po angielsku.

## Pytania i odpowiedzi

### Czym różni się order bump od upsellu?

Order bump jest na stronie zamówienia, przed płatnością. [Upsell](/features/one-click-upsells) to osobna strona, która pojawia się zaraz po niej, a klient przyjmuje go jednym kliknięciem.

### Czy order bump może być subskrypcją?

Tak. Order bumpem może być każda z twoich [ofert](/features/subscriptions-payment-plans) i każda zachowuje własne daty odnowień.

### Jak to przetestować bez płacenia?

Jako administrator masz na stronie zamówienia karty testowe, w tym jedną, która jest odrzucana. Nic nie zostaje pobrane, a zamówienia testowe nie wchodzą do twoich statystyk.

### Które narzędzia każą dopłacać za order bumpy?

W SamCarcie order bumpy zaczynają się od planu za 199 USD miesięcznie, jak pokazuje [porównanie](/compare/samcart). ClickFunnels ma je od 97 USD miesięcznie. W OpenFunnelu są częścią darmowego programu.
