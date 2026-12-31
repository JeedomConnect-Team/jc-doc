---
title: "Group of windows"
hide_title: true
description: "Several windows in a single widget: how many are open, and which ones."
------
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="group-window" name="Group of windows" plugin="Groupe de fenêtres" summary="Several windows in a single widget: how many are open, and which ones." family="Shutters, doors and windows" familyId="ouvrants" />

<WidgetShots type="group-window" name="Group of windows" />

<AtGlance view="The list of windows, the open ones first." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Settings {#réglages}

<Options>

<Option name="Widgets" type="List of widgets" required>

List of windows to be managed

Accepted widgets: [Window](./window.md)

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#openNb#` | Number of open windows |
| `#closedNb#` | Number of closed windows |
| `#total#` | Number of windows |

<!-- AUTO:CONFIG:END -->
