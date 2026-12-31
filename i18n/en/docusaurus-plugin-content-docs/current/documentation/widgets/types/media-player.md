---
title: "Media player"
hide_title: true
description: "A speaker, an amplifier or a player: what is playing, the cover, playback and volume."
keywords: ["music", "sound", "volume", "Sonos", "TV", "speaker"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="media-player" name="Media player" plugin="Lecteur multimedia" summary="A speaker, an amplifier or a player: what is playing, the cover, playback and volume." family="Cameras and multimedia" familyId="multimedia" />

<WidgetShots type="media-player" name="Media player" />

<AtGlance tap="Starts playback or pauses it." drag="Left or right: sets the volume." view="The cover, the title, the playback buttons, the volume and your actions (playlists, sources...)." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="ON action" plugin="Action ON" type="Action command" generic="MEDIA_ON">

Command to turn on

</Option>

<Option name="OFF action" plugin="Action OFF" type="Action command" generic="MEDIA_OFF">

Command to turn off

</Option>

<Option name="Status" plugin="Statut" type="Binary info command">

Device on or off (0 / 1)

</Option>

<Option name="Play" plugin="Lecture" type="Action command" generic="MEDIA_RESUME">

Starts playback

</Option>

<Option name="Pause" type="Action command" generic="MEDIA_PAUSE">

Pauses

</Option>

<Option name="Playback info" plugin="Info lecture" type="Binary info command" generic="MEDIA_STATE">

Playing (0 / 1)

</Option>

<Option name="Next" plugin="Suivant" type="Action command" generic="MEDIA_NEXT">

Next track

</Option>

<Option name="Previous" plugin="Précédent" type="Action command" generic="MEDIA_PREVIOUS">

Previous track

</Option>

<Option name="Stop" type="Action command" generic="MEDIA_STOP">

Stops playback

</Option>

<Option name="Mute" plugin="Muet" type="Action command" generic="MEDIA_MUTE">

Turns the sound off

</Option>

<Option name="Unmute" plugin="Non muet" type="Action command" generic="MEDIA_UNMUTE">

Turns the sound back on

</Option>

<Option name="Mute status" plugin="Etat muet" type="Binary info command">

Sound off (0 / 1). Needed to show the button

</Option>

<Option name="Volume" type="Slider action command" generic="SET_VOLUME">

Slider that sets the volume

</Option>

<Option name="Volume status" plugin="Etat volume" type="Numeric info command" generic="VOLUME">

Current volume

</Option>

<Option name="Shuffle" plugin="Aléatoire" type="Action command">

Turns shuffle on

</Option>

<Option name="No shuffle" plugin="Non aléatoire" type="Action command">

Turns shuffle off

</Option>

<Option name="Shuffle status" plugin="Etat aléatoire" type="Binary info command">

Shuffle on (0 / 1). Needed to show the button

</Option>

<Option name="Repeat" plugin="Répéter" type="Action command">

Turns repeat on

</Option>

<Option name="No repeat" plugin="Non répéter" type="Action command">

Turns repeat off

</Option>

<Option name="Repeat status" plugin="Etat répéter" type="Binary info command">

Repeat on (0 / 1). Needed to show the button

</Option>

<Option name="Artist" plugin="Artiste" type="Text info command" generic="MEDIA_ARTIST">

Name of the artist

</Option>

<Option name="Album" type="Text info command" generic="MEDIA_ALBUM">

Name of the album

</Option>

<Option name="Title" plugin="Titre" type="Text info command" generic="MEDIA_TITLE">

Current title

</Option>

<Option name="Cover" plugin="Jaquette" type="Text info command">

Command that gives the address of the cover

</Option>

<Option name="Action info" plugin="Info action" type="Text info command">

Current action, highlighted in the list of actions

</Option>

<Option name="Actions" type="List of commands">

Your other actions: playlists, sources, speakers to synchronize...

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Cover" plugin="Jaquette" type="Text">

Address of the cover, if it doesn't change

</Option>

<Option name="Auto background" plugin="Arrière plan automatique" type="Checkbox">

The background of the widget follows the state of the player

</Option>

<Option name="Classical view" plugin="Vue classique" type="Checkbox">

In Classic style, shows the player like the other widgets, without a large cover

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#statusText#` | Status 'Off' or 'On' |

<!-- AUTO:CONFIG:END -->
