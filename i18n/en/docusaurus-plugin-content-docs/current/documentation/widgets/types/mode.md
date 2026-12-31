---
title: "Mode"
hide_title: true
description: "The current mode (Day, Night, Holidays...) and one button per mode, for example with the Mode plugin."
------
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="mode" name="Mode" summary="The current mode (Day, Night, Holidays...) and one button per mode, for example with the Mode plugin." family="Everyday life" familyId="quotidien" />

<WidgetShots type="mode" name="Mode" />

<AtGlance tap="Opens the large view to choose a mode." view="One button per mode, with your icon if you chose one." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Mode info" plugin="Info mode" type="Text info command" required generic="MODE_STATE">

Current mode

</Option>

<Option name="Modes" type="List of commands" required generic="MODE_SET_STATE">

One action per mode, each with its name and its icon

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Content in the card" plugin="Contenu dans la carte" type="Checkbox">

Puts the buttons under the title of the card rather than on its right

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#value#` | Status command value |

<!-- AUTO:CONFIG:END -->
