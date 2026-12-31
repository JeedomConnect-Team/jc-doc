---
title: "Generic message"
hide_title: true
description: "A field to write a message and send it to a command: voice announcement, SMS, notification..."
------
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="generic-message" name="Generic message" plugin="Générique message" summary="A field to write a message and send it to a command: voice announcement, SMS, notification..." family="Generic" familyId="generiques" />

<WidgetShots type="generic-message" name="Generic message" />

<AtGlance tap="Opens the large view to write the message." view="The message to write or dictate, and the send button." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Action" type="Message action command" required>

Message command that receives your text

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Title field" plugin="Champ Titre" type="Checkbox">

Adds a field for the title of the message

</Option>

<Option name="Keep the last message" plugin="Garder le dernier message" type="Checkbox">

Keeps your last message, so that you don't have to write it again

</Option>

<Option name="Send picture" plugin="Image Envoyer" type="Picture">

Icon of the send button

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets. See the [common settings](../reglages.md).

<!-- AUTO:CONFIG:END -->
