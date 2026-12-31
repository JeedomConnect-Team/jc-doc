---
title: "Group of PIRs"
hide_title: true
description: "Several motion sensors in a single widget: how many are in alert, and which ones."
------
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="group-pir" name="Group of PIRs" plugin="Groupe de PIR" summary="Several motion sensors in a single widget: how many are in alert, and which ones." family="Security and presence" familyId="securite" />

<WidgetShots type="group-pir" name="Group of PIRs" />

<AtGlance view="The list of sensors, those in alert first." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Settings {#réglages}

<Options>

<Option name="Widgets" type="List of widgets" required>

List of sensors to be managed

Accepted widgets: [PIR](./pir.md)

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#alertNb#` | Number of PIRs on alert |
| `#normalNb#` | Number of PIRs at rest |
| `#total#` | Number of PIRs |

<!-- AUTO:CONFIG:END -->
