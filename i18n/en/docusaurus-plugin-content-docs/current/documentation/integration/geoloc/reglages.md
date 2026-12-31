---
title: Accuracy and battery
description: "Making the places more reliable, setting how often and how accurately positions are recorded, keeping trips without a network."
keywords: ["GPS", "battery consumption", "battery life"]
---

The original settings are fine in most cases. If your places react badly, start with these checks.

## Making your places more reliable {#geofencingTips}

1. **A radius of at least 200 m** for each place.
2. **The permissions**: location set to `Always allow`, precise location on.
3. **On Android, no battery saving** for JeeConnect. Some brands have their own setting in addition to Android's.
4. **[Tracking](./index.md#tracking)** if a delay of a few minutes bothers you.

## Advanced settings {#advanced}

They are in `Preferences` → `Geolocation` → `Advanced settings`.

<Figures>
  <Figure src="/img/app/geoAdvanced.png" alt="The advanced settings of the geolocation" width="300px" />
</Figures>

| Setting | Effect | Original value |
|---|---|---|
| **Accuracy** | High, medium, low or very low. The higher it is, the harder the battery works | High |
| **Distance** | Distance to travel between two positions, in meters | 10 |
| **Disable elasticity** | The app spaces out the positions when you go fast. This option keeps the distance fixed | No |
| **Elasticity multiplier** | The higher it is, the more the positions are spaced out at high speed | 1 |
| **Update interval** *(except iPhone)* | Time between two positions, in milliseconds. Only used if the distance is 0 | 1000 |
| **Saved records** | Positions kept without a network ([see](#maxRecords)) | Unlimited |
| **High geofencing accuracy** *(Android, APK version)* | More responsive places, at the expense of the battery. Less reliable than tracking | No |
| **Debug** | A sound at each change of state, to check that everything works | No |
| **Log access** | The log of the geolocation, to be attached to a request for help | |

A computer only has the accuracy, the distance, the interval and the logs. The page also lets you choose the **map background**.

## Without a network {#maxRecords}

Without a connection, the device keeps its positions and sends them when it comes back. **Saved records** chooses how many of them to keep:

- **Unlimited**: the whole trip is sent, the history is complete;
- **The last one only**: only the last position is sent;
- **None**: the positions recorded without a network are lost.

The entries in and exits from a place are always kept, whatever this choice.
