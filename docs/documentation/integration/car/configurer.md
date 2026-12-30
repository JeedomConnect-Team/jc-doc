---
title: Choisir ce qui s'affiche
description: "Favoris, navigation et notifications sur l'écran de la voiture."
---

La configuration vaut pour toutes les voitures de l'équipement. Faites-la où vous voulez, les deux modifient les mêmes réglages :

- dans l'application : `Préférences` → `Voiture` ;
- dans le plugin : page de l'équipement → `Voiture` → `Configurer`.

Chaque changement est enregistré aussitôt, et arrive dans la voiture en quelques secondes.

<Tabs>
<TabItem value="app" label="Dans l'application" default>
<Figures>
  <Figure src="/img/app/car.png" alt="La page Voiture des préférences" width="300px">La page Voiture</Figure>
  <Figure src="/img/app/carFavorites.png" alt="La liste des favoris de la voiture" width="300px">Les favoris</Figure>
</Figures>
</TabItem>
<TabItem value="plugin" label="Dans le plugin">
<Figures>
  <Figure src="/img/plugin/car.png" alt="La fenêtre Configuration voiture du plugin" width="640px">La configuration de la voiture</Figure>
</Figures>
</TabItem>
</Tabs>

## Favoris {#favoris}

Les favoris sont les widgets affichés dans la voiture. Sous chacun est indiqué ce que fait un appui.

| | Dans l'application | Dans le plugin |
|---|---|---|
| **Ajouter** | **+**, cochez un ou plusieurs widgets, puis validez | Cochez les widgets de la liste du bas, puis **Ajouter la sélection** |
| **Changer l'ordre** | Faites glisser la poignée | Faites glisser la ligne |
| **Retirer** | Glissez la ligne vers le côté | La croix rouge |

:::tip Les plus utiles en premier
Chaque voiture limite le nombre de tuiles par écran, 6 au minimum. Au-delà, la dernière tuile devient **Plus** et ouvre la suite. Sur CarPlay, c'est la longueur des listes qui est limitée, à 12 lignes sur certaines voitures : les favoris suivants ne s'affichent pas.
:::

## Navigation {#navigation}

Avec beaucoup de favoris, rangez-les :

| Navigation | Dans la voiture |
|---|---|
| **Aucune** | Tous les favoris sur la première page |
| **Par pièce** | Les pièces qui contiennent au moins un favori |
| **Par type** | Lumières, volets, ouvertures, sécurité, climat, actions... |
| **Selon les menus de l'appli** | Vos menus du bas, puis vos menus du haut |

Un favori sans pièce ou sans menu va dans **Autres**.

Sur CarPlay, chaque pièce, type ou menu du bas devient un onglet en haut de l'écran, et les menus du haut des sections de la liste. Les onglets en trop sont réunis dans **Plus**.

## Notifications {#notifications}

Une [notification](../notifications/index.md) peut aussi s'afficher dans la voiture. Activez son option **Dans la voiture** :

- dans l'application, `Préférences` → `Voiture` → **Notifications dans la voiture**, ou dans les [réglages de la notification](../notifications/configurer.md#reglages) ;
- dans le plugin, dans les réglages de la notification.

| Voiture | Ce qui s'affiche |
|---|---|
| **Android Auto** | La notification du téléphone, avec 2 boutons au maximum. Un appui dessus ouvre JeeConnect dans la voiture |
| **Apple CarPlay** | La notification de l'iPhone, sans ses boutons. Il faut iOS 18.4 ou plus récent, et l'autoriser dans les réglages de l'iPhone : `Notifications` → `JeeConnect` → **Afficher dans CarPlay** |
| **Android intégré** | La voiture la reçoit elle-même, même sans téléphone, avec ses boutons et une réponse par bouton pour une [question](../notifications/envoyer.md#ask). Acceptez les notifications au premier lancement |

:::note Android intégré
Le système de la voiture n'affiche par-dessus l'écran en cours que les appels, la navigation et les messageries. Les notifications de JeeConnect vont dans le panneau des notifications.
:::

## Plusieurs Jeedom ou sessions {#multi-jeedom}

- La voiture affiche toujours la **session principale** de l'équipement.
- Avec [plusieurs Jeedom](../../app/multiJeedom.md), Android Auto et CarPlay affichent celui choisi dans `Préférences` → `Voiture` → **Jeedom de la voiture**. Les favoris se règlent alors pour ce Jeedom.
