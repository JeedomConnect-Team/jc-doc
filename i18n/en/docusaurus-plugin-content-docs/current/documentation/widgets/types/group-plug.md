---
title: "Group of plugs"
hide_title: true
description: "Several plugs together, to control them all at once or one by one."
------
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="group-plug" name="Group of plugs" plugin="Groupe de prises" summary="Several plugs together, to control them all at once or one by one." family="Lighting and plugs" familyId="eclairage" />

<WidgetShots type="group-plug" name="Group of plugs" />

<AtGlance tap="Turns everything off if at least one plug is on, otherwise turns everything on." view="The control for the whole group, then the list of plugs, each with its switch." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Settings {#réglages}

<Options>

<Option name="Widgets" type="List of widgets" required>

List of plugs to be managed

Accepted widgets: [Plug](./plug.md)

</Option>

<Option name="Secure the ON action" plugin="Sécuriser action ON" type="Security">

Asks for a confirmation, a fingerprint or a code before turning everything on

</Option>

<Option name="Secure the OFF action" plugin="Sécuriser action OFF" type="Security">

Asks for a confirmation, a fingerprint or a code before turning everything off

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#statusText#` | Status 'Off' or 'On' |
| `#onNb#` | Number of plugs switched on |
| `#offNb#` | Number of plugs switched off |
| `#total#` | Number of plugs |
| `#power#` | Total power |

<!-- AUTO:CONFIG:END -->
