---
title: "Generic slider"
hide_title: true
description: "Anything set with a slider, or a time to choose."
keywords: ["slider", "range"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="generic-slider" name="Generic slider" plugin="Générique slider" summary="Anything set with a slider, or a time to choose." family="Generic" familyId="generiques" />

<WidgetShots type="generic-slider" name="Generic slider" />

<AtGlance tap="For a time only: opens the time picker." drag="Left or right: sets the value." view="A large bar to slide." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Action" type="Slider action command" required>

Slider command to set

</Option>

<Option name="Status" plugin="Statut" type="Numeric info command" required>

Current value

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Time in Jeedom format" plugin="Heure au format Jeedom" type="Checkbox">

The value is a time in Jeedom's format, from 0 to 2359 (645 = 6:45 am). The widget then offers a time picker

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
