---
source: 17f7084f1d
slug: sms-marketing
title: SMS marketing con il tuo account Twilio | OpenFunnel
h1: SMS marketing con il tuo account Twilio.
description: Invia SMS dal tuo numero Twilio, da soli o dentro le sequenze email. Casella per le risposte, gestione dello STOP e orari di invio per ogni paese. Open source.
alt: Una conversazione via SMS con un cliente in OpenFunnel
---

Colleghi il tuo numero Twilio, e OpenFunnel lo usa per inviare i tuoi SMS: a un intero gruppo, dentro una sequenza email o da un'automazione. Paghi direttamente Twilio, e OpenFunnel non aggiunge niente.

> - **Il prezzo di Twilio**: 0,0083 $ per un SMS inviato negli Stati Uniti, più la tariffa dell'operatore, secondo [la sua pagina dei prezzi](https://www.twilio.com/en-us/sms/pricing/us) il 19 dicembre 2026.
> - **SMS nei due sensi**: le risposte arrivano in una casella di OpenFunnel, e da lì puoi rispondere.
> - **Gestione di STOP, START e HELP**, in inglese e in francese.
> - **Nessuno viene svegliato**: gli SMS partono negli orari che consenti tu, all'ora locale di chi li riceve.

## Dove puoi usare gli SMS

- **Un invio di gruppo**, a tutti quelli che hanno accettato gli SMS o solo a certi tag.
- **Una sequenza**, tra due email: un'email il lunedì, un SMS il giovedì.
- **Un'[automazione](/features/marketing-automation)**: un SMS un'ora dopo un'iscrizione, o quando un pagamento non riesce.

Prima di inviare, vedi quante persone riceveranno il messaggio e per quanti SMS conta. Un'emoji o un accento possono trasformare un SMS in due, e raddoppiare il prezzo.

## Orari di invio per paese

| Chi lo riceve | Giorni | Orari, all'ora locale |
| --- | --- | --- |
| Stati Uniti | Tutti i giorni | Dalle 8 alle 21 |
| Francia | Dal lunedì al sabato, mai nei giorni festivi | Dalle 8 alle 21:30 |
| Tutti gli altri paesi | Dal lunedì al sabato | Dalle 9 alle 20 |

Queste sono le regole di partenza. Puoi cambiarle e aggiungere un paese. Un SMS scritto fuori da questi orari aspetta la prima fascia utile.

## Il consenso, con la prova

Le persone danno il consenso in un [modulo](/features/landing-page-builder), accanto al campo del telefono, con il testo che hai scritto tu. OpenFunnel conserva quel testo, la pagina e la data. Chi risponde STOP non riceve più niente, finché non scrive START.

## Cosa non fa

- **Registrarti presso gli operatori.** Negli Stati Uniti le aziende devono registrare il loro brand e la loro campagna prima di inviare SMS. Lo fai in Twilio.
- **Immagini.** Per ora solo testo.
- **WhatsApp.**

## Domande frequenti

### Posso usare un servizio diverso da Twilio?

Non ancora. Twilio è l'unico collegato.

### In quali paesi posso inviare SMS?

In quelli consentiti dal tuo account e dal tuo numero Twilio. Prezzi e regole cambiano molto da un paese all'altro, quindi controllali prima in Twilio.

### Le persone possono rispondere?

Sì, se il tuo numero può ricevere SMS. Il messaggio apre una conversazione in OpenFunnel e compare sulla scheda del [contatto](/features/contacts). Un mittente che è solo un nome non può ricevere risposte.

### Come fanno pagare gli SMS le altre piattaforme?

Anche ClickFunnels passa dal tuo account Twilio. HighLevel fa pagare ogni SMS oltre al piano, e SamCart ha bisogno di un altro strumento. Il [confronto con HighLevel](/compare/gohighlevel) entra nei dettagli.
