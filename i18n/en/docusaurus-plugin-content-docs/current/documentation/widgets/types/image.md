---
title: "Picture"
hide_title: true
description: "A picture: a file from Jeedom, a web address, or a picture given by a command."
keywords: ["photo", "picture", "icon"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="image" name="Picture" plugin="Image" summary="A picture: a file from Jeedom, a web address, or a picture given by a command." family="Cameras and multimedia" familyId="multimedia" />

<WidgetShots type="image" name="Picture" />

<AtGlance page="The picture in full size." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Image command" plugin="Commande image" type="Text info command">

String command containing the URL or path of the image

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Image URL" plugin="URL image" type="Text">

URL or path to the image (if no command)

</Option>

<Option name="Refresh interval (s)" plugin="Intervalle de rafraîchissement (s)" type="Text">

If the image is not static, time between two loads (leave empty otherwise)

</Option>

<Option name="Resize mode" plugin="Mode de redimensionnement" type="List of choices">

How the picture fills the widget: whole, cropped, stretched or at its own size

Choices: Content (default), Cover, Stretch, Center

</Option>

<Option name="Auto background" plugin="Arrière plan automatique" type="Checkbox">

The background of the widget takes the colors of the picture

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |

<!-- AUTO:CONFIG:END -->
