---
title: "Scenario"
hide_title: true
description: "A Jeedom scenario: run it, and see when it last ran."
------
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="scenario" name="Scenario" plugin="Scénario" summary="A Jeedom scenario: run it, and see when it last ran." family="Everyday life" familyId="quotidien" />

<WidgetShots type="scenario" name="Scenario" />

<AtGlance tap="Runs the scenario." view="A button to run or stop the scenario. The details page lets you enable it, disable it and read its logs." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Scenario" plugin="Scénario" type="Scenario" required>

The scenario to run

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device, Control from the lock screen. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#active#` | Enabled scenario (0 or 1) |
| `#running#` | In progress (0 or 1) |

<!-- AUTO:CONFIG:END -->
