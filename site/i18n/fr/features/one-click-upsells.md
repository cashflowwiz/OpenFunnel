---
source: 4dfbef1117
slug: upsell-en-un-clic
title: Upsell en un clic, gratuit et open source | OpenFunnel
h1: Des upsells en un clic, sur votre propre site.
description: Proposez une offre de plus juste après le paiement. L'acheteur accepte en un clic, avec la carte qui vient de servir. Gratuit, open source, par Stripe ou Whop.
alt: Une commande OpenFunnel avec le produit, son order bump et l'upsell
---

Juste après le paiement, proposez une offre de plus. L'acheteur clique une fois et la carte qui vient de servir est débitée, sans rien remplir à nouveau. S'il refuse, vous pouvez lui montrer une offre plus petite.

> - **Un seul clic**, sur la carte de la commande.
> - **Avec Stripe comme avec Whop**, pour un paiement unique, un abonnement ou un paiement en plusieurs fois.
> - **Le oui et le non mènent à des pages différentes** : un refus peut ouvrir un downsell.
> - **Jamais débité deux fois**, même si l'acheteur double-clique, recharge la page ou revient en arrière.

## Comment ça marche

1. L'acheteur paie sur la [page de paiement](/features/checkout-order-bumps). Le formulaire lui dit que sa carte est gardée pour les offres suivantes, et que rien de plus n'est débité sans son accord.
2. La page d'upsell s'ouvre, avec votre texte, votre vidéo et un compte à rebours si vous en voulez un. Vous la construisez dans l'[éditeur de pages](/features/landing-page-builder).
3. Il clique sur "oui" : la carte est débitée et la page suivante s'ouvre. Il clique sur "non" : il voit votre downsell, ou la page de remerciement.
4. À la fin, un seul reçu liste toute la commande.

Si l'acheteur ferme la page en route, le reçu part 15 minutes après son dernier achat.

## Quand la banque veut vérifier

Certaines banques, surtout en Europe, demandent à l'acheteur de confirmer le paiement. La page affiche alors l'étape de la banque, puis revient au tunnel. Vous ne perdez pas la vente, et l'acheteur n'est pas débité deux fois.

## Ce que vous décidez

- Le texte des deux boutons, et où mène chaque réponse.
- Le temps pendant lequel l'offre reste ouverte après la commande : 15 minutes, 30 minutes, 1 heure, 3 heures ou 24 heures.
- L'offre elle-même, avec son prix, ce qu'elle ouvre et sa propre [commission d'affiliation](/features/affiliate-program).

## Relancer après un "non"

Un refus est noté sur la fiche du [contact](/features/contacts). Une [automatisation](/features/marketing-automation) peut partir de là, et il y en a une toute prête : "Follow-up on a declined upsell".

## Questions

### Combien d'upsells est-ce que je peux enchaîner ?

Autant que vous voulez. Chacun est une étape du tunnel, et vous choisissez ce qui vient après un oui et après un non.

### Un upsell peut-il être un abonnement ?

Oui, ou un paiement en plusieurs fois. Il suit ses propres échéances, à part du reste de la commande.

### Et si la carte est refusée ?

L'acheteur voit pourquoi, et peut utiliser une autre carte sans recommencer sa commande.

### Est-ce vraiment gratuit ?

Le logiciel, oui. Stripe ou Whop prend ses frais habituels sur le paiement, comme sur tous les autres. Sur les plateformes payantes, tout dépend de la formule : les upsells commencent à 199 $ par mois chez [SamCart](/compare/samcart), et l'offre gratuite de [systeme.io](/compare/systeme-io) en permet un seul.
