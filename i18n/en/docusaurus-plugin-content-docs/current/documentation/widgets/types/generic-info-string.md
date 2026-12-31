---
title: "Generic text"
hide_title: true
description: "Any text given by Jeedom."
keywords: ["text", "show a value"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="generic-info-string" name="Generic text" plugin="Générique texte" summary="Any text given by Jeedom." family="Generic" familyId="generiques" />

<WidgetShots type="generic-info-string" name="Generic text" />

<AtGlance view="The text and, if the command is historized, the list of the latest texts." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Status" plugin="Statut" type="Text info command" required>

The command to show

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Status text" plugin="Texte statut" type="Text">

Text shown instead of the value. Write `#value#` where you want the value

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
