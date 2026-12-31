---
title: Géolocalisation
sidebar_label: Vue d'ensemble
pagination_label: Géolocalisation
description: "Savoir qui est à la maison, suivre un trajet, et choisir entre geofencing et tracking."
keywords: ["GPS", "position", "présence", "geofencing", "tracking"]
---

import MovedAnchors from '@site/src/components/Widgets/MovedAnchors';

<MovedAnchors dir="integration/geoloc" to={{
  configGeofence: 'lieux',
  'comment-ajouter-une-zone-': 'lieux#plugin',
  'comment-supprimer-une-zone-de-mon-équipement-': 'lieux#plugin',
  'comment-centrer-ma-carte-sur-une-zone-': 'lieux#plugin',
  'comment-déplacer-une-zone-': 'lieux#plugin',
  geofencingTips: 'reglages#geofencingTips',
  advanced: 'reglages',
  maxRecords: 'reglages#maxRecords',
  positions: 'positions',
  localisation: 'positions#localisation',
}} />

Dessinez des lieux sur une carte, et Jeedom sait quand vous y êtes : la maison, le travail, l'école. Vos scénarios peuvent alors éteindre la maison derrière vous, ou la préparer avant votre retour.

<Figures>
  <Figure src="/img/app/geoMap.png" alt="Des lieux sur la carte de l'application" width="300px">Vos lieux</Figure>
  <Figure src="/img/app/geoEnabled.png" alt="La carte Géolocalisation des Préférences" width="300px">Les réglages</Figure>
</Figures>

<LinkCards>
  <LinkCard to="/docs/documentation/integration/geoloc/lieux" icon="map-marker-plus-outline" title="Gérer ses lieux">Dans l'application ou le plugin, et les partager entre appareils</LinkCard>
  <LinkCard to="/docs/documentation/integration/geoloc/reglages" icon="tune-variant" title="Précision et batterie">Zones plus fiables, réglages avancés, trajets sans réseau</LinkCard>
  <LinkCard to="/docs/documentation/integration/geoloc/positions" icon="map-search-outline" title="Les positions dans Jeedom">Commandes, tri des positions, carte de tous vos appareils</LinkCard>
</LinkCards>

## Mettre en route {#activer}

<Steps>

1. Dans l'application, ouvrez `Préférences` → `Géolocalisation`.
2. **Activez le geofencing**, ou **le tracking** si vous avez besoin d'une réaction rapide ([lequel choisir ?](#geofencingTracking)). Le tracking active aussi le geofencing.
3. **Acceptez toutes les autorisations.** La localisation doit être sur **Toujours autoriser**, avec la **position exacte**.
4. Ouvrez `Gestion des lieux` et **[ajoutez vos lieux](./lieux.md)**.

</Steps>

Chaque lieu crée dans l'équipement une commande qui vaut 1 quand l'appareil y est, 0 sinon.

:::tip Un avertissement s'affiche ?
Si l'accès à la position est réduit, la carte `Géolocalisation` le signale. Appuyez sur l'avertissement pour ouvrir les réglages du téléphone. Sur Android, retirez aussi JeeConnect des économies de batterie.
:::

## Geofencing ou tracking : lequel choisir ? {#geofencingTracking}

| | Geofencing seul | Geofencing + tracking |
|---|---|---|
| **Entrée et sortie d'un lieu** | Signalées par le téléphone, **souvent avec plusieurs minutes de retard** | Calculées à chaque position envoyée |
| **Commande `Position`** | Mise à jour surtout aux entrées et sorties | Mise à jour pendant les déplacements |
| **Batterie** | Consommation très faible | Consommation plus élevée pendant les déplacements |
| **Adapté à** | Savoir si quelqu'un est présent ou absent | Agir **au bon moment**, par exemple ouvrir un portail en arrivant |

:::warning Portail, garage, alarme
N'utilisez pas le geofencing seul pour une action qui doit avoir lieu à un moment précis. **Activez le tracking**, c'est la solution la plus fiable.
:::

### Pourquoi le geofencing réagit-il en retard ? {#geofencingDelay}

Ce n'est pas JeeConnect qui surveille vos lieux, mais le téléphone lui-même. Pour économiser la batterie, il ne vérifie sa position que de temps en temps.

- **Android** : Google annonce 2 à 3 minutes en moyenne, et jusqu'à 6 minutes si le téléphone est resté longtemps immobile. L'entrée ou la sortie n'est parfois vue qu'à l'allumage de l'écran.
- **iPhone** : une sortie n'est souvent signalée qu'environ 200 m après la limite du lieu.

Une fois détectée, elle est envoyée aussitôt à Jeedom : ni l'application ni le plugin ne peuvent réduire ce délai.

### Le tracking {#tracking}

La position est relevée régulièrement pendant vos déplacements. Le GPS s'arrête quand l'appareil ne bouge plus depuis 10 minutes, et repart au mouvement suivant : un départ peut donc être vu avec un peu de retard, mais l'arrivée est détectée bien plus précisément.

Sur Android, une notification reste affichée tant que le tracking est actif, même à l'arrêt : le système l'impose.

**Pour économiser la batterie**, activez le tracking seulement quand il est utile, avec la commande `Modifier Préférences Appli` et son paramètre `Activer le tracking` ([voir la commande](/docs/documentation/plugin/equipment/actions#preferences)). Par exemple :

- à la sortie du lieu `Travail` : activer le tracking ;
- à l'entrée du lieu `Maison` : le désactiver.

## Sur un ordinateur {#ordinateur}

La géolocalisation fonctionne aussi sur un ordinateur, tant que l'application est ouverte (sa fenêtre peut être masquée). La position vient du système : elle est moins précise que celle d'un téléphone.
