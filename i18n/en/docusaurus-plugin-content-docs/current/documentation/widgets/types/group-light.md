---
title: "Group of lights"
hide_title: true
description: "Several lights together, to control them all at once or one by one."
keywords: ["lights", "lighting", "turn everything off"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="group-light" name="Group of lights" plugin="Groupe de lumières" summary="Several lights together, to control them all at once or one by one." family="Lighting and plugs" familyId="eclairage" />

<WidgetShots type="group-light" name="Group of lights" />

<AtGlance tap="Turns everything off if at least one light is on, otherwise turns everything on." drag="Left or right: sets the brightness of the dimmable lights." view="The control for the whole group, then the list of lights. Tap a row to open the light, its icon to turn it on or off." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Settings {#réglages}

<Options>

<Option name="Widgets" type="List of widgets" required>

List of lights to be managed

Accepted widgets: [On/Off light](./single-light-switch.md), [Dimmable light](./single-light-dim.md), [Color light](./single-light-color.md)

</Option>

<Option name="Auto background" plugin="Arrière plan automatique" type="Checkbox">

The background of the widget follows the state or the color of the device (Classic style)

</Option>

<Option name="Secure the ON action" plugin="Sécuriser action ON" type="Security">

Asks for a confirmation, a fingerprint or a code before turning everything on

</Option>

<Option name="Secure the OFF action" plugin="Sécuriser action OFF" type="Security">

Asks for a confirmation, a fingerprint or a code before turning everything off

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#statusText#` | Status 'Off' or 'On' |
| `#onNb#` | Number of lights on |
| `#offNb#` | Number of lights off |
| `#total#` | Number of lights |

<!-- AUTO:CONFIG:END -->
