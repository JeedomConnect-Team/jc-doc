---
title: "Generic switch"
hide_title: true
description: "Anything with a command to turn on, one to turn off and a state."
keywords: ["toggle", "on off"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="generic-switch" name="Generic switch" plugin="Générique switch" summary="Anything with a command to turn on, one to turn off and a state." family="Generic" familyId="generiques" />

<WidgetShots type="generic-switch" name="Generic switch" />

<AtGlance tap="Turns on or off." view="A large switch, to tap or slide." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="ON action" plugin="Action ON" type="Action command" required>

Command to turn on

</Option>

<Option name="OFF action" plugin="Action OFF" type="Action command" required>

Command to turn off

</Option>

<Option name="Status" plugin="Statut" type="Binary info command" required>

Current state (0 / 1)

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Text 0" plugin="Texte 0" type="Text">

Text displayed when value is 0

</Option>

<Option name="Text 1" plugin="Texte 1" type="Text">

Text displayed when value is 1

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device, Control from the lock screen. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#value#` | Status command value |

<!-- AUTO:CONFIG:END -->
