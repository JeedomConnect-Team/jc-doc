---
title: "PIR"
hide_title: true
description: "A motion sensor: idle or in alert, and since when."
keywords: ["motion", "detector", "presence"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="pir" name="PIR" summary="A motion sensor: idle or in alert, and since when." family="Security and presence" familyId="securite" />

<WidgetShots type="pir" name="PIR" />

<AtGlance view="The state and, if the command is historized, the list of the latest detections." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Status" plugin="Statut" type="Binary info command" required generic="PRESENCE">

State of the sensor (0 / 1)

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
