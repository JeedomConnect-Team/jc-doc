---
title: "Energy"
hide_title: true
description: "Where electricity comes from and where it goes: solar panels, battery, grid and home."
keywords: ["solar panels", "photovoltaic", "Linky", "meter", "battery", "consumption"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="energy" name="Energy" plugin="Énergie" summary="Where electricity comes from and where it goes: solar panels, battery, grid and home." family="Energy" familyId="energie" since="2.0.0" />

<WidgetShots type="energy" name="Energy" />

<AtGlance view="The live diagram of the exchanges, then today's totals." />
<!-- AUTO:HEADER:END -->

## Choosing the commands {#choisir-les-commandes}

Only the **Grid** command is required. Then add what you have: a source without a command isn't shown.

| Your installation | Commands to choose |
|---|---|
| Meter only | **Grid** |
| Solar panels, meter with a single value (positive or negative) | **Grid**, **Solar** |
| Solar panels, meter with two values (Linky in producer mode) | **Grid** (import), **Grid: export**, **Solar** |
| With a battery | In addition: **Battery** and **Battery level** |

Powers can be in W, VA or kW, and today's energies in Wh or kWh: the unit of the command is used. Without a unit, the widget counts in W and in kWh.

**Automatic creation** doesn't offer this type: the commands usually come from several pieces of equipment (meter, inverter, battery), so they must be chosen by hand.

## Direction of the powers {#sens-des-puissances}

A power is **positive when it goes towards the house** and negative when it leaves it:

| Command | Positive value | Negative value |
|---|---|---|
| **Grid** | The house buys (import) | The house exports |
| **Battery** | The battery powers the house | The battery charges |

- If your meter or your battery does the opposite, check **Grid: reversed direction** or **Battery: reversed direction**
- If your hardware gives two values that are always positive, choose the second one in **Grid: export** or **Battery: charging**
- Below 10 W, the widget considers that nothing flows: this avoids showing the standby power of an inverter

## Consumption of the house {#consommation-de-la-maison}

If it is measured, choose it in **Home**. Otherwise it is calculated: solar + battery + grid, each with its sign.

With a meter only, without panels or battery, it is simply the power of the meter.

## Today's totals {#bilan-du-jour}

With today's energy commands, the widget shows the production, the consumption, the import and the export, and calculates:

- the **self-consumption**: the share of your production that you didn't export. It needs **Today's production** and **Today's export**
- the **self-sufficiency**: the share of your consumption that doesn't come from the grid. It needs **Today's import** and today's consumption

Without **Today's consumption**, it is calculated from the production, the import and the export. With a battery this calculation would be wrong: choose the command, otherwise the self-sufficiency isn't shown.

## Using it {#utilisation}

- **Tile**: the consumption of the house and the exchange with the grid (import, export or self-sufficient)
- **Card**: in addition, a bar showing where the electricity used comes from, then the power of each source. The down arrow means “towards the house”
- **Full width** (in **Forced display**, Dynamic style): the full diagram of the flows between the panels, the battery, the grid and the house, with today's totals beside it if the screen is wide enough
- **Big widget** and details page: the diagram and today's totals. In the large view opened by tapping the widget, a dot moves along each line in the direction of the current (unless your phone is set to reduce animations)
- The details page also contains the history of all the historized powers, on a single chart

<WidgetShots type="energy" only="wide" name="Energy" label="Full width card, on a tablet" />

In Dynamic style, the diagram and today's totals can be hidden in the [widget customization](/docs/documentation/widgets/apparence#personnaliser).

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Grid" plugin="Réseau" type="Numeric info command" required>

Power exchanged with the grid: positive when the home buys, negative when it exports. If your meter gives two values (Linky), the imported power

</Option>

<Option name="Grid: export" plugin="Réseau : injection" type="Numeric info command">

Exported power, if your meter gives it in a separate command (positive value)

</Option>

<Option name="Solar" plugin="Solaire" type="Numeric info command">

Power produced by the panels

</Option>

<Option name="Battery" plugin="Batterie" type="Numeric info command">

Battery power: positive when it feeds the home, negative when it charges. With two commands, the discharging power

</Option>

<Option name="Battery: charging" plugin="Batterie : charge" type="Numeric info command">

Charging power, if it is in a separate command (positive value)

</Option>

<Option name="Battery level" plugin="Niveau de la batterie" type="Numeric info command">

Battery charge, in %

</Option>

<Option name="Home" plugin="Maison" type="Numeric info command">

Home consumption, if it is measured. Otherwise it is computed from the other powers

</Option>

<Option name="Today's production" plugin="Production du jour" type="Numeric info command">

Energy produced today (kWh or Wh)

</Option>

<Option name="Today's import" plugin="Soutirage du jour" type="Numeric info command">

Energy bought today (kWh or Wh)

</Option>

<Option name="Today's export" plugin="Injection du jour" type="Numeric info command">

Energy exported today (kWh or Wh)

</Option>

<Option name="Today's consumption" plugin="Consommation du jour" type="Numeric info command">

Energy used by the home today (kWh or Wh). With a battery, it is needed for today's self-sufficiency

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Grid: reversed direction" plugin="Réseau : sens inversé" type="Checkbox">

Turn on if the Grid command is negative when the home buys. No effect with a separate export command

</Option>

<Option name="Battery: reversed direction" plugin="Batterie : sens inversé" type="Checkbox">

Turn on if the Battery command is positive while charging. No effect with a separate charging command

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#value#` | Home consumption, in W |
| `#solar#` | Solar production, in W |
| `#grid#` | Grid, in W (negative = export) |
| `#battery#` | Battery, in W (negative = charging) |
| `#level#` | Battery level, in % |
| `#autonomy#` | Today's self-sufficiency, in % |

<!-- AUTO:CONFIG:END -->
