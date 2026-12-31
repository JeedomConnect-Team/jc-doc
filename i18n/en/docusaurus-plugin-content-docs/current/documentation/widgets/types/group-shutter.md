---
title: "Group of shutters"
hide_title: true
description: "Several shutters together, to open or close them in one gesture."
------
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="group-shutter" name="Group of shutters" plugin="Groupe de volets" summary="Several shutters together, to open or close them in one gesture." family="Shutters, doors and windows" familyId="ouvrants" />

<WidgetShots type="group-shutter" name="Group of shutters" />

<AtGlance tap="Closes everything if at least one shutter is open, otherwise opens everything." drag="Up or down: sets the position of all the shutters." view="The control for the whole group, then the list of shutters, to control one by one." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Settings {#réglages}

<Options>

<Option name="Widgets" type="List of widgets" required>

List of shutters to be managed

Accepted widgets: [Shutter](./shutter.md)

</Option>

<Option name="Secure the Open action" plugin="Sécuriser action Ouvrir" type="Security">

Asks for a confirmation, a fingerprint or a code before opening all the shutters

</Option>

<Option name="Secure the Close action" plugin="Sécuriser action Fermer" type="Security">

Asks for a confirmation, a fingerprint or a code before closing all the shutters

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#openNb#` | Number of open shutters |
| `#closedNb#` | Number of closed shutters |
| `#total#` | Number of shutters |

<!-- AUTO:CONFIG:END -->
