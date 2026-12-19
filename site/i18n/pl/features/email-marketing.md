---
source: 471bb9b0ca
slug: e-mail-marketing
title: E-mail marketing open source na własnym serwerze | OpenFunnel
h1: E-mail marketing bez opłaty za każdy kontakt.
description: Mailingi i sekwencje na własnym serwerze, wysyłane przez Amazon SES, Resend lub ExtraOrbital. Bez limitu kontaktów, od 0,10 USD za 1000 e-maili.
alt: Sekwencja e-maili w OpenFunnelu z otwarciami i kliknięciami każdej wiadomości
---

Większość narzędzi do e-mail marketingu kosztuje tym więcej, im dłuższa jest twoja lista, nawet w miesiącu, w którym nic nie wysyłasz. OpenFunnel jest darmowy i open source: podłączasz usługę do wysyłki e-maili i płacisz tylko za to, co wyślesz.

> - **Bez limitu kontaktów**, mailingów i sekwencji.
> - **0,10 USD za 1000 e-maili** w Amazon SES, według [jego cennika](https://aws.amazon.com/ses/pricing/).
> - **Sekwencje, które zatrzymują się po zakupie**, więc nikt nie dostaje oferty na coś, co już ma.
> - **E-maile i SMS-y w jednej sekwencji**, z odstępami, dniami i godzinami, które ustawisz.

## Ile kosztuje wysyłka

| E-maile miesięcznie | Amazon SES | Resend |
| --- | --- | --- |
| 3000 | 0,30 USD | Za darmo, najwyżej 100 dziennie |
| 50 000 | 5 USD | 20 USD |
| 100 000 | 10 USD | 65 USD |

Amazon liczy 0,10 USD za 1000 e-maili. Plan [Resend](https://resend.com/pricing) za 20 USD obejmuje 50 000 e-maili, a każde kolejne 1000 kosztuje 0,90 USD. Oba cenniki zostały sprawdzone 19 grudnia 2026.

## Mailingi

Mailing piszesz raz i wysyłasz do wszystkich albo do osób z wybranymi tagami, z pominięciem tagów, które wskażesz. Przed wysyłką widzisz dokładną liczbę odbiorców, a wysłać możesz od razu albo o ustalonej porze. W wynikach widać, kto otworzył, kto kliknął i kto się wypisał.

## Sekwencje

Sekwencja wysyła twoje wiadomości jedna po drugiej, od dnia, w którym ktoś do niej trafi. Trafia się do niej przez [formularz](/features/sales-funnel-builder), [ofertę](/features/subscriptions-payment-plans), [automatyzację](/features/marketing-automation) albo gdy dodasz kogoś ręcznie.

- Każda wiadomość czeka, aż minie ustawiony odstęp, a potem na dozwolony dzień i godzinę.
- Sekwencja może się zatrzymać po dowolnym zakupie albo po zakupie wybranych ofert.
- Jeśli później dopiszesz wiadomość, możesz ją wysłać także tym, którzy dotarli już do końca.

## Co chroni cię przed kłopotami

- **Wypisanie jednym kliknięciem**, w samym e-mailu i przez przyciski, które pokazują Gmail i Apple Mail.
- **Twój adres pocztowy** na dole każdego e-maila marketingowego, czego wymaga prawo.
- **Potwierdzanie zapisu (double opt-in)**, jeśli chcesz, żeby ludzie kliknęli link, zanim cokolwiek dostaną.
- **Wysyłka testowa do siebie** i podgląd w ciemnym motywie, zanim wyślesz do innych.
- **Personalizacja z wartością zapasową**: `{{first_name|there}}` wstawia "there", gdy nie znasz imienia.

## Czego jeszcze brakuje

- **Samodzielne usuwanie błędnych adresów.** Odbicia i skargi pokazuje twoja usługa do wysyłki, a OpenFunnel jeszcze ich stamtąd nie odczytuje.
- **Testy A/B** tematów wiadomości.
- **Biblioteka szablonów e-maili.** E-maile to tekst z nagłówkami, zdjęciami i przyciskami w kolorze twojej marki.

## Pytania i odpowiedzi

### Czy potrzebuję konta w usłudze do wysyłki e-maili?

Jeśli trzymasz stronę na ExtraOrbital i podłączysz swoją domenę, wysyłka jest od razu gotowa. W każdym innym miejscu podłączasz Amazon SES lub Resend za pomocą klucza.

### Czy moje e-maile trafią do spamu?

Nikt nie może obiecać, że nie. Wychodzą z twojej własnej domeny przez znaną usługę, z wypisaniem jednym kliknięciem. Reszta zależy od twojej listy i od tego, co piszesz.

### Czy mogę przenieść listę z Mailchimpa, systeme.io albo Kajabi?

Tak, w pliku CSV. Kto się wcześniej wypisał, pozostanie wypisany, jeśli jest to zaznaczone w pliku. Nazwy kolumn znajdziesz na stronie o [kontaktach](/features/contacts). Z [systeme.io](/compare/systeme-io) zamiast pliku wystarczy klucz, a razem z listą przechodzą też twoje kampanie.

### Czy wychodzi taniej niż platforma all-in-one?

To zależy od twojej listy. Przy 1000 kontaktów trudno przebić darmowy plan [systeme.io](/compare/systeme-io). Przy 25 000 [ClickFunnels](/compare/clickfunnels) kosztuje 197 USD miesięcznie, [Kajabi](/compare/kajabi) 249 USD, a [Kartra](/compare/kartra) 549 USD. OpenFunnel kosztuje około 50 USD, razem z hostingiem i e-mailami.
