---
title: "Water heater"
hide_title: true
description: "A water heater or a hot water tank: temperature, hot water available, setpoint, modes and consumption."
keywords: ["boiler", "hot water", "hot water tank"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="water-heater" name="Water heater" plugin="Chauffe-eau" summary="A water heater or a hot water tank: temperature, hot water available, setpoint, modes and consumption." family="Heating, air and water" familyId="climat" since="2.0.0" />

<WidgetShots type="water-heater" name="Water heater" />

<AtGlance tap="Turns the water heater on or off, if it has these commands." view="A tank whose hot part follows the water available, the setpoint, the modes and the consumption." />
<!-- AUTO:HEADER:END -->

## Choosing the commands {#choisir-les-commandes}

Only the **State** is required. It can be:

- a number: 1 when the water heater is heating, 0 when stopped (the state of a contactor, for example)
- a text: “Chauffe” (heating), “Arrêt” (off), or any other word (“Veille”, “Attente”...), shown as standby

**Hot water available** can be in % or in liters. In liters, enter the capacity of the tank as the **maximum** of the command: without it, the widget counts on 100.

**Automatic creation** doesn't offer this type: Jeedom has no generic type for water heaters.

## Modes

Add one action per mode in **Modes**, with a name and a picture if you like. For the current mode to be highlighted, also choose the **Mode** info: its value must be **the name of one of the modes** of the widget (capitals and accents don't matter). If your equipment gives another value (`1`, `eco_plus`...), rename the modes to match it.

## Using it {#utilisation}

- **Tile**: the water temperature
- **Card**: the state, the setpoint with the - and + buttons, and the modes
- **Big widget** and details page: a tank whose hot part follows the water available, the temperature, the setpoint, the consumption, the modes and the history

In the car and in Android device controls, the widget turns on and off. The setpoint and the modes are set in the app.

:::note
Lowering the temperature of a tank encourages legionella. Follow the settings recommended by your manufacturer.
:::

In Dynamic style, several items can be hidden (the temperature, the setpoint, the modes, the consumption and the history) in the [widget customization](/docs/documentation/widgets/apparence#personnaliser).

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="State" plugin="Etat" type="Info command" required>

State of the water heater (Heating=1, Off=0), or a text (Heating, Standby, Off...)

</Option>

<Option name="Water temperature" plugin="Température de l'eau" type="Numeric info command">

Water temperature

</Option>

<Option name="Setpoint info" plugin="Info Consigne" type="Numeric info command">

Current setpoint

</Option>

<Option name="Setpoint" plugin="Consigne" type="Slider action command">

Slider that sets the setpoint

</Option>

<Option name="Turn on" plugin="Allumer" type="Action command">

Command to turn on

</Option>

<Option name="Turn off" plugin="Eteindre" type="Action command">

Command to turn off

</Option>

<Option name="Hot water available" plugin="Eau chaude disponible" type="Numeric info command">

Hot water left, in % or in liters (then set the maximum of the command)

</Option>

<Option name="Mode" type="Info command">

Current mode: the name of one of the modes below, as your device gives it

</Option>

<Option name="Modes" type="List of commands">

List of actions, one per mode (Auto, Forced, Away...)

</Option>

<Option name="Power" plugin="Puissance" type="Numeric info command">

Power used, in watts

</Option>

<Option name="Today's consumption" plugin="Consommation du jour" type="Numeric info command">

Energy used today

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device, Control from the lock screen. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#statusText#` | State shown by the widget |
| `#value#` | Water temperature |
| `#setpoint#` | Setpoint |
| `#level#` | Hot water available |
| `#mode#` | Current mode |
| `#power#` | Power |
| `#energy#` | Today's consumption |

<!-- AUTO:CONFIG:END -->
