---
title: Geolocation
sidebar_label: Overview
pagination_label: Geolocation
description: "Knowing who is at home, following a trip, and choosing between geofencing and tracking."
keywords: ["GPS", "position", "location", "presence", "geofencing", "tracking"]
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

Draw places on a map, and Jeedom knows when you are there: home, work, school. Your scenarios can then turn the house off behind you, or prepare it before you come back.

<Figures>
  <Figure src="/img/app/geoMap.png" alt="Places on the map of the app" width="300px">Your places</Figure>
  <Figure src="/img/app/geoEnabled.png" alt="The Geolocation card of the Preferences" width="300px">The settings</Figure>
</Figures>

<LinkCards>
  <LinkCard to="/docs/documentation/integration/geoloc/lieux" icon="map-marker-plus-outline" title="Managing your places">In the app or the plugin, and sharing them between devices</LinkCard>
  <LinkCard to="/docs/documentation/integration/geoloc/reglages" icon="tune-variant" title="Accuracy and battery">More reliable places, advanced settings, trips without a network</LinkCard>
  <LinkCard to="/docs/documentation/integration/geoloc/positions" icon="map-search-outline" title="The positions in Jeedom">Commands, sorting of the positions, map of all your devices</LinkCard>
</LinkCards>

## Getting started {#activer}

<Steps>

1. In the app, open `Preferences` → `Geolocation`.
2. **Turn on geofencing**, or **tracking** if you need a fast reaction ([which one should I choose?](#geofencingTracking)). Tracking also turns on geofencing.
3. **Accept all the permissions.** The location must be set to **Always allow**, with the **precise location**.
4. Open `Locations management` and **[add your places](./lieux.md)**.

</Steps>

Each place creates a command in the equipment, equal to 1 when the device is there, 0 otherwise.

:::tip A warning appears?
If the access to the position is limited, the `Geolocation` card says so. Tap the warning to open the settings of the phone. On Android, also exclude JeeConnect from the battery savings.
:::

## Geofencing or tracking: which one should I choose? {#geofencingTracking}

| | Geofencing only | Geofencing + tracking |
|---|---|---|
| **Entering and leaving a place** | Reported by the phone, **often several minutes late** | Calculated at each position sent |
| **`Position` command** | Updated mostly when entering and leaving | Updated while moving |
| **Battery** | Very low consumption | Higher consumption while moving |
| **Suited to** | Knowing whether someone is present or away | Acting **at the right time**, for example opening a gate when arriving |

:::warning Gate, garage, alarm
Don't use geofencing alone for an action that must take place at a precise time. **Turn on tracking**, it is the most reliable solution.
:::

### Why does geofencing react late? {#geofencingDelay}

It isn't JeeConnect that watches your places, but the phone itself. To save the battery, it only checks its position from time to time.

- **Android**: Google announces 2 to 3 minutes on average, and up to 6 minutes if the phone has been still for a long time. Entering or leaving is sometimes only noticed when the screen turns on.
- **iPhone**: leaving is often only reported about 200 m beyond the limit of the place.

Once detected, it is sent to Jeedom at once: neither the app nor the plugin can shorten this delay.

### Tracking {#tracking}

The position is recorded regularly while you move. The GPS stops when the device hasn't moved for 10 minutes, and starts again at the next movement: so a departure can be noticed slightly late, but the arrival is detected much more precisely.

On Android, a notification stays displayed as long as tracking is on, even when still: the system requires it.

**To save the battery**, only turn on tracking when it is useful, with the `Modifier Préférences Appli` (Change app preferences) command and its `Activer le tracking` (Enable tracking) parameter ([see the command](/docs/documentation/plugin/equipment/actions#preferences)). For example:

- when leaving the `Work` place: turn tracking on;
- when entering the `Home` place: turn it off.

## On a computer {#ordinateur}

The geolocation also works on a computer, as long as the app is open (its window can be hidden). The position comes from the system: it is less precise than that of a phone.
