---
title: "Generic numeric"
hide_title: true
description: "Any number: level, flow, pressure, consumption..."
keywords: ["number", "value", "show a value", "sensor"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="generic-info-numeric" name="Generic numeric" plugin="Générique numérique" summary="Any number: level, flow, pressure, consumption..." family="Generic" familyId="generiques" />

<WidgetShots type="generic-info-numeric" name="Generic numeric" />

<AtGlance view="The value in large type and its curve, if the command is historized." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Status" plugin="Statut" type="Numeric info command" required>

The command to show

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Show the gauge" plugin="Afficher la jauge" type="Checkbox">

Shows a gauge with the value (Classic style)

</Option>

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
