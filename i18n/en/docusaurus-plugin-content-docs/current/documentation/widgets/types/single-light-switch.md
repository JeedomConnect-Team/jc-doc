---
title: "On/Off light"
hide_title: true
description: "A light that turns on and off, without dimming."
keywords: ["lamp", "bulb", "lighting", "switch", "light"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="single-light-switch" name="On/Off light" plugin="Lumière On/Off" summary="A light that turns on and off, without dimming." family="Lighting and plugs" familyId="eclairage" />

<WidgetShots type="single-light-switch" name="On/Off light" />

<AtGlance tap="Turns the light on or off." view="A large switch, to tap or slide, with the power if it is measured." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="ON action" plugin="Action ON" type="Action command" required generic="LIGHT_ON">

Command to turn on

</Option>

<Option name="OFF action" plugin="Action OFF" type="Action command" required generic="LIGHT_OFF">

Command to turn off

</Option>

<Option name="Status" plugin="Statut" type="Info command" required generic="LIGHT_STATE">

State of the light (0 / 1, or a brightness)

</Option>

<Option name="Power" plugin="Puissance" type="Numeric info command" generic="POWER">

Power used, in watts

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Auto background" plugin="Arrière plan automatique" type="Checkbox">

The background of the widget follows the state or the color of the device (Classic style)

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device, Control from the lock screen. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#statusText#` | Status 'Off' or 'On' |
| `#value#` | Status command value |

<!-- AUTO:CONFIG:END -->
