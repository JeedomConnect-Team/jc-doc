---
title: "Group of generic binaries"
hide_title: true
description: "Several 0 or 1 states in a single widget: how many are active, and which ones."
------
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="group-generic-info-binary" name="Group of generic binaries" plugin="Groupe de génériques binaires" summary="Several 0 or 1 states in a single widget: how many are active, and which ones." family="Generic" familyId="generiques" />

<WidgetShots type="group-generic-info-binary" name="Group of generic binaries" />

<AtGlance view="The list of states, the active ones first." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Settings {#réglages}

<Options>

<Option name="Widgets" type="List of widgets" required>

List of generic binaries to be managed

Accepted widgets: [Generic binary](./generic-info-binary.md)

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#nb0#` | Number of binaries equal to 0 |
| `#nb1#` | Number of binaries equal to 1 |
| `#total#` | Number of binaries |

<!-- AUTO:CONFIG:END -->
