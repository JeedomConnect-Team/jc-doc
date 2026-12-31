---
title: "Generic action"
hide_title: true
description: "One or more buttons, one per Jeedom command."
keywords: ["button", "run an action", "remote control"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="generic-action-other" name="Generic action" plugin="Générique actions" summary="One or more buttons, one per Jeedom command." family="Generic" familyId="generiques" />

<WidgetShots type="generic-action-other" name="Generic action" />

<AtGlance tap="With a single action, runs it. With several, opens the large view to choose." view="One card per action. A check mark confirms that Jeedom received it." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Actions" type="List of commands" required>

The commands to run, each with its name and its icon

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Content in the card" plugin="Contenu dans la carte" type="Checkbox">

Puts the buttons under the title of the card rather than on its right

</Option>

<Option name="Modes on 1 line" plugin="Mode en ligne" type="Checkbox">

Displays actions in a single scrolling line

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device, Control from the lock screen. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |

<!-- AUTO:CONFIG:END -->
