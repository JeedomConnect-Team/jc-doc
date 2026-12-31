---
title: Batteries
keywords: ["battery", "low battery", "battery level", "replace the battery"]
---

The **Batteries** page shows the level of all the battery-powered equipment in Jeedom, the most urgent first.

<Figures>
  <Figure src="/img/app/pageBatteries.png" alt="The Batteries page" width="300px">The Batteries page</Figure>
  <Figure src="/img/app/pageBattery.png" alt="The details of a battery" width="300px">The details of a battery</Figure>
</Figures>

## Spotting the batteries to replace {#repérer-les-piles-à-changer}

The card at the top tells how many batteries need watching and which one is the lowest. Each equipment is filled according to its level, with the color of its state:

- **Critical** (red): to be replaced;
- **Low** (orange): to be planned;
- **Good** (green).

Tap `Critical`, `Low` or `Good` to only show those. The sort button of the header bar reverses the order inside each level.

:::info Where do these levels come from?
They follow the thresholds set in Jeedom: those of the equipment, or the general thresholds if it has none. So an equipment at 30% can be “Low” in your home and “Good” in another one.
:::

## The details of a battery {#le-détail-dune-batterie}

Tap a battery to see its room, its type of battery, the date it was replaced and its last update.

After replacing a battery, an administrator can tap **Battery replaced** and slide the slider: the date is saved in Jeedom. The percentage changes when the equipment sends its new value.

## Changing the picture of an equipment {#changer-limage-dun-équipement}

The picture shown for each equipment is chosen in the plugin's assistant, in the [Batteries](/docs/documentation/plugin/equipment/deviceConfig#batteries) tab.
