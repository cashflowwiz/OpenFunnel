---
source: 7c0d0f5ae1
slug: paiements-stripe-whop
title: Vendre avec votre propre compte Stripe ou Whop | OpenFunnel
h1: Votre compte Stripe ou Whop, sans commission en plus.
description: Branchez votre compte Stripe ou Whop : l'argent arrive directement chez vous. Remboursements, litiges et paiements refusés sont gérés, et les accès suivent.
alt: Le tableau de bord d'OpenFunnel, avec chiffre d'affaires, commandes et abonnements
---

OpenFunnel ne garde jamais votre argent. Vous branchez votre propre compte Stripe ou Whop, les acheteurs y paient, et le logiciel ne prend rien sur vos ventes.

> - **L'argent arrive directement sur votre compte**, au rythme prévu avec Stripe ou Whop.
> - **0 % en plus**, sur chaque vente et chaque renouvellement.
> - **Remboursements, litiges et cartes refusées sont gérés**, et l'accès à vos formations suit.
> - **Essayez tout d'abord** avec les cartes de test intégrées, avant de brancher un compte.

## Lequel choisir

| | Stripe | Whop |
| --- | --- | --- |
| Frais sur une carte américaine | 2,9 % + 0,30 $ | 2,7 % + 0,30 $ |
| En plus sur les abonnements | 0,7 % | 0,5 % avec la facturation de Whop, dont OpenFunnel n'a pas besoin |
| Où se tape la carte | Sur la page de paiement de Stripe | Sur votre propre site |
| Upsells en un clic | Oui | Oui |
| Nouvelles tentatives sur une carte refusée | Selon le calendrier réglé dans Stripe | Après 1, 3, 5 et 7 jours |

Frais lus sur les pages de prix de [Stripe](https://stripe.com/pricing) et de [Whop](https://docs.whop.com/fees) le 19 décembre 2026.

## SquidLane, pour les paiements uniques

Vous pouvez aussi brancher SquidLane. L'acheteur paie sur sa page, en euros, en dollars ou en livres, à partir de 3, order bumps compris. Une offre en un clic rouvre cette page avec la carte qui vient de servir, et la banque peut demander une confirmation.

Les abonnements, les essais gratuits et les paiements en plusieurs fois de vos tunnels demandent Stripe ou Whop. Un abonnement vendu directement sur SquidLane peut quand même ouvrir une [formation](/features/online-courses).

## Ce qui est géré pour vous

- **Les remboursements.** Remboursez tout ou partie d'une commande depuis OpenFunnel, ou depuis Stripe ou Whop. La commande, l'accès et la [commission d'affiliation](/features/affiliate-program) suivent dans tous les cas.
- **Les litiges.** L'accès se ferme quand un litige s'ouvre. Il revient si vous gagnez. Si vous perdez, le paiement compte comme remboursé et l'abonnement s'arrête. En attendant la décision de la banque, les paiements suivants sont encore prélevés, sauf si vous arrêtez l'abonnement.
- **Les paiements refusés.** Le client reçoit un lien pour changer sa carte, et le paiement est retenté.
- **Les messages en retard.** Stripe et Whop envoient parfois le même message deux fois, ou dans le désordre. Rien n'est compté ni ouvert en double.

## Où vont vos clés

Les clés que vous collez sont chiffrées dans votre propre base de données. Les numéros de carte n'arrivent jamais sur votre serveur : l'acheteur les tape sur la page de Stripe ou dans le formulaire de Whop. Chaque message de Stripe ou de Whop est vérifié avant de changer quoi que ce soit.

## Vous vendez déjà avec Stripe ?

Entrez l'identifiant du produit ou du prix Stripe dans une formation : les abonnements déjà actifs sur votre compte ouvrent cette [formation](/features/online-courses) dès leur prochain paiement. Pour faire entrer les gens plus tôt, envoyez-leur un lien d'invitation. Les clients se connectent avec l'e-mail qui a servi à payer.

## Ce qu'il ne fait pas encore

- **PayPal.**
- **La TVA et les taxes de vente**, ni les factures au nom de votre entreprise.

## Questions

### OpenFunnel prend-il une commission ?

Non, et il n'existe pas de version payante qui en prendrait une. Certaines plateformes le font sur leurs petites formules : 5 % chez [Podia](/compare/podia), 7,5 % chez [Teachable](/compare/teachable), 10 % chez [Skool](/compare/skool).

### Est-ce que je peux passer de l'un à l'autre ?

Oui, dans *Sales*, puis *Payments*. Les nouvelles commandes vont au compte que vous choisissez, et une commande déjà payée reste chez celui qui l'a encaissée : les remboursements et les renouvellements continuent de marcher.

### Y a-t-il d'autres prestataires de paiement ?

SquidLane, pour les paiements uniques. Le code décrit dans un seul fichier ce qu'un prestataire doit savoir faire : un développeur peut en ajouter un autre.

### Mon argent passe-t-il par vous à un moment ?

Non. Il n'y a aucun compte OpenFunnel au milieu. Vous installez le logiciel sur votre propre hébergement, et il parle à Stripe ou à Whop avec vos clés.
