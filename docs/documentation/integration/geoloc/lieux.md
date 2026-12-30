---
title: Gérer ses lieux
description: "Ajouter, déplacer et supprimer des lieux dans l'application ou dans le plugin, et les partager entre appareils."
---

Un lieu est un cercle sur la carte : un point et un rayon. Vous pouvez le créer **dans l'application** ou **dans le plugin**.

:::tip Quel rayon ?
Au moins **200 m**. Plus le lieu est petit, plus le risque d'un retard ou d'une détection manquée est grand.
:::

## Dans l'application {#application}

Ouvrez `Préférences` → `Géolocalisation` → `Gestion des lieux`. La ligne est disponible une fois le geofencing activé.

<Figures>
  <Figure src="/img/app/geoMap.png" alt="La carte des lieux dans l'application" width="300px">La carte</Figure>
  <Figure src="/img/app/geoPlace.png" alt="Le nom et le rayon d'un lieu" width="300px">Un lieu</Figure>
</Figures>

| Pour... | Faites... |
|---|---|
| **Ajouter** un lieu | Un appui long sur la carte (clic droit sur un ordinateur), ou le bouton **Ajouter un lieu au centre de la carte**. Donnez un nom et un rayon |
| **Déplacer** un lieu | Glissez son repère |
| **Modifier** ou **supprimer** un lieu | Touchez son repère, puis la bulle qui s'ouvre |
| **Se repérer** | Le bouton **Ma position**, et **Fond de carte** pour changer de carte |

La commande est créée dans Jeedom tout de suite.

## Dans le plugin {#plugin}

Ouvrez la fenêtre avec le bouton en forme de **cible** sous l'équipement, ou `Personnaliser les Geofencing` → `Voir` dans sa page.

<Figures>
  <Figure src="/img/plugin/geofencing.webp" alt="La fenêtre Geofencing du plugin : la carte et les deux listes de lieux" width="760px" />
</Figures>

La fenêtre montre deux listes :

- **Sur mon équipement JC** (en vert) : les lieux surveillés par cet appareil ;
- **Tous les points disponibles** (en rouge) : des modèles, que vous pouvez ajouter à d'autres appareils. Pas besoin de recréer « Maison » sur chaque téléphone.

| Pour... | Faites... |
|---|---|
| **Créer** un lieu | Cliquez sur la carte, puis sur **Créer une zone ici**. Il rejoint les points disponibles. La loupe cherche une adresse |
| **L'ajouter à l'appareil** | Le **+** en bout de ligne : le lieu passe dans la liste de l'appareil et sa commande est créée |
| **Partager** un lieu de l'appareil | Le **+** en bout de ligne : il devient aussi un modèle |
| **Déplacer** un lieu | Glissez son repère, ou modifiez la latitude et la longitude dans la liste |
| **Supprimer** un lieu | Le **–** en bout de ligne : de l'appareil dans la première liste, des modèles dans la seconde |
| **Le retrouver** sur la carte | L'icône de repère en bout de ligne |

Redémarrez l'application de l'appareil pour qu'elle prenne en compte les changements faits dans le plugin.

## Combien de lieux ? {#limites}

- **Android** : 99 lieux par appareil.
- **iPhone** : autant que vous voulez. Le système n'en surveille que quelques-uns à la fois : l'application lui confie les 18 plus proches de vous.
