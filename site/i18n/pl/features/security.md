---
source: f6f61f04f1
slug: bezpieczenstwo-strony
title: Bezpieczeństwo strony i danych klientów | OpenFunnel
h1: Sześć poziomów zabezpieczeń, od karty po serwer.
description: Jak OpenFunnel chroni twój biznes: numery kart nie trafiają na twoją stronę, logowanie bez hasła, zaszyfrowane klucze i baza danych, która należy tylko do ciebie.
alt: Strona logowania w OpenFunnelu z polem na sześciocyfrowy kod wysłany e-mailem
---

Na twojej stronie są dane klientów, kursy i klucze do twojego konta płatniczego. Zobacz, co je chroni, poziom po poziomie, i co zależy już od ciebie.

> - **Numery kart nigdy nie trafiają na twoją stronę.** Przyjmuje je Stripe, Whop lub SquidLane.
> - **Nie ma haseł do wykradzenia.** Do logowania służy kod wysłany e-mailem.
> - **Każdy widzi tylko to, co do niego należy**, a twój serwer sprawdza to za każdym razem.
> - **Twoje klucze są zaszyfrowane**, a baza danych należy tylko do ciebie.

## Poziom 1: płatności

Klient wpisuje dane karty na stronie Stripe lub SquidLane albo w formularzu Whop. Twoja strona nigdy nie widzi numeru karty. Na potrzeby odnowień i ofert przyjmowanych jednym kliknięciem zachowuje identyfikator, który działa tylko z twoim własnym kontem.

- **Nikt nie podmieni ceny.** Przy każdym zamówieniu twój serwer od nowa ustala ofertę, rabat i kwotę do zapłaty.
- **Nikt nie podrobi płatności.** Powiadomienia ze Stripe, Whop i SquidLane są podpisane, a twoja strona, zanim otworzy kurs, sprawdza płatność bezpośrednio u nich.
- **Nikt nie zapłaci dwa razy przez pomyłkę.** Podwójne kliknięcie albo to samo powiadomienie wysłane dwa razy liczy się tylko raz.

## Poziom 2: logowanie

Nie ma hasła, więc nie da się go odgadnąć, zgubić ani użyć w kilku miejscach. Wystarczy wpisać adres e-mail, a przyjdzie na niego link i sześciocyfrowy kod.

- **Kod działa tylko raz, przez 15 minut.** Po pięciu błędnych próbach traci ważność, a na jeden adres przypada najwyżej dziesięć prób dziennie. Link w e-mailu powitalnym też działa tylko raz, przez trzy dni.
- **Strona logowania nie zdradza, kto ma konto.** Na każdy adres, znany czy nie, odpowiada tak samo.
- **Sesje wygasają same**, po 30 dniach u członków i po 7 dniach u administratorów. Jednym przyciskiem wylogujesz się ze wszystkich urządzeń.
- **Nowa strona czeka na ciebie.** Nikt jej nie przejmie bez kodu instalacyjnego, który dostajesz przy uruchomieniu.

## Poziom 3: kto co widzi

Na każdej podstronie i przy każdej czynności twój serwer sprawdza, z kim ma do czynienia.

- **Kursy.** Zablokowana lekcja wysyła tylko swój tytuł. Na stronie nie ma ukrytego filmu ani tekstu, który dałoby się z niej wyciągnąć.
- **Panel administratora.** Otworzy go tylko administrator, a członek zobaczy w tym miejscu "nie znaleziono strony".
- **Członkowie.** Nigdy nie widzą nawzajem swoich adresów e-mail. Post z linkiem, filmem lub plikiem czeka na twoją zgodę, a komentarze nie mogą zawierać linków.
- **Aplikacje AI.** Jeśli włączysz MCP, członek może pozwolić aplikacji czytać swoje kursy i nic więcej. Aplikacja traci dostęp razem z nim, a ty możesz ją odciąć jednej osobie albo wszystkim.
- **Partnerzy.** Widzą swoją sprzedaż i swoje prowizje, ale nie to, kto kupił.

## Poziom 4: twoje klucze

Klucze ze Stripe, Whop, SquidLane, Twilio lub systeme.io, które wklejasz, są szyfrowane, zanim zostaną zapisane.

