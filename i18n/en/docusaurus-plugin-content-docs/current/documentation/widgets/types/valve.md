---
title: "Valve / watering"
hide_title: true
description: "A water, gas or watering valve: opening, duration, flow and soil moisture."
keywords: ["water", "watering", "irrigation", "gas"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="valve" name="Valve / watering" plugin="Vanne / arrosage" summary="A water, gas or watering valve: opening, duration, flow and soil moisture." family="Heating, air and water" familyId="climat" since="2.0.0" />

<WidgetShots type="valve" name="Valve / watering" />

<AtGlance tap="Opens or closes the valve." drag="Left or right: sets the opening, if your valve supports it." view="The water flowing through the pipe, the opening, the durations and the measurements." />
<!-- AUTO:HEADER:END -->

## Choosing the commands {#choisir-les-commandes}

First choose the **Type of valve** (watering, water or gas): it changes the icon and the color of the widget.

| Your valve | Commands to choose |
|---|---|
| Open or closed | **State**, **Open**, **Close** |
| With an adjustable opening | **State** (the opening in %), **Set the opening** |
| Watering controller | In addition: **Open for** and **Time left** |

- **Open for** is a slider **in minutes**. The widget then offers several durations, between the minimum and the maximum of the command
- **Time left** is read in minutes, or in seconds if that is the unit of the command. The widget then counts down by itself between two values received

:::caution
The widget doesn't close the valve itself: the duration is managed by your equipment or by a scenario. Before relying on it, check that the water really stops by itself, even if Jeedom or the network is down.
:::

**Automatic creation** doesn't offer this type: Jeedom has no generic type for valves.

## Using it {#utilisation}

- Tapping the icon opens or closes the valve. If you want to avoid opening it by mistake, ask for a confirmation or a code in the settings of the command
- **Card**: the state and the opening durations. With an adjustable opening, slide on the widget in Dynamic style
- **Big widget** and details page: the water flowing through the pipe, the opening, the durations, the flow, the volume, the soil moisture and the battery

In the car and in Android device controls, the widget opens and closes the valve. The durations stay in the app. A command with a confirmation asks for it there too.

In Dynamic style, several items can be hidden (the buttons, the durations and the measurements) in the [widget customization](/docs/documentation/widgets/apparence#personnaliser).

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="State" plugin="Etat" type="Info command" required>

State of the valve (Open=1, Closed=0), or its opening in %

</Option>

<Option name="Open" plugin="Ouvrir" type="Action command">

Command to open the valve

</Option>

<Option name="Close" plugin="Fermer" type="Action command">

Command to close the valve

</Option>

<Option name="Stop" plugin="Arrêter" type="Action command">

Stops the valve while it moves

</Option>

<Option name="Set the opening" plugin="Régler l'ouverture" type="Slider action command">

Opening slider, for a valve whose state gives the opening in %

</Option>

<Option name="Open for" plugin="Ouvrir pendant" type="Slider action command">

Slider that opens the valve for a duration, in minutes

</Option>

<Option name="Time left" plugin="Temps restant" type="Info command">

Time left before it closes, in minutes (or in seconds if it is the command's unit)

</Option>

<Option name="Water flow" plugin="Débit d'eau" type="Numeric info command">

Current flow

</Option>

<Option name="Water volume" plugin="Volume d'eau" type="Numeric info command">

Water volume of the day or of the last watering

</Option>

<Option name="Soil moisture" plugin="Humidité du sol" type="Numeric info command">

Soil moisture, in %

</Option>

<Option name="Battery" plugin="Batterie" type="Info command">

Battery level in %

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Type of valve" plugin="Type de vanne" type="List of choices">

Watering if empty

Choices: Watering, Water, Gas

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device, Control from the lock screen. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#statusText#` | State shown by the widget |
| `#remaining#` | Time left |
| `#flow#` | Water flow |
| `#volume#` | Water volume |
| `#moisture#` | Soil moisture |
| `#battery#` | Battery level |
| `#power#` | Power |

<!-- AUTO:CONFIG:END -->
