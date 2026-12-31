---
title: "Sliding gate"
hide_title: true
description: "A sliding gate, with a partial opening for pedestrians if it has one."
keywords: ["gate", "pedestrian gate"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="frontgate" name="Sliding gate" plugin="Portail coulissant" summary="A sliding gate, with a partial opening for pedestrians if it has one." family="Shutters, doors and windows" familyId="ouvrants" />

<WidgetShots type="frontgate" name="Sliding gate" />

<AtGlance tap="Closes the gate if it is open, opens it if it is closed." view="The state of the gate and its buttons: open, pedestrian, close." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Status" plugin="Statut" type="Info command" generic="BARRIER_STATE">

Gate status (Closed=0, Open=1, Pedestrian=2 [optional])

</Option>

<Option name="Open" plugin="Ouvrir" type="Action command" required generic="GB_OPEN">

Full opening of the gate

</Option>

<Option name="Close" plugin="Fermer" type="Action command" required generic="GB_CLOSE">

Closing the gate

</Option>

<Option name="Pedestrian" plugin="Piéton" type="Action command">

Partial opening, for pedestrians

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device, Control from the lock screen. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#statusText#` | Status 'Open', 'Closed' or 'Pedestrian' |

<!-- AUTO:CONFIG:END -->