- **Tego, co je otwiera, nie ma w bazie danych.** Zostaje w ustawieniach twojego serwera, więc ze skradzionej kopii bazy nie da się odczytać twoich kluczy.
- **Już nigdy się nie wyświetlają**, nawet tobie. Na ekranie widać tylko, że klucz jest zapisany.
- **Wystarczy klucz z ograniczonymi uprawnieniami.** W Stripe utworzysz taki, który ma tylko te potrzebne. Ich listę znajdziesz w [instrukcji konfiguracji](https://github.com/goulagglobal/OpenFunnel#6-connect-your-services).

## Poziom 5: ataki na twoje strony

Twoje strony są przesyłane w postaci zaszyfrowanej (HTTPS), a każdy z typowych ataków trafia na przeszkodę.

- **Kod podrzucony na stronę nie zadziała.** Przeglądarka uruchamia tylko skrypty ze znacznikiem losowanym przy każdej wizycie.
- **Tekst pozostaje tekstem.** To, co piszą odwiedzający i członkowie, nigdy nie jest traktowane jak kod, a przesłane przez nich pliki niczego nie uruchomią.
- **Nikt nie wstawi twojej strony do swojej**, żeby podstępem skłonić ludzi do kliknięcia.
- **Boty trafiają na limit.** Liczba prób jest ograniczona przy logowaniu, formularzach zapisu, zamówieniach, kodach rabatowych, komentarzach i wiadomościach.
- **Piksele reklamowe nie mają wstępu na wrażliwe strony.** Te od Google, Mety i TikToka nie ładują się na stronach logowania, zaproszenia i wypisania się z listy, bo ich adres może być prywatnym linkiem. W strefie kursanta natomiast się ładują.

## Poziom 6: twój własny hosting

OpenFunnel nie jest wspólnym serwisem dla wielu firm. Twoja strona działa na twoim własnym koncie i ma własną bazę danych.

- **Nie dzielisz jej z żadną inną firmą.** Włamanie do kogoś innego nie dotknie twoich klientów.
- **My też nie mamy do niej dostępu.** Nie zakładasz u nas konta, a twoja strona nic nam nie wysyła.
- **Każdy może to sprawdzić.** [Kod jest publiczny](https://github.com/goulagglobal/OpenFunnel), razem z automatycznymi testami płatności i dostępów.

## Co zależy od ciebie

- **Twoja skrzynka e-mail.** Kto czyta twoją pocztę, może zalogować się na twoją stronę. Włącz weryfikację dwuetapową w poczcie i na koncie hostingu.
- **Twój kod instalacyjny.** Dopóki twoja strona nie może wysyłać e-maili, ten kod i twój adres e-mail wystarczą, żeby zalogować się jako administrator. Zachowaj go dla siebie.
- **Aktualizacje.** Poprawka trafia na twoją stronę dopiero wtedy, gdy zaktualizujesz ją w [kreatorze uruchomienia](/launch#update). Treści i członkowie zostają.
- **Kopie zapasowe.** ExtraOrbital robi je w płatnym planie, w darmowym nie. Na własnym serwerze ustawiasz je samodzielnie.
- **Twój zespół.** Każdy administrator może zmienić wszystko, więc dodawaj tylko osoby, którym ufasz.

## Czego jeszcze brakuje

- **Role dla twojego zespołu**, tylko z częścią uprawnień.
- **Drugi krok przy logowaniu**, na przykład aplikacja uwierzytelniająca.
- **Baner cookies** dla twoich pikseli reklamowych.
- **Zewnętrzny audyt.** Kodu nie sprawdzała żadna firma i nie ma on żadnego certyfikatu.

## Pytania i odpowiedzi

### Co złodziej znalazłby w kopii mojej bazy danych?

Imiona i nazwiska, dane kontaktowe, zamówienia, wiadomości i teksty twoich kursów. Nie znalazłby numerów kart, haseł ani sposobu na odczytanie twoich kluczy.

### Czy program open source jest mniej bezpieczny?

Kod może czytać każdy: i ten, kto szuka luk, i ten, kto je łata. Najważniejsze, żeby mieć najnowszą wersję, więc gdy wychodzi nowa, zaktualizuj stronę. [Lista nowości](/#updates) mówi, co się zmieniło.

### Czy OpenFunnel pomaga z RODO?

Przechowuje dowód każdej zgody, dodaje do e-maili link do wypisania się, eksportuje kontakty i pozwala usunąć kontakt osoby, która o to poprosi. Konta członka nie można jeszcze usunąć w panelu administratora. Napisanie polityki prywatności należy do ciebie, podobnie jak zbieranie zgód, jeśli używasz pikseli reklamowych.

### Co kreator uruchomienia robi z moim kontem ExtraOrbital?

Tworzy twoją stronę albo ją aktualizuje i nic poza tym. Dostęp, na który zezwalasz, trwa najwyżej godzinę. Nie przechowujemy go: pozostaje zaszyfrowany w twojej własnej przeglądarce i jest kasowany, gdy tylko twoja strona znajdzie się w sieci.
