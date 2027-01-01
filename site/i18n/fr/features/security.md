---
source: f6f61f04f1
slug: securite
title: Sécurité : ce qui protège votre site et vos clients | OpenFunnel
h1: Six niveaux de sécurité, de la carte au serveur.
description: Comment OpenFunnel protège votre activité : des cartes qui n'arrivent jamais sur votre site, une connexion sans mot de passe, des clés chiffrées, une base à vous.
alt: La page de connexion d'un site OpenFunnel, qui demande le code à six chiffres reçu par e-mail
---

Votre site contient les coordonnées de vos clients, vos formations et les clés de votre compte de paiement. Voici ce qui les protège, niveau par niveau, et ce qui reste entre vos mains.

> - **Les numéros de carte n'arrivent jamais sur votre site.** C'est Stripe, Whop ou SquidLane qui les prend.
> - **Il n'y a aucun mot de passe à voler.** On se connecte avec un code reçu par e-mail.
> - **Chacun ne voit que ce qui est à lui**, et votre serveur le vérifie à chaque fois.
> - **Vos clés sont chiffrées**, et votre base de données n'appartient qu'à vous.

## Niveau 1 : les paiements

L'acheteur tape sa carte sur la page de Stripe ou de SquidLane, ou dans le formulaire de Whop. Votre site ne voit jamais le numéro. Pour les renouvellements et les offres en un clic, il garde une référence qui ne marche qu'avec votre propre compte.

- **Personne ne peut changer un prix.** À chaque commande, votre serveur recalcule l'offre, la remise et le total.
- **Personne ne peut simuler un paiement.** Les messages de Stripe, de Whop et de SquidLane sont signés, et votre site les interroge directement avant d'ouvrir une formation.
- **Personne ne paie deux fois par erreur.** Un double clic, ou le même message reçu deux fois, ne compte qu'une fois.

## Niveau 2 : la connexion

Il n'y a pas de mot de passe à deviner, à réutiliser ou à perdre. On tape son adresse e-mail, et on reçoit un lien et un code à six chiffres.

- **Le code sert une seule fois, pendant 15 minutes.** Il s'arrête après cinq erreurs, et une adresse a droit à dix essais par jour. Le lien de l'e-mail de bienvenue ne sert qu'une fois lui aussi, pendant trois jours.
- **La page de connexion ne trahit personne.** Elle répond la même chose à toutes les adresses, connues ou non.
- **Les sessions se ferment seules**, après 30 jours pour un membre et 7 jours pour un administrateur. Un bouton vous déconnecte de tous vos appareils.
- **Un site neuf vous attend.** Personne ne peut en prendre possession sans le code d'installation reçu au lancement.

## Niveau 3 : qui voit quoi

Pour chaque page et chaque action, votre serveur vérifie qui demande.

- **Les formations.** Une leçon fermée n'envoie que son titre. Aucune vidéo ni aucun texte n'est caché dans la page.
- **L'administration.** Ses pages ne s'ouvrent que pour un administrateur. À un membre, elles répondent "introuvable".
- **Les membres.** Ils ne voient jamais l'adresse e-mail des autres. Une publication avec un lien, une vidéo ou un fichier attend votre accord, et les commentaires n'acceptent pas de lien.
- **Les applications d'IA.** Si vous ouvrez le MCP, un membre peut laisser une application lire ses formations, et rien d'autre. Elle perd l'accès en même temps que lui, et vous pouvez la couper pour un membre ou pour tous.
- **Les affiliés.** Ils voient leurs ventes et leurs commissions, pas qui a acheté.

## Niveau 4 : vos clés

Les clés que vous collez, de Stripe, Whop, SquidLane, Twilio ou systeme.io, sont chiffrées avant d'être enregistrées.

