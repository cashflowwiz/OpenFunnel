---
source: 059da25d58
slug: emailing
title: Logiciel d'emailing open source, hébergé chez vous | OpenFunnel
h1: L'emailing sans prix par contact.
description: Envois groupés et séquences depuis votre propre serveur, par Amazon SES, Resend ou ExtraOrbital. Aucune limite de contacts, à partir de 0,10 $ les 1 000 e-mails.
alt: Une séquence d'e-mails dans OpenFunnel, avec les ouvertures et les clics de chaque message
---

La plupart des outils d'emailing coûtent plus cher à mesure que votre liste grandit, même un mois où vous n'envoyez rien. OpenFunnel est gratuit et open source : vous branchez un service d'e-mail, et vous ne payez que les e-mails qui partent.

> - **Aucune limite** de contacts, d'envois groupés ni de séquences.
> - **0,10 $ les 1 000 e-mails** avec Amazon SES, d'après [sa page de prix](https://aws.amazon.com/ses/pricing/).
> - **Des séquences qui s'arrêtent à l'achat** : personne ne reçoit un e-mail de vente pour ce qu'il a déjà.
> - **E-mails et SMS dans la même séquence**, avec vos délais, vos jours et vos heures.

## Ce que coûte l'envoi

| E-mails par mois | Amazon SES | Resend |
| --- | --- | --- |
| 3 000 | 0,30 $ | Gratuit, 100 par jour au plus |
| 50 000 | 5 $ | 20 $ |
| 100 000 | 10 $ | 65 $ |

Amazon prend 0,10 $ les 1 000 e-mails. La formule à 20 $ de [Resend](https://resend.com/pricing) comprend 50 000 e-mails, puis 0,90 $ par tranche de 1 000 en plus. Les deux pages de prix ont été lues le 19 décembre 2026.

## Les envois groupés

Écrivez une fois, puis envoyez à tout le monde ou à ceux qui ont certains tags, en écartant les tags que vous choisissez. Vous voyez le nombre exact de destinataires avant l'envoi, qui part tout de suite ou à l'heure prévue. Les résultats montrent qui a ouvert, qui a cliqué et qui s'est désinscrit.

## Les séquences

Une séquence envoie vos messages l'un après l'autre, à partir du jour où quelqu'un y entre. On y entre par un [formulaire](/features/sales-funnel-builder), une [offre](/features/subscriptions-payment-plans), une [automatisation](/features/marketing-automation), ou à la main.

- Chaque message attend le délai que vous fixez, puis un jour et une heure autorisés.
- La séquence peut s'arrêter à n'importe quel achat, ou à l'achat de certaines offres.
- Ajoutez un message plus tard, et vous pouvez l'envoyer à ceux qui étaient déjà arrivés au bout.

## Ce qui vous évite des ennuis

- **La désinscription en un clic**, dans l'e-mail et dans les boutons que montrent Gmail et Apple Mail.
- **Votre adresse postale** en bas de chaque e-mail marketing, comme la loi l'exige.
- **Des inscriptions confirmées**, si vous voulez que les gens cliquent sur un lien avant de recevoir quoi que ce soit.
- **Un essai envoyé à vous-même**, et un aperçu en mode sombre, avant d'envoyer.
- **Des informations personnelles avec un mot de secours** : `{{first_name|there}}` écrit "there" quand vous ne connaissez pas le prénom.

## Ce qu'il ne fait pas encore

- **Retirer tout seul les adresses en erreur.** Votre service d'e-mail montre les erreurs et les plaintes, et OpenFunnel ne les relit pas encore.
- **Des tests A/B** sur les objets.
- **Une bibliothèque de modèles d'e-mails.** Les e-mails sont du texte avec des titres, des images et des boutons, à la couleur de votre marque.

## Questions

### Faut-il un compte chez un service d'e-mail ?

Si vous êtes hébergé sur ExtraOrbital et que vous y branchez votre domaine, l'envoi est réglé pour vous. Ailleurs, vous branchez Amazon SES ou Resend avec une clé.

### Est-ce que mes e-mails vont arriver dans les spams ?

Personne ne peut promettre le contraire. Ils partent de votre propre domaine par un service connu, avec la désinscription en un clic. Le reste dépend de votre liste et de ce que vous écrivez.

### Est-ce que je peux apporter ma liste de Mailchimp, systeme.io ou Kajabi ?

Oui, avec un fichier CSV. Ceux qui s'étaient désinscrits le restent, si le fichier le dit. La page sur les [contacts](/features/contacts) liste les colonnes. Depuis [systeme.io](/compare/systeme-io), une clé à coller suffit, et vos campagnes suivent aussi.

### Est-ce moins cher qu'une plateforme tout-en-un ?

Tout dépend de votre liste. Avec 1 000 contacts, l'offre gratuite de [systeme.io](/compare/systeme-io) est difficile à battre. Avec 25 000, [ClickFunnels](/compare/clickfunnels) coûte 197 $ par mois, [Kajabi](/compare/kajabi) 249 $ et [Kartra](/compare/kartra) 549 $. OpenFunnel coûte à partir de 22 $, hébergement et e-mails compris.
