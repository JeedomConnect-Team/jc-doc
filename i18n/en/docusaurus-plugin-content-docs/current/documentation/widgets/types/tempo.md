---
title: "Tempo tariff"
hide_title: true
description: "EDF's Tempo tariff (France): today's and tomorrow's color, off-peak hours and days left."
keywords: ["EDF", "Linky", "off-peak hours", "red day"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="tempo" name="Tempo tariff" plugin="Tarif Tempo" summary="EDF's Tempo tariff (France): today's and tomorrow's color, off-peak hours and days left." family="Energy" familyId="energie" since="2.0.0" />

<WidgetShots type="tempo" name="Tempo tariff" />

<AtGlance view="The two days with their date, and the days left for each color." />
<!-- AUTO:HEADER:END -->

## Choosing the commands {#choisir-les-commandes}

Only **Today's color** is required. The widget directly understands the values of these sources:

| Option | Rte Ecowatt Tempo plugin | EDF Tempo plugin | Linky |
|---|---|---|---|
| **Today's color** | Aujourd'hui | Aujourd'hui | Tariff period (`PTEC` in historical mode, `LTARF` in standard mode) |
| **Tomorrow's color** | Demain | Demain | `DEMAIN` (historical mode) |
| **Current period** | Maintenant (Tempo RTE equipment) | - | Not needed: it is already in the tariff period |
| **Blue days left** | Jours Bleus non placés / non tirés | Bleu | - |
| **White days left** | Jours Blancs non placés / non tirés | Blanc | - |
| **Red days left** | Jours Rouges non placés / non tirés | Rouge | - |

With another source, the color is recognized if the value contains the word blue, white or red (in French or in English), or if it is 1 (blue), 2 (white) or 3 (red). Any other value is a color “not known yet”.

**Automatic creation** doesn't offer this type: Jeedom has no generic type for the Tempo tariff.

## Off-peak hours and Tempo day {#heures-creuses-et-journée-tempo}

- The off-peak hours of the Tempo tariff run from 10 pm to 6 am. Without a **Current period** command, the widget works them out from your Jeedom's time
- A Tempo day starts at 6 am: between midnight and 6 am, you still pay the previous day's price. If the **Current period** contains the color (`HCJB`), the widget shows the one really billed during these hours. Otherwise, it only says off-peak
- Tomorrow's color is published during the morning. Until then, the widget shows “?”

## Using it {#utilisation}

- **Tile**: the color and the current period, then tomorrow's color as soon as it is known, unless you chose another subtitle
- **Card**: the period and its end time, then today and tomorrow in their color
- **Big widget** and details page: the two days with their date, and the days left for each color until August 31, out of the 300 blue, 43 white and 22 red days of a season
- On a red day, the whole widget takes a red tint (Dynamic style)

The widget only shows information. To switch off an appliance or get a notification on a red day, use a Jeedom scenario.

In Dynamic style, the days left can be hidden in the [widget customization](/docs/documentation/widgets/apparence#personnaliser). Blue, white and red are the colors of the tariff: they don't change with the palette you chose.

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Today's color" plugin="Couleur du jour" type="Info command" required>

Today's color, as your plugin gives it (BLUE, TEMPO_BLEU, BLEU, 1...), or the tariff period of a Linky (HPJB)

</Option>

<Option name="Tomorrow's color" plugin="Couleur de demain" type="Info command">

Tomorrow's color. Until it is known, the widget shows a question mark

</Option>

<Option name="Current period" plugin="Période en cours" type="Info command">

Current period, off-peak or peak hours (HC, HP, HCJB...). Without it, the widget uses the time: off-peak from 22:00 to 6:00

</Option>

<Option name="Blue days left" plugin="Jours bleus restants" type="Info command">

Number of blue days left in the season

</Option>

<Option name="White days left" plugin="Jours blancs restants" type="Info command">

Number of white days left in the season

</Option>

<Option name="Red days left" plugin="Jours rouges restants" type="Info command">

Number of red days left in the season

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#value#` | Today's color: blue, white or red |
| `#tomorrow#` | Tomorrow's color, empty if it isn't known |
| `#period#` | Current period: off-peak or peak |
| `#blueLeft#` | Blue days left |
| `#whiteLeft#` | White days left |
| `#redLeft#` | Red days left |

<!-- AUTO:CONFIG:END -->
