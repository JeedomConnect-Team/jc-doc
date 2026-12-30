---
title: Messages
---

La page **Messages** affiche le centre de messages de Jeedom : les erreurs et les avertissements des plugins, des scénarios et de Jeedom lui-même, rangés par jour.

<Figures>
  <Figure src="/img/app/pageMessages.png" alt="La page Messages" width="300px">La page Messages</Figure>
  <Figure src="/img/app/pageMessage.png" alt="Un message en entier" width="300px">Un message en entier</Figure>
</Figures>

:::note
Ne la confondez pas avec la page [Notifications](/docs/documentation/app/pages/notifications), qui garde ce que Jeedom a envoyé à cet appareil.
:::

## Lire les messages

- La carte du haut indique combien de messages sont dans Jeedom. Sur l'anneau, ceux d'aujourd'hui sont en orange.
- `× 3` à côté d'un nom : le même message est arrivé 3 fois. L'heure est celle de la dernière fois.
- Touchez un message pour le lire en entier. Selon son origine, des boutons permettent de le **copier**, d'ouvrir les **logs** du plugin, la page **Plugins** ou la page **Scénarios**.

## Filtrer

- **Pour un moment** : touchez le nom d'un plugin dans la carte du haut.
- **Durablement** : le bouton de filtre de la barre du haut masque les messages des plugins de votre choix. La carte du haut rappelle combien de messages sont masqués.

## Supprimer

Un administrateur peut supprimer :

- **un message**, en le glissant vers la gauche ou vers la droite, avec quelques secondes pour annuler ;
- **tous les messages**, avec la corbeille de la barre du haut puis un curseur à glisser. Les messages masqués par le filtre sont supprimés aussi.

:::caution
Les messages sont supprimés dans Jeedom, donc pour tous vos appareils.
:::
