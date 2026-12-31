---
title: "Generic binary"
hide_title: true
description: "Any 0 or 1 state, with your own texts."
keywords: ["sensor", "true false"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="generic-info-binary" name="Generic binary" plugin="Générique binaire" summary="Any 0 or 1 state, with your own texts." family="Generic" familyId="generiques" />

<WidgetShots type="generic-info-binary" name="Generic binary" />

<AtGlance view="The state and, if the command is historized, the list of the latest changes." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Status" plugin="Statut" type="Binary info command" required>

The command to show (0 / 1)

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

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#value#` | Status command value |

<!-- AUTO:CONFIG:END -->
