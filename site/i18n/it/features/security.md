---
source: f6f61f04f1
slug: sicurezza-del-sito
title: Sicurezza: cosa protegge il tuo sito e i clienti | OpenFunnel
h1: Sei livelli di sicurezza, dalla carta al server.
description: Come OpenFunnel protegge la tua attività: carte che non passano mai dal tuo sito, accesso senza password, chiavi cifrate e un database che è solo tuo.
alt: La pagina di accesso di un sito OpenFunnel, che chiede il codice di sei cifre inviato via email
---

Nel tuo sito ci sono i dati dei tuoi clienti, i tuoi corsi e le chiavi del tuo account di pagamento. Ecco cosa li protegge, livello per livello, e cosa dipende da te.

> - **I numeri delle carte non passano mai dal tuo sito.** Li riceve Stripe, Whop o SquidLane.
> - **Non c'è nessuna password da rubare.** Si entra con un codice ricevuto via email.
> - **Ognuno vede solo quello che lo riguarda**, e il tuo server lo controlla ogni volta.
> - **Le tue chiavi sono cifrate**, e il database è solo tuo.

## Livello 1: i pagamenti

Chi compra inserisce la carta nella pagina di Stripe o di SquidLane, o nel modulo di Whop. Il tuo sito non vede mai il numero. Per i rinnovi e le offerte in un clic, conserva un riferimento che funziona solo con il tuo account di pagamento.

- **Nessuno può cambiare un prezzo.** A ogni ordine, il tuo server ricontrolla l'offerta e ricalcola lo sconto e il totale.
- **Nessuno può fingere di aver pagato.** I messaggi di Stripe, di Whop e di SquidLane sono firmati, e prima di aprire un corso il tuo sito chiede conferma direttamente a loro.
- **Nessuno paga due volte per errore.** Un doppio clic, o lo stesso messaggio arrivato due volte, conta una volta sola.

## Livello 2: l'accesso

Non c'è nessuna password da indovinare, riutilizzare o perdere. Si scrive il proprio indirizzo email e si ricevono un link e un codice di sei cifre.

- **Il codice vale una volta sola, per 15 minuti.** Dopo cinque tentativi sbagliati non funziona più, e ogni indirizzo ha dieci tentativi al giorno. Anche il link nell'email di benvenuto vale una volta sola, per tre giorni.
- **La pagina di accesso non rivela chi è registrato.** La risposta è la stessa per ogni indirizzo, conosciuto o no.
- **Le sessioni scadono da sole**, dopo 30 giorni per un membro e 7 giorni per un amministratore. Con un pulsante esci da tutti i dispositivi.
- **Un sito nuovo aspetta te.** Nessuno può prenderne possesso senza il codice di configurazione che ricevi quando lo metti online.

## Livello 3: chi vede cosa

A ogni pagina e a ogni azione, il tuo server controlla chi fa la richiesta.

- **Corsi.** Di una lezione bloccata arriva solo il titolo. Nella pagina non ci sono video o testi nascosti da scovare.
- **Amministrazione.** Le sue pagine si aprono solo per gli amministratori. A un membro rispondono "pagina non trovata".
- **Membri.** Non vedono mai l'indirizzo email degli altri. Un post con un link, un video o un file aspetta la tua approvazione, e nei commenti non si possono mettere link.
- **App di IA.** Se attivi MCP, un membro può lasciare che un'app legga i suoi corsi, e nient'altro. L'app perde l'accesso quando lo perde lui, e puoi toglierlo a un membro o a tutti.
- **Affiliati.** Vedono le loro vendite e le loro commissioni, non chi ha comprato.

## Livello 4: le tue chiavi

Le chiavi che incolli, di Stripe, Whop, SquidLane, Twilio o systeme.io, vengono cifrate prima di essere salvate.

