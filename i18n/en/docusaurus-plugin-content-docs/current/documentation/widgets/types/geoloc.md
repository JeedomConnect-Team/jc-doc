---
title: "Geolocation"
hide_title: true
description: "The position of a phone, a car or a tracker on a map."
keywords: ["map", "GPS", "position", "location"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="geoloc" name="Geolocation" plugin="Géolocalisation" summary="The position of a phone, a car or a tracker on a map." family="Summaries, curves and maps" familyId="synthese" />

<WidgetShots type="geoloc" name="Geolocation" />

<AtGlance page="The map in full screen, with the zones and the trips." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Position" type="Text info command" required generic="GEOLOCATION">

String command in the form latitude,longitude

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Title" plugin="Titre" type="Text">

Title shown above the marker

</Option>

<Option name="Marker" plugin="Repère" type="Picture">

Customize the marker on the map

</Option>

<Option name="Color" plugin="Couleur" type="Color">

Customize the lines and marker colors

</Option>

<Option name="Zoom" type="Text">

Initial map zoom in meters (default 4000)

</Option>

<Option name="Animate the map" plugin="Animer la carte" type="Checkbox">

Move the map to each new position

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |

<!-- AUTO:CONFIG:END -->
