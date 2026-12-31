---
title: "Web View"
hide_title: true
description: "A web page in the app: a Jeedom design or dashboard, or any website."
keywords: ["web page", "website", "iframe", "url"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="webview" name="Web View" summary="A web page in the app: a Jeedom design or dashboard, or any website." family="Cameras and multimedia" familyId="multimedia" />

<WidgetShots type="webview" name="Web View" />

<AtGlance page="The web page in full screen." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="URL command" plugin="Commande URL" type="Text info command">

Info command that gives the address to show

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="URL" type="Text">

A web address, the number of a Jeedom design, or the word `dashboard`

</Option>

<Option name="Local URL" plugin="URL locale" type="Text">

URL used when the device is on the same network as Jeedom

</Option>

<Option name="Displays in the grid" plugin="Afficher dans la grille" type="Checkbox">

Shows the web page directly in the widget

</Option>

<Option name="Height" plugin="Hauteur" type="Text">

Height of the card (200 by default)

</Option>

<Option name="Hide the top bar in detail view" plugin="Cacher la barre du haut en vue détail" type="Checkbox">

Hides the top bar of the details page, to leave more room for the web page

</Option>

<Option name="JS injection" plugin="Injection JS" type="Text">

JavaScript code to run once the page is loaded

</Option>

<Option name="Disable hardware acceleration" plugin="Désactiver l'accélération matérielle" type="Checkbox">

To be checked if the page stays black or flickers (Android)

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |

<!-- AUTO:CONFIG:END -->
