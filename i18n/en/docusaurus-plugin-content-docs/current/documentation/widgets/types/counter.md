---
title: "Counter"
hide_title: true
description: "Anything you count: add, remove, reset, and track a goal."
keywords: ["count", "tally", "goal"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="counter" name="Counter" plugin="Compteur" summary="Anything you count: add, remove, reset, and track a goal." family="Everyday life" familyId="quotidien" since="2.0.0" />

<WidgetShots type="counter" name="Counter" />

<AtGlance view="A ring that fills up to the goal, the buttons, and the history if the command is historized." />
<!-- AUTO:HEADER:END -->

## Choosing the commands {#choisir-les-commandes}

This widget suits anything you count: glasses of water, coffees, people passing by, washing cycles...

- **Value** is the only required command
- **Add**, **Remove** and **Reset** are actions of your equipment. The widget doesn't calculate anything itself: it sends them, then shows the new value
- **Goal** is a number you write. The widget then shows the progress, what is left, then “Goal reached”

:::tip Creating a counter with a virtual equipment
In a virtual equipment, create a numeric info “Number”, then actions that change it, with the values `#[Room][Counter][Number]# + 1`, `#[Room][Counter][Number]# - 1` and `0`. To start from zero every night, run the last one from a scenario.
:::

**Automatic creation** doesn't offer this type.

## Using it {#utilisation}

- **Card**: the value, the - and + buttons, and the progress if there is a goal
- **Big widget** and details page: a ring that fills up to the goal, the three buttons, and the history if the command is historized

In the car and in Android device controls, the widget only shows the value.

In Dynamic style, several items can be hidden (the buttons and the history) in the [widget customization](/docs/documentation/widgets/apparence#personnaliser).

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Value" plugin="Valeur" type="Numeric info command" required>

Value of the counter

</Option>

<Option name="Add" plugin="Ajouter" type="Action command">

Command that adds 1

</Option>

<Option name="Remove" plugin="Enlever" type="Action command">

Command that removes 1

</Option>

<Option name="Reset" plugin="Remettre à zéro" type="Action command">

Command that resets the counter

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Goal" plugin="Objectif" type="Text">

Value to reach (a number): the widget then shows the progress

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device, Control from the lock screen. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#statusText#` | State shown by the widget |
| `#value#` | Value |
| `#goal#` | Goal |

<!-- AUTO:CONFIG:END -->
