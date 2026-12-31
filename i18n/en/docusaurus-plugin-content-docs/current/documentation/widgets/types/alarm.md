---
title: "Alarm"
hide_title: true
description: "An alarm: arm it, disarm it, choose a mode, and see whether it is triggered."
keywords: ["security", "arm", "intrusion"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="alarm" name="Alarm" plugin="Alarme" summary="An alarm: arm it, disarm it, choose a mode, and see whether it is triggered." family="Security and presence" familyId="securite" />

<WidgetShots type="alarm" name="Alarm" />

<AtGlance tap="Arms or disarms the alarm." view="One button per mode, and “Disarmed”. Tapping a mode selects it, then arms the alarm." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Enable" plugin="Actif" type="Binary info command" required generic="ALARM_ENABLE_STATE">

Alarm armed or not (0 / 1)

</Option>

<Option name="Status" plugin="Statut" type="Binary info command" generic="ALARM_STATE">

Alarm triggered or not (0 / 1)

</Option>

<Option name="Activate action" plugin="Action activer" type="Action command" generic="ALARM_ARMED">

Command to arm the alarm

</Option>

<Option name="Deactivate action" plugin="Action désactiver" type="Action command" generic="ALARM_RELEASED">

Command to disarm the alarm

</Option>

<Option name="Mode info" plugin="Info mode" type="Text info command" generic="ALARM_MODE">

Current mode

</Option>

<Option name="Modes" type="List of commands" generic="ALARM_SET_MODE">

One action per mode: Night, Away...

</Option>

<Option name="Immediate status" plugin="Statut immédiat" type="Binary info command">

Binary command for pre-arming / pre-alarm

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Modes on 1 line" plugin="Mode en ligne" type="Checkbox">

Displays the modes in a single scrolling line

</Option>

<Option name="Activation delay" plugin="Délais d'activation" type="Text">

Time in minutes to activation

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device, Control from the lock screen. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#statusText#` | Alarm status |

<!-- AUTO:CONFIG:END -->