- **Quello che le apre non è nel database.** Resta nelle impostazioni del tuo server, quindi in una copia rubata del database le tue chiavi restano illeggibili.
- **Non vengono più mostrate**, nemmeno a te. Lo schermo dice solo che la chiave c'è.
- **Basta una chiave limitata.** Stripe ti permette di crearne una con i soli permessi necessari. La [guida alla configurazione](https://github.com/goulagglobal/OpenFunnel#6-connect-your-services) li elenca.

## Livello 5: gli attacchi alle tue pagine

Le tue pagine viaggiano cifrate (HTTPS), e ognuno degli attacchi più comuni trova un ostacolo.

- **Il codice inserito di nascosto in una pagina non viene eseguito.** Il browser esegue solo gli script con un contrassegno generato a caso a ogni visita.
- **Il testo resta testo.** Quello che scrivono visitatori e membri non viene mai trattato come codice, e i file che inviano non possono eseguire niente.
- **Nessuno può inserire il tuo sito nel proprio** per far cliccare le persone con l'inganno.
- **I bot vengono frenati.** C'è un limite ai tentativi per accessi, moduli di iscrizione, ordini, codici sconto, commenti e messaggi.
- **I pixel pubblicitari restano fuori dalle pagine più delicate.** Quelli di Google, Meta e TikTok non si caricano nelle pagine di accesso, di invito e di disiscrizione, perché il loro indirizzo può essere un link privato. Nell'area membri invece si caricano.

## Livello 6: il tuo hosting

OpenFunnel non è un servizio condiviso. Il tuo sito gira sul tuo account, con un database tutto suo.

- **Dentro c'è solo la tua attività.** Un'intrusione altrove non tocca i tuoi clienti.
- **Noi non possiamo entrare.** Non esiste un account OpenFunnel, e il tuo sito non ci invia niente.
- **Chiunque può controllare.** Il [codice è pubblico](https://github.com/goulagglobal/OpenFunnel), come i test automatici su pagamenti e accessi.

## Cosa dipende da te

- **La tua casella email.** Chi legge le tue email può entrare nel tuo sito. Attiva la verifica in due passaggi sulla casella, e anche sul tuo account di hosting.
- **Il tuo codice di configurazione.** Finché il tuo sito non può inviare email, quel codice e il tuo indirizzo email bastano per entrare come amministratore. Tienilo per te.
- **Gli aggiornamenti.** Una correzione arriva sul tuo sito quando lo aggiorni, dalla [pagina di avvio](/launch#update). Contenuti e membri restano al loro posto.
- **I backup.** ExtraOrbital li fa con il piano a pagamento, non con quello gratuito. Su un server tuo, li imposti tu.
- **Il tuo team.** Ogni amministratore può modificare tutto, quindi aggiungi solo persone di cui ti fidi.

## Cosa non fa ancora

- **Ruoli per il tuo team**, con solo una parte dei permessi.
- **Una seconda verifica all'accesso**, per esempio con un'app di autenticazione.
- **Un banner dei cookie** per i tuoi pixel pubblicitari.
- **Un controllo esterno.** Nessuna società ha verificato il codice, e non c'è nessuna certificazione.

## Domande frequenti

### Cosa troverebbe un ladro in una copia del mio database?

Nomi, recapiti, ordini, messaggi e il testo dei tuoi corsi. Nessun numero di carta, nessuna password e nessun modo di leggere le tue chiavi.

### Un software open source è meno sicuro?

Chiunque può leggere il codice: chi cerca le falle, e chi le corregge. Quello che conta è usare l'ultima versione, quindi aggiorna il tuo sito quando ne esce una nuova. L'[elenco delle novità](/#updates) dice cosa è cambiato.

### Mi aiuta con il GDPR?

Conserva la prova di ogni consenso, mette un link di disiscrizione nelle tue email, esporta i tuoi contatti e ti permette di cancellare un contatto che lo chiede. L'account di un membro non si può ancora cancellare dal pannello di amministrazione. L'informativa sulla privacy la scrivi tu, e se usi i pixel pubblicitari sei tu a chiedere il consenso.

### Cosa fa la pagina di avvio con il mio account ExtraOrbital?

Crea il tuo sito o lo aggiorna, e nient'altro. L'accesso che dai dura al massimo un'ora. Noi non lo conserviamo: resta cifrato nel tuo browser, e viene cancellato appena il tuo sito è online.
