---
title: "Garage door"
hide_title: true
description: "A garage door, with one command per direction or a single impulse command."
keywords: ["garage door"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="garage" name="Garage door" plugin="Porte de garage" summary="A garage door, with one command per direction or a single impulse command." family="Shutters, doors and windows" familyId="ouvrants" since="2.0.0" />

<WidgetShots type="garage" name="Garage door" />

<AtGlance tap="Closes the door if it is open, opens it if it is closed." view="The state of the door and its buttons: open, stop, close." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Status" plugin="Statut" type="Info command" required generic="GARAGE_STATE">

Door state: Closed=0, Open=1. Also understood: 252 closing, 253 stopped, 254 opening, 255 open, a position from 2 to 99 %, or the texts open, closed, opening, closing

</Option>

<Option name="Open" plugin="Ouvrir" type="Action command" generic="GB_OPEN">

Opens the door

</Option>

<Option name="Close" plugin="Fermer" type="Action command" generic="GB_CLOSE">

Closes the door

</Option>

<Option name="Stop" plugin="Arrêter" type="Action command">

Stops the moving door

</Option>

<Option name="Impulse" plugin="Impulsion" type="Action command" generic="GB_TOGGLE">

Single command that opens, stops or closes the door. Used when Open or Close is not set

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device, Control from the lock screen. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#statusText#` | Status 'Open', 'Closed', 'Opening...', 'Closing...' or 'Partly open' |

<!-- AUTO:CONFIG:END -->
