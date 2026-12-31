---
title: "Robot"
hide_title: true
description: "A robot vacuum or lawn mower: state, battery, start, return to base, rooms and programs."
keywords: ["vacuum", "lawn mower", "Roborock", "Landroid"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="robot" name="Robot" summary="A robot vacuum or lawn mower: state, battery, start, return to base, rooms and programs." family="Everyday life" familyId="quotidien" since="2.0.0" />

<WidgetShots type="robot" name="Robot" />

<AtGlance tap="Starts the robot, pauses it, or sets it off again." view="The robot in motion, its commands, the battery, the rooms and the modes." />
<!-- AUTO:HEADER:END -->

## Choosing the commands {#choisir-les-commandes}

This widget suits a robot vacuum or mop and, with **Type of device** set to the lawn mower, a robot lawn mower.

Only the **Start** command is required. The others depend on your robot:

| Your robot | Commands to choose |
|---|---|
| Start and stop only | **Start**, **Return to base**, and if possible **State** and **Docked** |
| Connected vacuum | **State**, **Battery**, **Start**, **Pause**, **Stop**, **Return to base** |
| Cleaning by room | the same, with one action per room in **Rooms and programs** and the **Current room** info |
| Lawn mower | **State**, **Battery**, **Start**, **Pause**, **Return to base** |

Jeedom only has generic types for the base and the battery: the other commands must be chosen by hand.

- **Resume** is only useful if your robot has a command other than **Start** to set off again after a pause
- **Dustbin full** and **Error** are shown in red in the large view
- For the wear of the brushes, the filter or the blades, use the **Additional widgets**: they show in the details page

## State of the robot {#etat}

Each brand gives the state in its own way. The widget recognizes:

- a **text** in French or English: `Nettoyage`, `En charge`, `Retour à la base`, `cleaning`, `docked`, `paused`...
- the **code** of a Roborock or Xiaomi vacuum, or that of a Landroid lawn mower (then choose the lawn mower in **Type of device**)
- a **binary** command: 1 = running

From it, it works out one of these states: cleaning (or mowing), paused, returning to its base, docked, charging, stopped, in error. For a vacuum with a station, it also tells when the station empties the bin, or washes or dries the mop.

A text that isn't recognized is shown as it is, and all the commands remain available.

:::tip A code from another brand
The codes of another brand may be misread. Create an info command of type **Autre** (other) in an equipment of the Virtuel plugin, which turns the code into a text, and choose it as **State**. For example, with the command that gives the code instead of `#1234#`:

`(#1234# == 3) ? "cleaning" : ((#1234# == 5) ? "charging" : "stopped")`
:::

If the state doesn't tell that the robot is on its base or charging, add the **Docked** and **Charging** commands.

## Modes

Add one action per mode or per suction power in **Modes**. For the current mode to be highlighted, also choose the **Mode** info: its value must be **the name of one of the modes** of the widget (capitals and accents don't matter).

## Using it {#utilisation}

In Dynamic style:

- **Tile and card**: the state and the battery. Tapping the icon starts the robot, pauses it if it is working (or stops it, if it has no pause command), or sets it off again if it is paused
- **Card**: the start / pause and return to base buttons, then the rooms and programs
- **Large view**: the robot moves on the floor or the lawn while it works, and goes back to its base when it returns (unless your phone is set to reduce animations). The drawing illustrates its state, it isn't its real position. Below: the commands, the battery, the area, the duration, the rooms and programs, the modes

The widget turns red when the robot is in error, with the text or the code of the error.

In the car and in Android device controls, the widget starts the robot or sends it back to its base. Without a **Return to base** command, it stops it or pauses it.

In Dynamic style, several items can be hidden (the commands, the battery and the measurements, the rooms, programs and modes) in the [widget customization](/docs/documentation/widgets/apparence#personnaliser).

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="State" plugin="Etat" type="Info command">

What the robot does: a text (cleaning, charging, docked...), the code of a Roborock, a Xiaomi or a Landroid, or Running=1

</Option>

<Option name="Docked" plugin="Sur sa base" type="Info command" generic="DOCK_STATE">

Docked=1. Useful if the state doesn't say it

</Option>

<Option name="Battery" plugin="Batterie" type="Numeric info command" generic="BATTERY">

Battery level in %

</Option>

<Option name="Charging" plugin="En charge" type="Info command" generic="BATTERY_CHARGING">

Charging=1

</Option>

<Option name="Start" plugin="Démarrer" type="Action command" required>

Command to start the robot

</Option>

<Option name="Resume" plugin="Reprendre" type="Action command">

Resumes after a pause, if it isn't the same command as Start

</Option>

<Option name="Pause" plugin="Mettre en pause" type="Action command">

Command to pause the robot

</Option>

<Option name="Stop" plugin="Arrêter" type="Action command">

Command to stop the robot

</Option>

<Option name="Return to base" plugin="Retour à la base" type="Action command" generic="DOCK">

Command to send the robot back to its base

</Option>

<Option name="Locate" plugin="Localiser" type="Action command">

Makes the robot beep or speak

</Option>

<Option name="Rooms and programs" plugin="Pièces et programmes" type="List of commands">

List of actions: clean the kitchen, the whole floor, mow the edges...

</Option>

<Option name="Mode" type="Info command">

Current mode: the name of one of the modes below, as your device gives it

</Option>

<Option name="Modes" type="List of commands">

List of actions, one per mode or suction level (Quiet, Standard, Turbo...)

</Option>

<Option name="Error" plugin="Erreur" type="Info command">

Text of the error, or its code. Empty or 0 without an error

</Option>

<Option name="Dustbin full" plugin="Bac à poussière plein" type="Info command">

Full=1

</Option>

<Option name="Current room" plugin="Pièce en cours" type="Info command">

Name of the room the robot is in

</Option>

<Option name="Area" plugin="Surface" type="Numeric info command">

Area cleaned or mowed

</Option>

<Option name="Duration" plugin="Durée" type="Info command">

Duration of the cleaning or mowing, in minutes unless the unit of the command is s or h

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Type of device" plugin="Type d'appareil" type="List of choices">

Robot vacuum if empty

Choices: Robot vacuum, Robot mower

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device, Control from the lock screen. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#statusText#` | State shown by the widget |
| `#battery#` | Battery level |
| `#place#` | Room being cleaned |
| `#error#` | Current error |
| `#mode#` | Current mode |
| `#area#` | Area cleaned or mowed |
| `#duration#` | Duration |

<!-- AUTO:CONFIG:END -->
