---
title: "Shutter"
hide_title: true
description: "A roller shutter or a blind, with its position, and its slats if it has any."
keywords: ["blind", "roller shutter", "venetian blind", "slats", "awning"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="shutter" name="Shutter" plugin="Volet" summary="A roller shutter or a blind, with its position, and its slats if it has any." family="Shutters, doors and windows" familyId="ouvrants" />

<WidgetShots type="shutter" name="Shutter" />

<AtGlance tap="Closes the shutter if it is open, opens it if it is closed." drag="Up or down: sets the position, if your shutter has a position command." view="A window with the shutter at the right height, the open, stop and close buttons, and ready-made positions." />
<!-- AUTO:HEADER:END -->

## Blind with slats {#store-à-lamelles}

<WidgetShots type="shutter" only="tilt" name="Blind with slats" label="Large view of a blind with slats" />

From version 2.0.0, a shutter can also control the slats of a blind (venetian blind, tilting sun shade). All these commands are optional: fill in those your equipment offers.

- **Slats** gives the tilt. With a numeric command, the minimum value is slats closed and the maximum is slats open; if yours works the other way round, check the “Invert” option of the command.
- **Tilt the slats** adds a slider, **Open the slats** and **Close the slats** add two buttons.

These settings are in the details view of the widget and, with the Dynamic style, in its large view, where the slats drawn follow their tilt. On the grid, sliding on the widget always sets the position of the blind.

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Status" plugin="Statut" type="Info command" generic="FLAP_STATE">

Position of the shutter (a number), or open / closed (0 / 1)

</Option>

<Option name="Up" plugin="Monter" type="Action command" required generic="FLAP_UP">

Command to open the shutter

</Option>

<Option name="Down" plugin="Descendre" type="Action command" required generic="FLAP_DOWN">

Command to close the shutter

</Option>

<Option name="Stop" type="Action command" generic="FLAP_STOP">

Command to stop the shutter while it moves

</Option>

<Option name="Position" type="Slider action command" generic="FLAP_SLIDER">

Slider that sets the position. Needed to slide your finger on the widget

</Option>

<Option name="Slats" plugin="Lamelles" type="Info command" generic="FLAP_BSO_STATE">

Slatted blind: tilt of the slats (numeric: 0 = closed, maximum = open, or binary)

</Option>

<Option name="Tilt the slats" plugin="Incliner les lamelles" type="Slider action command">

Slatted blind: tilt command (slider). Needs the numeric state of the slats

</Option>

<Option name="Open the slats" plugin="Ouvrir les lamelles" type="Action command" generic="FLAP_BSO_UP">

Slatted blind: command to open the slats

</Option>

<Option name="Close the slats" plugin="Fermer les lamelles" type="Action command" generic="FLAP_BSO_DOWN">

Slatted blind: command to close the slats

</Option>

<Option name="Power" plugin="Puissance" type="Numeric info command" generic="POWER">

Power used, in watts

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device, Control from the lock screen. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#statusText#` | Status 'Open' or 'Closed' |
| `#value#` | Percentage of opening |

<!-- AUTO:CONFIG:END -->
