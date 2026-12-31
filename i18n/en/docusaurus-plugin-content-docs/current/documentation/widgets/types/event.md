---
title: "Event"
hide_title: true
description: "A field to change the value of an info command yourself."
------
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="event" name="Event" plugin="Evénement" summary="A field to change the value of an info command yourself." family="Generic" familyId="generiques" />

<WidgetShots type="event" name="Event" />

<AtGlance tap="Opens the large view to write the value." view="The value to write or dictate, and the latest values if the command is historized." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Command to be updated" plugin="Commande à mettre à jour" type="Info command">

Info command to be updated

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Send picture" plugin="Image Envoyer" type="Picture">

Icon of the send button

</Option>

<Option name="Keep the last value" plugin="Garder la dernière valeur" type="Checkbox">

Keep the last value so you don't have to retype it

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#value#` | Info command value |

<!-- AUTO:CONFIG:END -->
