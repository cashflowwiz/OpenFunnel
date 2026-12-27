---
source: 059da25d58
slug: email-marketing
title: Email marketing open source, sul tuo server | OpenFunnel
h1: Email marketing senza pagare per contatto.
description: Newsletter e sequenze email dal tuo server, inviate con Amazon SES, Resend o ExtraOrbital. Nessun limite di contatti, a partire da 0,10 $ ogni 1.000 email.
alt: Una sequenza email in OpenFunnel, con aperture e clic di ogni messaggio
---

La maggior parte degli strumenti di email marketing costa di più man mano che la lista cresce, anche nei mesi in cui non invii niente. OpenFunnel è gratuito e open source: colleghi un servizio email, e paghi solo le email che partono.

> - **Nessun limite di contatti**, di newsletter o di sequenze.
> - **0,10 $ ogni 1.000 email** con Amazon SES, secondo [la sua pagina dei prezzi](https://aws.amazon.com/ses/pricing/).
> - **Sequenze che si fermano quando la persona compra**: nessuno riceve un'email di vendita per qualcosa che ha già.
> - **Email e SMS nella stessa sequenza**, con gli intervalli, i giorni e gli orari che decidi tu.

## Quanto costa inviare

| Email al mese | Amazon SES | Resend |
| --- | --- | --- |
| 3.000 | 0,30 $ | Gratis, 100 al giorno al massimo |
| 50.000 | 5 $ | 20 $ |
| 100.000 | 10 $ | 65 $ |

Amazon chiede 0,10 $ ogni 1.000 email. Il piano da 20 $ di [Resend](https://resend.com/pricing) comprende 50.000 email, poi costa 0,90 $ ogni 1.000 in più. Entrambe le pagine dei prezzi sono state lette il 19 dicembre 2026.

## Newsletter

Scrivi una volta, poi invii a tutti o solo a chi ha certi tag, escludendo i tag che scegli. Prima dell'invio vedi il numero esatto di persone, e puoi farlo partire subito o a un'ora precisa. I risultati mostrano chi ha aperto, chi ha cliccato e chi si è disiscritto.

## Sequenze

Una sequenza manda i tuoi messaggi uno dopo l'altro, dal giorno in cui una persona ci entra. Si entra da un [modulo](/features/sales-funnel-builder), da un'[offerta](/features/subscriptions-payment-plans), da un'[automazione](/features/marketing-automation) o a mano.

- Ogni messaggio aspetta l'intervallo che hai impostato, poi un giorno e un orario consentiti.
- La sequenza può fermarsi a qualsiasi acquisto, o solo all'acquisto di certe offerte.
- Se aggiungi un messaggio più avanti, puoi mandarlo anche a chi era già arrivato alla fine.

## Cosa ti evita problemi

- **Disiscrizione in un clic**, nell'email e nei pulsanti che mostrano Gmail e Apple Mail.
- **Il tuo indirizzo postale** in fondo a ogni email di marketing, come richiede la legge.
- **Double opt-in**, se vuoi che la persona clicchi su un link di conferma prima di ricevere qualsiasi cosa.
- **Un invio di prova**, solo per te, e un'anteprima con il tema scuro, prima di spedire.
- **Dati personali con un testo di riserva**: `{{first_name|there}}` scrive "there" quando non conosci il nome.

## Cosa non fa ancora

- **Togliere da solo gli indirizzi che danno errore (bounce).** Il tuo servizio email mostra errori e segnalazioni di spam, ma OpenFunnel non li legge ancora.
- **Test A/B** sugli oggetti delle email.
- **Una libreria di template per le email.** Le email sono testo con titoli, immagini e pulsanti, nel colore del tuo brand.

## Domande frequenti

### Mi serve un account con un servizio email?

Se il tuo sito è ospitato su ExtraOrbital e colleghi il tuo dominio, l'invio è già configurato. Altrove, colleghi Amazon SES o Resend con una chiave.

### Le mie email finiranno nello spam?

Nessuno può garantirti di no. Partono dal tuo dominio, con un servizio conosciuto e la disiscrizione in un clic. Il resto dipende dalla tua lista e da quello che scrivi.

### Posso portare la mia lista da Mailchimp, systeme.io o Kajabi?

Sì, con un file CSV. Chi si era disiscritto resta disiscritto, se il file lo dice. La pagina sui [contatti](/features/contacts) elenca le colonne. Da [systeme.io](/compare/systeme-io), invece, incolli una chiave, e arrivano anche le tue campagne.

### Costa meno di una piattaforma all-in-one?

Dipende dalla tua lista. Con 1.000 contatti, il piano gratuito di [systeme.io](/compare/systeme-io) è difficile da battere. Con 25.000, [ClickFunnels](/compare/clickfunnels) costa 197 $ al mese, [Kajabi](/compare/kajabi) 249 $ e [Kartra](/compare/kartra) 549 $. OpenFunnel costa da 22 $ in su, hosting ed email compresi.
