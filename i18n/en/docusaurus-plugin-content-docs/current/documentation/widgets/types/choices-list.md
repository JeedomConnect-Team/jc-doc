---
title: "Choice list"
hide_title: true
description: "A list command: the current choice, and the others within reach."
------
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="choices-list" name="Choice list" plugin="Liste de choix" summary="A list command: the current choice, and the others within reach." family="Generic" familyId="generiques" />

<WidgetShots type="choices-list" name="Choice list" />

<AtGlance tap="Opens the large view to choose." view="One button per choice of the list." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Action" type="List action command" required>

List command

</Option>

<Option name="Status" plugin="Statut" type="Info command" required>

Current choice

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |

<!-- AUTO:CONFIG:END -->
