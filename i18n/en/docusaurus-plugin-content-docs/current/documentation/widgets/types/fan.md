---
title: "Ventilation"
hide_title: true
description: "A fan, a ventilation system, a cooker hood or an air purifier: power, speeds, oscillation and modes."
keywords: ["ventilation", "extractor", "air purifier"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="fan" name="Ventilation" summary="A fan, a ventilation system, a cooker hood or an air purifier: power, speeds, oscillation and modes." family="Heating, air and water" familyId="climat" since="2.0.0" />

<WidgetShots type="fan" name="Ventilation" />

<AtGlance tap="Turns the device on or off." drag="Left or right: sets the speed." view="A propeller spinning at the current speed, the oscillation, the modes and the power." />
<!-- AUTO:HEADER:END -->

## Choosing the commands {#choisir-les-commandes}

This widget suits a fan, a ventilation system, a cooker hood or an air purifier.

| Your device | Commands to choose |
|---|---|
| On and off only | **State**, **Turn on**, **Turn off** |
| Speed set with a slider | **State** (or **Speed**), **Set the speed** |
| Ventilation with one command per speed | **State**, and one action per speed in **Modes** (Low speed, High speed...) |

- **State** can be a simple 0 / 1, or directly the speed. If it doesn't give the speed, add the **Speed** command
- Without a **Turn on** or **Turn off** command, the widget uses the slider: maximum speed to turn on, minimum to turn off
- A slider with few positions (from 0 to 3 for example) gives one button per speed: “Speed 1”, “Speed 2”... Otherwise the speed is in %. Check the **minimum** and the **maximum** of the command

With Jeedom's “Ventilateur” (fan) generic types, **Automatic creation** fills in the state and the speed slider. The other commands must be chosen by hand.

## Modes

Add one action per mode in **Modes**, with a name and a picture if you like. For the current mode to be highlighted, also choose the **Mode** info: its value must be **the name of one of the modes** of the widget (capitals and accents don't matter). If your equipment gives another value (`1`, `eco_plus`...), rename the modes to match it.

## Using it {#utilisation}

In Dynamic style:

- Tapping the icon turns on or off, sliding on the widget sets the speed
- **Card**: the modes, as buttons
- **Large view**: the propeller spins faster as the device blows harder (unless your phone is set to reduce animations), with the speed, the oscillation, the modes and the power

In the car and in Android device controls, the widget turns on and off. The speed and the modes are set in the app.

In Dynamic style, several items can be hidden (the speeds, the buttons, the modes and the power) in the [widget customization](/docs/documentation/widgets/apparence#personnaliser).

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="State" plugin="Etat" type="Info command" required generic="FAN_SPEED_STATE">

State of the fan (Off=0), or its speed

</Option>

<Option name="Speed" plugin="Vitesse" type="Numeric info command">

Current speed, if the state doesn't give it

</Option>

<Option name="Turn on" plugin="Allumer" type="Action command">

Command to turn on. Without it, the widget uses the speed slider

</Option>

<Option name="Turn off" plugin="Eteindre" type="Action command">

Command to turn off. Without it, the widget uses the speed slider

</Option>

<Option name="Set the speed" plugin="Régler la vitesse" type="Slider action command" generic="FAN_SPEED">

Speed slider. With a range of 2 to 6 values (1, 2, 3...), the widget has one key per speed

</Option>

<Option name="Swing" plugin="Oscillation" type="Info command">

Oscillation running (0 / 1)

</Option>

<Option name="Turn oscillation on" plugin="Activer l'oscillation" type="Action command">

Command to turn the oscillation on

</Option>

<Option name="Turn oscillation off" plugin="Arrêter l'oscillation" type="Action command">

Command to turn the oscillation off

</Option>

<Option name="Mode" type="Info command">

Current mode: the name of one of the modes below, as your device gives it

</Option>

<Option name="Modes" type="List of commands">

List of actions, one per mode or speed (Low speed, High speed, Auto...)

</Option>

<Option name="Power" plugin="Puissance" type="Numeric info command">

Power used, in watts

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device, Control from the lock screen. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#statusText#` | State shown by the widget |
| `#speed#` | Speed |
| `#mode#` | Current mode |
| `#power#` | Power |

<!-- AUTO:CONFIG:END -->
