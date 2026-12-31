---
title: Connecter la voiture
description: "Afficher JeeConnect dans la voiture avec Android Auto, Apple CarPlay ou Android intégré."
keywords: ["CarPlay", "Android Auto", "Android Automotive", "auto"]
---

La marche à suivre dépend de votre voiture. Dans tous les cas, commencez par [choisir vos favoris](./configurer.md#favoris).

## Android Auto {#android-auto}

<Steps>

1. Installez JeeConnect **depuis le Play Store**. Android Auto ne propose pas une application installée autrement, par exemple avec le fichier APK.
2. Connectez l'application du téléphone à Jeedom.
3. Reliez le téléphone à la voiture, par câble ou sans fil : JeeConnect apparaît parmi les applications d'Android Auto.

</Steps>

Il n'y a rien à saisir dans la voiture : elle utilise l'équipement du téléphone.

## Apple CarPlay {#carplay}

<Steps>

1. Connectez l'application de l'iPhone à Jeedom.
2. Ouvrez-la au moins une fois : c'est elle qui transmet la connexion à CarPlay.
3. Reliez l'iPhone à la voiture, par câble ou sans fil : JeeConnect apparaît sur l'écran CarPlay.

</Steps>

Là non plus, il n'y a rien à saisir dans la voiture.

:::tip L'icône n'apparaît pas ?
Ajoutez-la dans les réglages de l'iPhone : `Général` → `CarPlay` → votre voiture → `Personnaliser`.
:::

CarPlay présente les favoris en **listes**. Après un appui, « Commande envoyée » s'affiche quelques secondes sous la ligne. Dans un groupe, l'écran d'un élément remplace celui du groupe : le retour ramène donc à l'accueil.

## Voitures avec Android intégré {#android-integre}

La voiture a sa propre application, qui se connecte à Jeedom sans passer par le téléphone.

<Steps>

1. Dans la voiture, installez **JeeConnect** depuis le Play Store et ouvrez-le.
2. Appuyez sur **Se connecter** : un QR code s'affiche.
3. Scannez-le avec le téléphone sur lequel JeeConnect est installé, avec l'appareil photo ou depuis `Préférences` → `Voiture` → **Associer une voiture**.
4. Confirmez l'association sur le téléphone.

</Steps>

<Figures>
  <Figure src="/img/app/carQr.png" alt="Le QR code de connexion sur l'écran de la voiture" width="520px">Le QR code à scanner</Figure>
</Figures>

La voiture utilise alors **l'équipement du téléphone**, avec les mêmes favoris.

- **Sans téléphone** : le bouton **Connexion manuelle**, voiture à l'arrêt, demande l'adresse externe de Jeedom, votre identifiant, votre mot de passe et l'équipement.
- **Déconnecter la voiture** : l'icône de compte, en haut à droite de l'accueil.

:::info Vos identifiants
Ils passent du téléphone à la voiture chiffrés de bout en bout. Le service en ligne qui met les deux en relation ne peut pas les lire et ne les conserve pas.
:::

:::note L'application n'apparaît pas dans la voiture ?
Son Play Store ne propose que les applications acceptées par le constructeur et par la version de son système. Utilisez Android Auto si la voiture le permet.
:::