- **Ce qui les ouvre n'est pas dans la base de données.** C'est rangé dans les réglages de votre serveur : une copie volée de la base ne permet pas de lire vos clés.
- **Elles ne s'affichent plus jamais**, même pour vous. L'écran dit seulement qu'une clé est en place.
- **Une clé limitée suffit.** Stripe permet d'en créer une avec les seuls droits nécessaires. Le [guide d'installation](https://github.com/goulagglobal/OpenFunnel#6-connect-your-services) en donne la liste.

## Niveau 5 : les attaques contre vos pages

Vos pages circulent chiffrées (HTTPS), et chaque attaque courante trouve un obstacle.

- **Du code glissé dans une page ne s'exécute pas.** Le navigateur ne lance que les scripts qui portent une marque tirée au hasard à chaque visite.
- **Un texte reste un texte.** Ce qu'écrivent les visiteurs et les membres n'est jamais traité comme du code, et les fichiers qu'ils envoient ne peuvent rien exécuter.
- **Personne ne peut afficher votre site dans le sien** pour piéger un clic.
- **Les robots sont freinés.** Le nombre d'essais est limité pour les connexions, les formulaires d'inscription, les commandes, les codes de réduction, les commentaires et les messages.
- **Les pixels publicitaires restent hors des pages sensibles.** Ceux de Google, Meta et TikTok ne se chargent pas sur les pages de connexion, d'invitation et de désinscription, dont l'adresse peut être un lien privé. Dans l'espace membre, en revanche, ils se chargent.

## Niveau 6 : votre propre hébergement

OpenFunnel n'est pas un service partagé. Votre site tourne sur votre propre compte, avec sa propre base de données.

- **Aucune autre entreprise n'y est.** Une intrusion ailleurs ne touche pas vos clients.
- **Nous ne pouvons pas y entrer.** Il n'y a pas de compte OpenFunnel, et votre site ne nous envoie rien.
- **Tout le monde peut vérifier.** Le [code est public](https://github.com/goulagglobal/OpenFunnel), avec les tests automatiques des paiements et des accès.

## Ce qui reste entre vos mains

- **Votre boîte mail.** Qui lit vos e-mails peut se connecter à votre site. Protégez-la par une validation en deux étapes, et votre compte d'hébergement aussi.
- **Votre code d'installation.** Tant que votre site ne peut pas envoyer d'e-mails, ce code et votre adresse suffisent pour se connecter en administrateur. Gardez-le pour vous.
- **Les mises à jour.** Une correction arrive sur votre site quand vous le mettez à jour, depuis [la page de lancement](/launch#update). Vos contenus et vos membres restent.
- **Les sauvegardes.** ExtraOrbital en fait avec sa formule payante, pas avec l'offre gratuite. Sur votre propre serveur, c'est à vous de les mettre en place.
- **Votre équipe.** Chaque administrateur peut tout changer : n'ajoutez que des gens de confiance.

## Ce qu'il ne fait pas encore

- **Des rôles pour votre équipe**, avec une partie des droits seulement.
- **Une deuxième étape à la connexion**, comme une application d'authentification.
- **Un bandeau de cookies** pour vos pixels publicitaires.
- **Un audit extérieur.** Aucun cabinet n'a contrôlé le code, et il n'a pas de certification.

## Questions

### Que trouverait un voleur dans une copie de ma base de données ?

Des noms, des coordonnées, des commandes, des messages et le texte de vos formations. Aucun numéro de carte, aucun mot de passe, et aucun moyen de lire vos clés.

### Un logiciel open source est-il moins sûr ?

Tout le monde peut lire le code : ceux qui cherchent des failles, et ceux qui les corrigent. Ce qui compte, c'est d'avoir la dernière version : mettez votre site à jour quand il en sort une. La [liste des nouveautés](/#updates) dit ce qui a changé.

### Est-ce que ça aide pour le RGPD ?

OpenFunnel garde la preuve de chaque accord, met un lien de désinscription dans vos e-mails, exporte vos contacts et permet d'effacer un contact qui le demande. Le compte d'un membre ne s'efface pas encore depuis l'administration. La politique de confidentialité, c'est à vous de l'écrire, et si vous utilisez des pixels publicitaires, c'est à vous de demander l'accord.

### Que fait la page de lancement avec mon compte ExtraOrbital ?

Elle crée votre site ou le met à jour, et rien d'autre. L'accès que vous donnez dure une heure au plus. Nous ne le gardons pas : il reste chiffré dans votre navigateur, et il est effacé dès que votre site est en ligne.
