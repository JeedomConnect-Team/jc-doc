---
title: "Plug"
hide_title: true
description: "A controlled plug, with the power of the appliance plugged into it."
keywords: ["smart plug", "power strip", "socket", "outlet"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="plug" name="Plug" plugin="Prise" summary="A controlled plug, with the power of the appliance plugged into it." family="Lighting and plugs" familyId="eclairage" />

<WidgetShots type="plug" name="Plug" />

<AtGlance tap="Turns the plug on or off." view="A large switch and the power in watts." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Turn on" plugin="Allumer" type="Action command" required generic="ENERGY_ON">

Command to turn on

</Option>

<Option name="Turn off" plugin="Eteindre" type="Action command" required generic="ENERGY_OFF">

Command to turn off

</Option>

<Option name="Status" plugin="Statut" type="Binary info command" required generic="ENERGY_STATE">

State of the plug (0 / 1)

</Option>

<Option name="Power" plugin="Puissance" type="Numeric info command" generic="POWER">

Power used, in watts

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Show history" plugin="Afficher historique" type="Checkbox">

Shows the curve behind the widget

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
