---
title: Managing your places
description: "Adding, moving and deleting places in the app or in the plugin, and sharing them between devices."
---

A place is a circle on the map: a point and a radius. You can create it **in the app** or **in the plugin**.

:::tip Which radius?
At least **200 m**. The smaller the place, the higher the risk of a delay or a missed detection.
:::

## In the app {#application}

Open `Preferences` → `Geolocation` → `Locations management`. The row is available once geofencing is on.

<Figures>
  <Figure src="/img/app/geoMap.png" alt="The map of the places in the app" width="300px">The map</Figure>
  <Figure src="/img/app/geoPlace.png" alt="The name and the radius of a place" width="300px">A place</Figure>
</Figures>

| To... | Do... |
|---|---|
| **Add** a place | A long press on the map (right-click on a computer), or the **Add a location at the center of the map** button. Give a name and a radius |
| **Move** a place | Drag its marker |
| **Edit** or **delete** a place | Tap its marker, then the bubble that opens |
| **Find your way** | The **My location** button, and **Map background** to change maps |

The command is created in Jeedom right away.

## In the plugin {#plugin}

Open the window with the **target** button under the equipment, or `Personnaliser les Geofencing` (Customize the geofencing) → `Voir` (See) on its page.

<Figures>
  <Figure src="/img/plugin/geofencing.webp" alt="The Geofencing window of the plugin: the map and the two lists of places" width="760px" />
</Figures>

The window shows two lists:

- **Sur mon équipement JC** (On my JC equipment, in green): the places watched by this device;
- **Tous les points disponibles** (All the available points, in red): templates, which you can add to other devices. No need to create “Home” again on each phone.

| To... | Do... |
|---|---|
| **Create** a place | Click the map, then **Créer une zone ici** (Create a zone here). It joins the available points. The magnifying glass searches for an address |
| **Add it to the device** | The **+** at the end of the row: the place moves to the list of the device and its command is created |
| **Share** a place of the device | The **+** at the end of the row: it also becomes a template |
| **Move** a place | Drag its marker, or change the latitude and the longitude in the list |
| **Delete** a place | The **–** at the end of the row: from the device in the first list, from the templates in the second one |
| **Find it** on the map | The marker icon at the end of the row |

Restart the app on the device so that it takes the changes made in the plugin into account.

## How many places? {#limites}

- **Android**: 99 places per device.
- **iPhone**: as many as you want. The system only watches a few of them at a time: the app gives it the 18 closest to you.
