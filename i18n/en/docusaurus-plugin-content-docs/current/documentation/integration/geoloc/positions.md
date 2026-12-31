---
title: The positions in Jeedom
description: "The commands of the geolocation, how the plugin sorts the positions, and the map of your devices."
---

Once the geolocation is on, the equipment receives the position of the device and gives it in several commands, to be used in your scenarios.

## The commands {#commandes}

| Command | What it contains |
|---|---|
| **One command per place** | 1 if the device is there, 0 otherwise |
| **Zone Actuelle** (Current zone) | The name of the place where the device is, or `Hors zone` (Out of zone) |
| **Position** | `latitude,longitude`. The altitude, the activity and the battery are added in the settings of the equipment |
| **Distance** | The distance in meters between the device and the house (the position given in the configuration of the plugin) |
| **Activité** (Activity) | Still, on foot, running, on a bicycle or in a vehicle |

*Example*: a scenario triggered by the `Home` command of each phone, which switches the house to *Away* mode when all of them are 0.

## Which positions are taken into account? {#positions}

A device doesn't always send its current position: it can be old, recorded without a network or not very accurate. The plugin sorts what it receives, so as not to trigger a scenario by mistake.

| Position received | History | `Position` and `Distance` | Places |
|---|:-:|---|---|
| **Recent and accurate** | ✅ | Updated | Updated |
| **Sent late** (more than 5 minutes, for example without a network) | ✅ | Updated **without triggering** a scenario | Unchanged |
| **Too old, out of order or inaccurate** (50 m and more, 400 m and more in a vehicle) | ✅ | Unchanged | Unchanged |

In the history, each value is saved **at the date when the position was recorded**, not when Jeedom received it.

The **entries and exits** reported by the phone are always applied to their place, even if the position that comes with them is inaccurate or late. A single exception: an exit whose position is still inside the place is ignored.

The app doesn't send the tracking positions known only to within more than 100 m.

## All your devices on a map {#localisation}

The **Localisation** (Location) button of the plugin's page shows where your devices are.

<Figures>
  <Figure src="/img/plugin/localisation.webp" alt="The map with the location of the equipment" width="480px" />
</Figures>

<Steps>

1. **Turn on tracking** on each device to follow.
2. On the page of its equipment, check **Afficher la position sur la carte globale** (Show the position on the global map). You can choose its marker there.
3. Open **Localisation**. Clicking a marker gives the name of the device, the date of its position, its distance and a link to go there.

</Steps>

Check **Visible** and choose a parent object to find this map on Jeedom's dashboard. In the app, the [Geolocation widget](/docs/documentation/widgets/types/geoloc) shows the position of a device.
