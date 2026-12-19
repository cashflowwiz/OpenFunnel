---
source: 17f7084f1d
slug: sms-marketing
title: SMS marketing avec votre propre compte Twilio | OpenFunnel
h1: Le SMS marketing sur votre propre compte Twilio.
description: Envoyez des SMS depuis votre numéro Twilio, seuls ou dans vos séquences d'e-mails. Boîte de réception, STOP géré et heures d'envoi par pays. Open source.
alt: Une conversation par SMS avec un client dans OpenFunnel
---

Branchez votre numéro Twilio, et OpenFunnel envoie vos SMS avec : à tout un groupe, au milieu d'une séquence d'e-mails, ou depuis une automatisation. Twilio vous facture directement, et OpenFunnel n'ajoute rien.

> - **Le prix de Twilio** : 0,0083 $ par SMS envoyé aux États-Unis, plus les frais de l'opérateur, d'après [sa page de prix](https://www.twilio.com/en-us/sms/pricing/us) le 19 décembre 2026.
> - **Une vraie boîte de réception** : les réponses arrivent dans OpenFunnel, et vous répondez de là.
> - **STOP, START et HELP gérés**, en anglais et en français.
> - **Personne n'est réveillé** : les SMS partent aux heures que vous autorisez, à l'heure du destinataire.

## Où utiliser les SMS

- **Un envoi groupé**, à tous ceux qui ont accepté les SMS ou à certains tags.
- **Une séquence**, entre deux e-mails : un e-mail le lundi, un SMS le jeudi.
- **Une [automatisation](/features/marketing-automation)** : un SMS une heure après une inscription, ou quand un paiement échoue.

Avant d'envoyer, vous voyez combien de personnes le recevront et combien de SMS compte chaque message. Un emoji ou un accent peut faire passer un message d'un SMS à deux, et doubler son prix.

## Les heures d'envoi par pays

| Qui le reçoit | Jours | Heures, chez le destinataire |
| --- | --- | --- |
| États-Unis | Tous les jours | De 8 h à 21 h |
| France | Du lundi au samedi, jamais un jour férié | De 8 h à 21 h 30 |
| Partout ailleurs | Du lundi au samedi | De 9 h à 20 h |

Ce sont les règles de départ. Vous pouvez les changer et ajouter un pays. Un SMS écrit en dehors de ces heures attend l'ouverture suivante.

## L'accord, avec sa preuve

Les gens donnent leur accord dans un [formulaire](/features/landing-page-builder), à côté du champ téléphone, avec le texte que vous avez écrit. OpenFunnel garde ce texte, la page et la date. Quelqu'un qui répond STOP ne reçoit plus rien, jusqu'à ce qu'il envoie START.

## Ce qu'il ne fait pas

- **Vous déclarer auprès des opérateurs.** Aux États-Unis, une entreprise doit déclarer sa marque et sa campagne avant d'envoyer des SMS. Ça se fait dans Twilio.
- **Des images.** Du texte seulement, pour l'instant.
- **WhatsApp.**

## Questions

### Est-ce que je peux utiliser un autre prestataire que Twilio ?

Pas encore. Twilio est le seul branché.

### Dans quels pays est-ce que je peux envoyer des SMS ?

Ceux que votre compte et votre numéro Twilio permettent. Les prix et les règles changent beaucoup d'un pays à l'autre : regardez-les d'abord dans Twilio.

### Est-ce que les gens peuvent répondre ?

Oui, si votre numéro peut recevoir des SMS. Leur message ouvre une conversation dans OpenFunnel et s'affiche sur la fiche du [contact](/features/contacts). Un expéditeur qui n'est qu'un nom ne peut pas recevoir de réponse.

### Comment les autres plateformes facturent-elles les SMS ?

ClickFunnels passe aussi par votre compte Twilio. HighLevel facture chaque SMS en plus de sa formule, et SamCart a besoin d'un autre outil. La [comparaison avec HighLevel](/compare/gohighlevel) donne le détail.
