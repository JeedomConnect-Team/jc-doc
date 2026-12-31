---
title: "Geolocation group"
hide_title: true
description: "Several positions on the same map: the whole family at a glance."
------
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="group-geoloc" name="Geolocation group" plugin="Groupe de géolocalisation" summary="Several positions on the same map: the whole family at a glance." family="Summaries, curves and maps" familyId="synthese" />

<WidgetShots type="group-geoloc" name="Geolocation group" />

<AtGlance page="The map in full screen, with everyone on it." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Settings {#réglages}

<Options>

<Option name="Geolocation" plugin="Géolocalisation" type="List of widgets" required>

List of geolocations to be managed

Accepted widgets: [Geolocation](./geoloc.md)

</Option>

<Option name="Zoom factor" plugin="Facteur de zoom" type="Text">

Positive number setting the zoom computed between the outermost points (default 1.2)

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |

<!-- AUTO:CONFIG:END -->
