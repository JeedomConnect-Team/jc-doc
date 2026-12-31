---
title: "Humidity"
hide_title: true
description: "A humidity level, with its curve over the last 24 hours and today's extremes."
------
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="humidity" name="Humidity" plugin="Humidité" summary="A humidity level, with its curve over the last 24 hours and today's extremes." family="Sensors" familyId="capteurs" />

<WidgetShots type="humidity" name="Humidity" />

<AtGlance view="The value in large type and its curve, if the command is historized." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Status" plugin="Statut" type="Numeric info command" required generic="HUMIDITY">

The humidity, in %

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
