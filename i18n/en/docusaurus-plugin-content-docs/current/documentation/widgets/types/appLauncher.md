---
title: "App launcher"
hide_title: true
description: "A shortcut to another app on your Android phone."
------
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="appLauncher" name="App launcher" plugin="Lanceur d'application" summary="A shortcut to another app on your Android phone." family="Everyday life" familyId="quotidien" />

<WidgetShots type="appLauncher" name="App launcher" />

<AtGlance tap="Launches the app." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Settings {#réglages}

<Options>

<Option name="Package name" plugin="Nom du package" type="Text" required>

Identifier of the app, for example `com.google.android.apps.maps`. It is in the address of its Google Play page

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |

<!-- AUTO:CONFIG:END -->
