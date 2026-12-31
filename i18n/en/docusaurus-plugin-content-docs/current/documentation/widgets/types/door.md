---
title: "Door"
hide_title: true
description: "A door contact: open or closed, and since when."
------
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="door" name="Door" plugin="Porte" summary="A door contact: open or closed, and since when." family="Shutters, doors and windows" familyId="ouvrants" />

<WidgetShots type="door" name="Door" />

<AtGlance view="The state and, if the command is historized, the list of the latest openings." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Status" plugin="Statut" type="Binary info command" required generic="OPENING">

Door contact (0 / 1)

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
