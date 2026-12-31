---
title: "Timer"
hide_title: true
description: "A timer from Jeedom or a device: time left, pause, resume and ready-made durations."
keywords: ["countdown", "cooking"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="timer" name="Timer" plugin="Minuteur" summary="A timer from Jeedom or a device: time left, pause, resume and ready-made durations." family="Everyday life" familyId="quotidien" since="2.0.0" />

<WidgetShots type="timer" name="Timer" />

<AtGlance tap="Pauses the timer, or resumes it." view="A dial that empties. When stopped, the choice of the duration." />
<!-- AUTO:HEADER:END -->

## Choosing the commands {#choisir-les-commandes}

This widget shows a timer **managed by Jeedom or by your equipment**: timer plugin, oven, washing machine, smart speaker... It doesn't create a timer in the app and doesn't make the phone ring.

- **Time left** is the only required command: a number, or a text like `12:30` or `1:05:00`
- **Unit**: for a number, the widget uses the unit of the command, otherwise seconds. If the time shown is 60 times too large or too small, choose the unit in this option
- **Total duration** is used to draw the progress
- **Start** is a slider: the widget offers durations between its minimum and its maximum

Between two values sent by Jeedom, the widget counts down by itself. Your command doesn't need to change every second: an update when it starts, pauses and stops is enough.

## State of the timer {#etat-du-minuteur}

The **State** is useful if your timer can be paused. The widget reads 1 as “running” and 0 as “paused”, or a text containing “pause”. If the timer moves on while the widget shows “Paused”, check **Invert** in the settings of this command.

Without this command, a timer with time left is considered to be running.

With Jeedom's “Minuterie” (timer) generic types, **Automatic creation** fills in the widget. The **Cancel** command must be chosen by hand.

## Using it {#utilisation}

- **Card**: the time left and a progress bar. When stopped, durations to tap to start
- **Big widget** and details page: a dial that empties, with pause, resume and cancel. When stopped, choose one of the durations offered or set yours with - and +

In the car and in Android device controls, the widget only shows the state and the minutes left.

In Dynamic style, several items can be hidden (the buttons and the durations offered) in the [widget customization](/docs/documentation/widgets/apparence#personnaliser).

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Time left" plugin="Temps restant" type="Info command" required generic="TIMER">

Time left, in seconds or in minutes (see Unit), or as hh:mm:ss

</Option>

<Option name="State" plugin="Etat" type="Info command" generic="TIMER_STATE">

State of the timer (Running=1, Paused=0). Without it, a timer with time left is running

</Option>

<Option name="Total duration" plugin="Durée totale" type="Info command">

Duration set, in the same unit as the time left

</Option>

<Option name="Start" plugin="Démarrer" type="Slider action command" generic="SET_TIMER">

Slider that starts the timer for the duration chosen

</Option>

<Option name="Pause" plugin="Mettre en pause" type="Action command" generic="TIMER_PAUSE">

Command to pause

</Option>

<Option name="Resume" plugin="Reprendre" type="Action command" generic="TIMER_RESUME">

Command to resume after a pause

</Option>

<Option name="Cancel" plugin="Annuler" type="Action command">

Stops the timer and resets it

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Unit" plugin="Unité" type="List of choices">

Unit of the durations. If empty, the commands' one, or seconds

Choices: Seconds, Minutes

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
| `#duration#` | Total duration |

<!-- AUTO:CONFIG:END -->
