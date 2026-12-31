---
title: "Air conditioner"
hide_title: true
description: "An air conditioner: power, setpoint, modes, fan speed and swing."
keywords: ["AC", "aircon", "heat pump", "heating", "cooling"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="air-con" name="Air conditioner" plugin="Climatiseur" summary="An air conditioner: power, setpoint, modes, fan speed and swing." family="Heating, air and water" familyId="climat" />

<WidgetShots type="air-con" name="Air conditioner" />

<AtGlance tap="Turns the air conditioner on or off." view="A dial to set the setpoint, and the modes. Fan speed and swing are set in the details page." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="ON action" plugin="Action ON" type="Action command" required generic="AC_ON">

Command to turn on

</Option>

<Option name="OFF action" plugin="Action OFF" type="Action command" required generic="AC_OFF">

Command to turn off

</Option>

<Option name="Status" plugin="Statut" type="Info command" required generic="AC_STATE">

State of the air conditioner (0 / 1, or a number)

</Option>

<Option name="Setpoint" plugin="Consigne" type="Slider action command" required generic="AC_SET_TEMPERATURE">

Slider that sets the setpoint

</Option>

<Option name="Setpoint info" plugin="Info Consigne" type="Numeric info command" required generic="AC_TEMPERATURE">

Current setpoint

</Option>

<Option name="Temperature" plugin="Température" type="Numeric info command" generic="AC_INDOOR_TEMPERATURE">

Room temperature

</Option>

<Option name="Mode info" plugin="Info Mode" type="Text info command" generic="AC_MODE">

Current mode: the name of one of the actions of Modes

</Option>

<Option name="Modes" type="List of commands" generic="AC_SET_MODE">

One action per mode: Cool, Heat, Dry...

</Option>

<Option name="Mode selection" plugin="Choix de mode" type="List action command" generic="AC_SET_MODE">

List command that chooses the mode, instead of Modes

</Option>

<Option name="Fan speed info" plugin="Info Ventilation" type="Info command" generic="AC_FAN_MODE">

Fan speed, as a number or a text

</Option>

<Option name="Ventilation" type="Action command" generic="AC_SET_FAN_MODE">

Sets the fan speed: a slider if the info is a number, a list if it is a text

</Option>

<Option name="Swing info" plugin="Info Oscillation" type="Text info command">

Current vertical swing (a text)

</Option>

<Option name="Swing" plugin="Oscillation" type="List action command">

List command that sets the vertical swing

</Option>

<Option name="Horizontal swing info" plugin="Info Oscillation horizontale" type="Text info command">

Current horizontal swing (a text)

</Option>

<Option name="Horizontal swing" plugin="Oscillation horizontale" type="List action command">

List command that sets the horizontal swing

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Modes in card" plugin="Modes dans la carte" type="Checkbox">

Shows the modes on the card

</Option>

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

<!-- AUTO:CONFIG:END -->
