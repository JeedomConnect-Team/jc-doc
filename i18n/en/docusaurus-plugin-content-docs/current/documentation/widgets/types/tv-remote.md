---
title: "Remote control"
hide_title: true
description: "The remote control of a TV or a set-top box: navigation, volume, channels, playback and sources."
keywords: ["television", "TV", "set-top box"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="tv-remote" name="Remote control" plugin="Télécommande" summary="The remote control of a TV or a set-top box: navigation, volume, channels, playback and sources." family="Cameras and multimedia" familyId="multimedia" since="2.0.0" />

<WidgetShots type="tv-remote" name="Remote control" />

<AtGlance tap="Turns the device on or off." view="The full remote control, with the navigation pad." />
<!-- AUTO:HEADER:END -->

## Choosing the commands {#choisir-les-commandes}

This widget suits a TV, a set-top box, an amplifier or any device controlled by infrared.

No command is required: choose those you have, **the buttons without a command aren't shown**.

- **Turn on / off**: choose both commands, or a single one in **On / off** if your remote control only has one button
- **Channel number**: with this slider command, the widget shows a numeric keypad
- **Sources and shortcuts**: one action per app, HDMI input or favorite channel, with a name and a picture

To show what is being listened to or watched (title, cover), use the [Media player](./media-player.md) widget instead.

**Automatic creation** doesn't offer this type.

## Using it {#utilisation}

- **Tile**: the current source or channel. Tapping the icon turns on or off
- **Card**: the most useful buttons (volume, channels, playback), as many as the width allows
- **Big widget** and details page: the full remote control, with the navigation pad

In the car and in Android device controls, the widget only turns on and off.

In Dynamic style, several items can be hidden (the navigation pad, the buttons and the shortcuts) in the [widget customization](/docs/documentation/widgets/apparence#personnaliser).

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="State" plugin="Etat" type="Info command">

State of the device (On=1, Off=0)

</Option>

<Option name="Turn on" plugin="Allumer" type="Action command">

Command to turn on

</Option>

<Option name="Turn off" plugin="Eteindre" type="Action command">

Command to turn off

</Option>

<Option name="On / off" plugin="Marche / arrêt" type="Action command">

A single key to turn on and off

</Option>

<Option name="Up" plugin="Haut" type="Action command">

Up arrow

</Option>

<Option name="Down" plugin="Bas" type="Action command">

Down arrow

</Option>

<Option name="Left" plugin="Gauche" type="Action command">

Left arrow

</Option>

<Option name="Right" plugin="Droite" type="Action command">

Right arrow

</Option>

<Option name="OK" type="Action command">

OK button

</Option>

<Option name="Back" plugin="Retour" type="Action command">

Back

</Option>

<Option name="Home" plugin="Accueil" type="Action command">

Home

</Option>

<Option name="Menu" type="Action command">

Menu

</Option>

<Option name="Volume +" type="Action command">

Turns the volume up

</Option>

<Option name="Volume -" type="Action command">

Turns the volume down

</Option>

<Option name="Mute" plugin="Muet" type="Action command">

Turns the sound off or back on

</Option>

<Option name="Mute state" plugin="Info Muet" type="Info command">

Sound off (0 / 1)

</Option>

<Option name="Next channel" plugin="Chaîne suivante" type="Action command">

Next channel

</Option>

<Option name="Previous channel" plugin="Chaîne précédente" type="Action command">

Previous channel

</Option>

<Option name="Channel number" plugin="Numéro de chaîne" type="Slider action command">

Slider that changes the channel: the widget shows a numeric keypad

</Option>

<Option name="Channel state" plugin="Info Chaîne" type="Info command">

Current channel

</Option>

<Option name="Rewind" plugin="Retour rapide" type="Action command">

Rewind

</Option>

<Option name="Play" plugin="Lecture" type="Action command">

Play

</Option>

<Option name="Pause" type="Action command">

Pause

</Option>

<Option name="Stop" type="Action command">

Stop

</Option>

<Option name="Fast forward" plugin="Avance rapide" type="Action command">

Fast forward

</Option>

<Option name="App or source" plugin="Application ou source" type="Info command">

Current app or source

</Option>

<Option name="Sources and shortcuts" plugin="Sources et raccourcis" type="List of commands">

List of actions: apps, HDMI sources, favorite channels...

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device, Control from the lock screen. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#statusText#` | State shown by the widget |
| `#app#` | Current app or source |
| `#channel#` | Channel |

<!-- AUTO:CONFIG:END -->
