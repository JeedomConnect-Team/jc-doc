---
title: "Group of alarms"
hide_title: true
description: "Several alarms together, to arm or disarm them all at once."
------
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="group-alarm" name="Group of alarms" plugin="Groupe d'alarmes" summary="Several alarms together, to arm or disarm them all at once." family="Security and presence" familyId="securite" />

<WidgetShots type="group-alarm" name="Group of alarms" />

<AtGlance tap="Disarms everything if at least one alarm is armed, otherwise arms everything." view="The “Arm all” and “Disarm all” buttons, then the list of alarms." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Settings {#réglages}

<Options>

<Option name="Widgets" type="List of widgets" required>

List of alarms to be managed

Accepted widgets: [Alarm](./alarm.md)

</Option>

<Option name="Secure the ON action" plugin="Sécuriser action ON" type="Security">

Asks for a confirmation, a fingerprint or a code before arming everything

</Option>

<Option name="Secure the OFF action" plugin="Sécuriser action OFF" type="Security">

Asks for a confirmation, a fingerprint or a code before disarming everything

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#armedNb#` | Number of armed alarms |
| `#alarmNb#` | Number of alarms on alert |
| `#total#` | Number of alarms in the group |

<!-- AUTO:CONFIG:END -->
