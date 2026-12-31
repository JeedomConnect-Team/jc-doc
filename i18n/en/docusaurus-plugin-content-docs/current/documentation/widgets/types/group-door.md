---
title: "Group of doors"
hide_title: true
description: "Several doors in a single widget: how many are open, and which ones."
------
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="group-door" name="Group of doors" plugin="Groupe de portes" summary="Several doors in a single widget: how many are open, and which ones." family="Shutters, doors and windows" familyId="ouvrants" />

<WidgetShots type="group-door" name="Group of doors" />

<AtGlance view="The list of doors, the open ones first." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Settings {#réglages}

<Options>

<Option name="Widgets" type="List of widgets" required>

List of doors to be managed

Accepted widgets: [Door](./door.md)

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#openNb#` | Number of open doors |
| `#closedNb#` | Number of closed doors |
| `#total#` | Number of doors |

<!-- AUTO:CONFIG:END -->
