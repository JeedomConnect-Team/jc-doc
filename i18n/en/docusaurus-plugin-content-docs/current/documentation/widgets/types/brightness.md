---
title: "Brightness"
hide_title: true
description: "A light level in lux, with its curve over the last 24 hours and today's extremes."
keywords: ["lux", "light level", "luminosity"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="brightness" name="Brightness" plugin="Luminosité" summary="A light level in lux, with its curve over the last 24 hours and today's extremes." family="Sensors" familyId="capteurs" />

<WidgetShots type="brightness" name="Brightness" />

<AtGlance view="The value in large type and its curve, if the command is historized." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Status" plugin="Statut" type="Numeric info command" required generic="BRIGHTNESS">

The light level, in lux

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Show history" plugin="Afficher historique" type="Checkbox">

Shows the curve behind the widget

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#value#` | Status command value |

<!-- AUTO:CONFIG:END -->
