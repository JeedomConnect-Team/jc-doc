---
title: "Color light"
hide_title: true
description: "A light whose color you choose. The widget takes the color of the light."
keywords: ["lamp", "bulb", "lighting", "RGB", "LED", "color", "light"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="single-light-color" name="Color light" plugin="Lumière de couleurs" summary="A light whose color you choose. The widget takes the color of the light." family="Lighting and plugs" familyId="eclairage" />

<WidgetShots type="single-light-color" name="Color light" />

<AtGlance tap="Turns the light on or off." drag="Left or right: sets the brightness." view="The brightness, the color wheel, ready-made colors and the white setting." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Color action" plugin="Couleur action" type="Color action command" required generic="LIGHT_SET_COLOR">

Command that chooses the color

</Option>

<Option name="Color info" plugin="Info Couleur" type="Text info command" required generic="LIGHT_COLOR">

Colour of Light

</Option>

<Option name="ON action" plugin="Action ON" type="Action command" generic="LIGHT_ON">

Command to turn on

</Option>

<Option name="OFF action" plugin="Action OFF" type="Action command" generic="LIGHT_OFF">

Command to turn off

</Option>

<Option name="Status" plugin="Statut" type="Binary info command" generic="LIGHT_STATE_BOOL">

State of the light (0 / 1). Without it, the light is on as soon as its brightness is above 0

</Option>

<Option name="Intensity" plugin="Intensité" type="Slider action command" generic="LIGHT_SLIDER">

Slider that sets the brightness

</Option>

<Option name="Intensity info" plugin="Info Intensité" type="Numeric info command" generic="LIGHT_STATE">

Current brightness

</Option>

<Option name="White temperature" plugin="Température blanc" type="Slider action command" generic="LIGHT_SET_COLOR_TEMP">

Slider that sets the white temperature (warm or cool)

</Option>

<Option name="White temp. info" plugin="Info Temp. blanc" type="Numeric info command" generic="LIGHT_COLOR_TEMP">

Current white temperature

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
