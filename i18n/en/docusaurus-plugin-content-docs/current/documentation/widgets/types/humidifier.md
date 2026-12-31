---
title: "Humidifier"
hide_title: true
description: "A humidifier or a dehumidifier: humidity, setpoint, tank and modes."
keywords: ["dehumidifier"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="humidifier" name="Humidifier" plugin="Humidificateur" summary="A humidifier or a dehumidifier: humidity, setpoint, tank and modes." family="Heating, air and water" familyId="climat" since="2.0.0" />

<WidgetShots type="humidifier" name="Humidifier" />

<AtGlance tap="Turns the device on or off." view="A dial with the humidity and the setpoint, the tank level and the modes." />
<!-- AUTO:HEADER:END -->

## Choosing the commands {#choisir-les-commandes}

The same widget is used for a **humidifier** and a **dehumidifier**: choose yours in **Type of device**.

No command is required, but the widget is mostly useful with **State** and **Measured humidity**. If your device doesn't measure the humidity, you can choose the command of another sensor in the room.

Without a **Setpoint**, the widget shows the measured humidity on a dial. With a setpoint, the dial is used to set it.

**Automatic creation** only fills in the setpoint: Jeedom has no generic type for the rest of the device.

## Tank {#réservoir}

The **Tank** command can be:

- a water level in %: the widget warns below 5% for a humidifier, above 95% for a dehumidifier
- an alert: 1 when the tank is empty (humidifier) or full (dehumidifier). If your device does the opposite, check **Invert** in the settings of the command

## Modes

Add one action per mode in **Modes**, with a name and a picture if you like. For the current mode to be highlighted, also choose the **Mode** info: its value must be **the name of one of the modes** of the widget (capitals and accents don't matter). If your equipment gives another value (`1`, `eco_plus`...), rename the modes to match it.

## Using it {#utilisation}

- Tapping the icon turns the device on or off
- **Card**: the humidity, the state, the setpoint with the - and + buttons, and the modes. “Tank empty” or “Tank full” replaces the state when something needs doing
- **Big widget** and details page: the dial, the tank level, the power, the modes and the history of the humidity

In the car and in Android device controls, the widget turns on and off. The setpoint and the modes are set in the app.

In Dynamic style, several items can be hidden (the humidity, the setpoint, the tank, the modes and the history) in the [widget customization](/docs/documentation/widgets/apparence#personnaliser).

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="State" plugin="Etat" type="Info command">

State of the device (On=1, Off=0)

</Option>

<Option name="Measured humidity" plugin="Humidité mesurée" type="Numeric info command">

Humidity of the room in %

</Option>

<Option name="Setpoint info" plugin="Info Consigne" type="Numeric info command" generic="HUMIDITY_SETPOINT">

Current setpoint

</Option>

<Option name="Setpoint" plugin="Consigne" type="Slider action command" generic="HUMIDITY_SET_SETPOINT">

Slider that sets the setpoint

</Option>

<Option name="Turn on" plugin="Allumer" type="Action command">

Command to turn on

</Option>

<Option name="Turn off" plugin="Eteindre" type="Action command">

Command to turn off

</Option>

<Option name="Tank" plugin="Réservoir" type="Info command">

Water level in %, or alert (1 = tank empty for a humidifier, full for a dehumidifier)

</Option>

<Option name="Mode" type="Info command">

Current mode: the name of one of the modes below, as your device gives it

</Option>

<Option name="Modes" type="List of commands">

List of actions, one per mode (Auto, Night, Turbo...)

</Option>

<Option name="Power" plugin="Puissance" type="Numeric info command">

Power used, in watts

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Type of device" plugin="Type d'appareil" type="List of choices">

Humidifier if empty

Choices: Humidifier, Dehumidifier

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device, Control from the lock screen. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#statusText#` | State shown by the widget |
| `#value#` | Measured humidity |
| `#setpoint#` | Setpoint |
| `#level#` | Tank level |
| `#mode#` | Current mode |
| `#power#` | Power |

<!-- AUTO:CONFIG:END -->
