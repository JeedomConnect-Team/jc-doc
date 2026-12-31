---
title: "Thermostat"
hide_title: true
description: "A thermostat: room temperature, setpoint and modes. Works with Jeedom's Thermostat plugin."
keywords: ["heating", "radiator", "boiler", "setpoint"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="thermostat" name="Thermostat" summary="A thermostat: room temperature, setpoint and modes. Works with Jeedom's Thermostat plugin." family="Heating, air and water" familyId="climat" />

<WidgetShots type="thermostat" name="Thermostat" />

<AtGlance tap="Opens the large view to choose a mode, if the thermostat has any." view="A dial to set the setpoint, the room temperature and the modes." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Status" plugin="Statut" type="Info command" required generic="THERMOSTAT_STATE">

State of the thermostat: a text (Heating, Stopped...) or 0 / 1

</Option>

<Option name="Setpoint" plugin="Consigne" type="Slider action command" required generic="THERMOSTAT_SET_SETPOINT">

Slider that sets the setpoint. With the Thermostat plugin, it is the “Thermostat” command

</Option>

<Option name="Setpoint info" plugin="Info Consigne" type="Numeric info command" required generic="THERMOSTAT_SETPOINT">

Current setpoint

</Option>

<Option name="Indoor temperature" plugin="Température intérieure" type="Numeric info command" required generic="THERMOSTAT_TEMPERATURE">

Room temperature

</Option>

<Option name="Outdoor temperature" plugin="Température extérieure" type="Numeric info command" generic="THERMOSTAT_TEMPERATURE_OUTDOOR">

Outdoor temperature

</Option>

<Option name="Mode info" plugin="Info Mode" type="Text info command" generic="THERMOSTAT_MODE">

Current mode

</Option>

<Option name="Modes" type="List of commands" generic="THERMOSTAT_SET_MODE">

One action per mode: Comfort, Eco, Frost protection...

</Option>

<Option name="Power" plugin="Puissance" type="Numeric info command">

Heating power, in %

</Option>

<Option name="Locked info" plugin="Info verrou" type="Binary info command" generic="THERMOSTAT_LOCK">

Tells whether the thermostat is locked (0 / 1). The setpoint can then no longer be changed

</Option>

<Option name="Lock" plugin="Verrouillage" type="Action command" generic="THERMOSTAT_SET_LOCK">

Command to lock the thermostat

</Option>

<Option name="Unlock" plugin="Déverrouillage" type="Action command" generic="THERMOSTAT_SET_UNLOCK">

Command to unlock the thermostat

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
| `#lockText#` | Status 'Locked' or 'Unlocked' |

<!-- AUTO:CONFIG:END -->
