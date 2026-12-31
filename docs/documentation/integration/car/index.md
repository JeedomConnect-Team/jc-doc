---
title: Voiture
sidebar_label: Vue d'ensemble
pagination_label: Voiture
description: "Piloter sa maison depuis l'écran de la voiture : Android Auto, Apple CarPlay et voitures avec Android intégré."
keywords: ["CarPlay", "Android Auto", "Android Automotive", "auto"]
---

import MovedAnchors from '@site/src/components/Widgets/MovedAnchors';

<MovedAnchors dir="integration/car" to={{
  'ce-qui-saffiche-dans-la-voiture': 'widgets',
  'confirmation-et-code': 'widgets#confirmation',
  configuration: 'configurer',
  favoris: 'configurer#favoris',
  navigation: 'configurer#navigation',
  'android-auto': 'connecter#android-auto',
  'apple-carplay': 'connecter#carplay',
  'voitures-avec-android-intégré': 'connecter#android-integre',
  'notifications-dans-la-voiture': 'configurer#notifications',
}} />

JeeConnect s'affiche sur l'écran de votre voiture : ouvrir le portail en arrivant, lancer un scénario, vérifier que les volets sont fermés, recevoir les messages de Jeedom.

<Figures>
  <Figure src="/img/app/carGrid.png" alt="Les favoris dans la voiture, en tuiles" width="350px">Vos favoris</Figure>
  <Figure src="/img/app/carRooms.png" alt="Les favoris rangés par pièce" width="350px">Les mêmes, rangés par pièce</Figure>
</Figures>

La voiture affiche **les widgets que vous avez choisis comme favoris**, avec leur icône et leur état en direct. Pour des raisons de sécurité, elle n'accepte que des écrans simples : des tuiles, des listes et des boutons.

<LinkCards>
  <LinkCard to="/docs/documentation/integration/car/connecter" icon="car-outline" title="Connecter la voiture">Android Auto, CarPlay ou Android intégré</LinkCard>
  <LinkCard to="/docs/documentation/integration/car/configurer" icon="star-outline" title="Choisir ce qui s'affiche">Favoris, navigation, notifications</LinkCard>
  <LinkCard to="/docs/documentation/integration/car/widgets" icon="apps" title="Les widgets en voiture">Ce que chacun affiche et ce que fait un appui</LinkCard>
</LinkCards>

## Quelle voiture ? {#voitures}

| | Android Auto | Apple CarPlay | Android intégré |
|---|---|---|---|
| **Principe** | Le téléphone Android s'affiche sur l'écran de la voiture | L'iPhone s'affiche sur l'écran de la voiture | La voiture a son propre Android et son propre Play Store (Volvo, Polestar, Renault, Ford, GM...) |
| **Application** | Celle du téléphone | Celle de l'iPhone | Une application propre à la voiture |
| **Téléphone** | Relié à la voiture | Relié à la voiture | Utile une seule fois, pour la connexion |
| **Présentation** | Tuiles | Listes | Tuiles |
| **Notifications** | ✅ avec 2 boutons | ✅ sans bouton, iOS 18.4 ou plus récent | ✅ avec boutons |

Les réglages et les commandes disponibles sont les mêmes partout.

## Prérequis {#prerequis}

- Le plugin et l'application en version **1.31.0** ou plus récente.
- Une **[adresse externe](../distance.md#jeedom)** de Jeedom, accessible depuis internet : la voiture n'est pas sur votre réseau local.

## Bon à savoir {#bon-a-savoir}

- **Les états changent tout seuls**, sans rien toucher. En roulant, la voiture limite toutefois la fréquence de rafraîchissement : une valeur qui change souvent (puissance, température) peut avoir quelques secondes de retard. L'état de l'appareil que vous venez de commander s'affiche aussitôt.
- **Chaque commande est confirmée** par un court message, ou signalée si elle a échoué.
- **Les réglages fins demandent d'être à l'arrêt** sur Android Auto et Android intégré : consigne, intensité, volume, vitesse de ventilation, position d'un volet. La voiture l'indique si vous appuyez en roulant. Marche, arrêt, modes, scénarios, ouverture et fermeture restent disponibles.
- **Le nombre d'écrans qui s'enchaînent est limité** par la voiture : préférez une organisation simple.

:::note « Impossible de joindre Jeedom »
Vérifiez que le plugin est à jour, et que l'adresse externe de Jeedom s'ouvre depuis un téléphone en données mobiles.
:::
