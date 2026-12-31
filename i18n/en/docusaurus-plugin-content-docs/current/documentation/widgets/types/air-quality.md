---
title: "Air quality"
hide_title: true
description: "The air quality of a room or outdoors: CO2, particles, VOC, carbon monoxide or an index."
keywords: ["CO2", "pollution", "particles", "VOC"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="air-quality" name="Air quality" plugin="Qualité de l'air" summary="The air quality of a room or outdoors: CO2, particles, VOC, carbon monoxide or an index." family="Sensors" familyId="capteurs" since="2.0.0" />

<WidgetShots type="air-quality" name="Air quality" />

<AtGlance view="The level on a dial, then each measurement on its color scale." />
<!-- AUTO:HEADER:END -->

## Choosing the commands {#choisir-les-commandes}

No command is required, but you need at least one among **CO2**, **Air quality index**, **PM2.5**, **PM10**, **VOC** and **CO**. Temperature, humidity and noise can be added for information.

With Jeedom's generic types, **Automatic creation** fills in the CO2, the index and the CO. Choose the other measurements by hand.

## Levels {#niveaux}

Each measurement gets a level. **The level of the widget is that of the worst measurement**, which is the one shown in large type. The table gives the highest value of each level.

| Measurement | Good | Fair | Degraded | Poor | Very poor |
|---|---|---|---|---|---|
| **CO2** (ppm) | up to 800 | 1000 | 1500 | above | - |
| **PM2.5** (µg/m³) | up to 5 | 15 | 50 | 90 | above |
| **PM10** (µg/m³) | up to 15 | 45 | 120 | 195 | above |
| **VOC** (µg/m³) | up to 300 | 1000 | 3000 | 10000 | above |
| **CO** (ppm) | up to 9 | - | - | 26 | above |
| **ATMO index** | 1 | 2 | 3 | 4 | 5 and 6 |
| **AQI** | up to 50 | 100 | 150 | 200 | above |

- **CO2**: 800 and 1000 ppm are the reference values used in France for schools and nurseries. CO2 mostly tells whether the room is aired enough
- **PM2.5 and PM10**: thresholds of the European air quality index. They apply to an average: a peak of a few minutes (cooking, a candle) is normal
- **VOC**: levels of the German environment agency (UBA). The unit of the command is used: µg/m³, mg/m³, ppb or ppm. In ppb and ppm, the conversion is an estimate. An index without a unit is shown without a level

:::danger Carbon monoxide
The widget doesn't replace a carbon monoxide detector. It depends on your sensor, on Jeedom and on your network: it must never be your only alert.
:::

## Air quality index {#indice-de-qualité-de-lair}

Two very different scales exist: 5 is very poor with the French **ATMO** index, and very good with an **AQI**. Choose yours in **Index scale**.

If you don't choose anything, the widget uses the maximum of the command or the value itself (above 10, it is an AQI). If it can't tell, the index is shown without a level. An index given in words (“Moyen”, “Dégradé”, “Good”...) is recognized directly.

## Using it {#utilisation}

- **Tile** and **card**: the worst measurement and the level. The card adds a small scale for the main measurements
- **Big widget** and details page: the level on a dial, then each measurement on its color scale. Tap a measurement to see it on the dial

In Dynamic style, the color of the widget follows the level: it doesn't change with the palette you chose. In Classic style, the icon changes color.

In Dynamic style, several items can be hidden (the other measurements and the history) in the [widget customization](/docs/documentation/widgets/apparence#personnaliser).

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="CO2" type="Numeric info command" generic="CO2">

CO2 concentration (ppm)

</Option>

<Option name="Air quality index" plugin="Indice de qualité de l'air" type="Info command" generic="AIR_QUALITY">

Index given by a station or a service, see Index scale

</Option>

<Option name="Fine particles PM2.5" plugin="Particules fines PM2.5" type="Numeric info command">

PM2.5 concentration (µg/m³)

</Option>

<Option name="Particles PM10" plugin="Particules PM10" type="Numeric info command">

PM10 concentration (µg/m³)

</Option>

<Option name="VOC" plugin="COV" type="Numeric info command">

Volatile organic compounds, in µg/m³, mg/m³ or ppb depending on the unit of the command

</Option>

<Option name="Carbon monoxide (CO)" plugin="Monoxyde de carbone (CO)" type="Numeric info command" generic="CO">

CO concentration (ppm). Doesn't replace a carbon monoxide alarm

</Option>

<Option name="Temperature" plugin="Température" type="Numeric info command">

Temperature, for information

</Option>

<Option name="Humidity" plugin="Humidité" type="Numeric info command">

Humidity, for information

</Option>

<Option name="Noise" plugin="Bruit" type="Numeric info command">

Sound level (dB)

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Index scale" plugin="Echelle de l'indice" type="List of choices">

Scale of the air quality index. If empty, it is chosen from the value

Choices: ATMO (1 to 6), AQI (0 to 500)

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#statusText#` | State shown by the widget |
| `#value#` | Value of the main measure |
| `#level#` | Level: good, average, poor, bad or very bad |
| `#measure#` | Main measure with its name and unit |
| `#measures#` | All the measures |
| `#climate#` | Temperature and humidity |

<!-- AUTO:CONFIG:END -->
