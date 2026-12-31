---
title: "Camera"
hide_title: true
description: "A live camera: video, sound, recording, pan / tilt and microphone."
keywords: ["video", "surveillance", "RTSP", "ONVIF", "go2rtc", "doorbell", "intercom"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="camera" name="Camera" plugin="Caméra" summary="A live camera: video, sound, recording, pan / tilt and microphone." family="Cameras and multimedia" familyId="multimedia" />

<WidgetShots type="camera" name="Camera" />

<AtGlance page="The live video, with its buttons and pinch to zoom." />
<!-- AUTO:HEADER:END -->

## Two-way audio {#audio-bidirectionnel}

With a compatible camera (intercom, video doorbell…), the **Two-way audio (microphone)** option adds a microphone button to the live view: speak into your phone and your voice comes out of the camera's speaker.

Requirements:

- the **Optimized video stream (go2rtc)** option must be enabled;
- the camera must support the audio *backchannel* (the audio channel towards the camera), or a dedicated source must be entered (see below);
- if go2rtc was already installed before the plugin was updated, restart it once with the **Redémarrer go2rtc** button (Restart go2rtc: `Gestion` page of the plugin, **Services de streaming** button) so that it takes the configuration needed by the microphone into account. Restarting the daemon or the plugin isn't enough.

Two configurations are possible:

- **ONVIF Profile T compatible camera**, which announces its audio channel in its RTSP stream: leave **Microphone return stream URL** empty. go2rtc uses the audio channel of the **Video stream URL**.  
  Example for a Dahua camera (the `unicast=true&proto=Onvif` parameters are needed for the camera to announce its audio channel):  
  `rtsp://#username#:#password#@192.168.1.60/cam/realmonitor?channel=1&subtype=0&unicast=true&proto=Onvif`  
  In this case, go2rtc asks for the audio channel as soon as the live view opens and keeps it the whole time. Many cameras, including Dahua intercoms (VTO), only accept **one conversation at a time**: the other users of the channel (Home Assistant, announcements…) are then refused as long as the camera is open in the app.
- **Source dedicated to the return channel**: in **Microphone return stream URL**, enter a go2rtc source that is only used to send your voice. For example the local intercom URL provided by the Reolink plugin (Reolink cameras and doorbells, including behind an NVR), or the stream of another go2rtc over WebRTC (`webrtc:ws://<host>:1984/api/ws?src=<stream>`). This source is only open while the microphone is on. The plugin then disables the audio channel of the **Video stream URL** (by adding `#backchannel=0` to it, unless it already contains a `#…` fragment). The `#username#` and `#password#` tags are replaced in this URL too.

When the microphone is turned on and off, the picture is briefly interrupted while the stream reconnects.

:::tip Video without sound with the optimized stream
Over WebRTC, the sound of the camera is only played if it is in Opus or G.711 (PCMA / PCMU). Many cameras, including Reolink ones, send their sound in AAC: the video shows, but without sound. In **Video stream URL**, enter a stream whose sound is in Opus, for example the one offered by the Reolink plugin.
:::

:::note
The microphone is only available over WebRTC. Away from home, if the connection falls back to MSE (without a TURN relay, see [Cameras away from home](../../integration/cameraTurn.md)), the live view works but the microphone button isn't offered.
:::

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Video stream URL command" plugin="Commande URL flux" type="Text info command" generic="CAMERA_URL">

Info command containing the URL of the video stream

</Option>

<Option name="Snapshot URL command" plugin="Commande Url Snapshot" type="Text info command">

Info command containing the snapshot URL

</Option>

<Option name="Save" plugin="Enregistrer" type="Action command" generic="CAMERA_RECORD">

Action command to start a recording

</Option>

<Option name="Stop Recording" plugin="Arrêter Enregistrement" type="Action command" generic="CAMERA_STOP">

Action command to stop a recording

</Option>

<Option name="Recording Info" plugin="Info Enregistrement" type="Binary info command" generic="CAMERA_RECORD_STATE">

Recording info command

</Option>

<Option name="Snapshot" plugin="Instantané" type="Action command" generic="CAMERA_TAKE">

Action command to record a snapshot

</Option>

<Option name="Direction up" plugin="Direction haut" type="Action command" generic="CAMERA_UP">

Tilts the camera up

</Option>

<Option name="Direction down" plugin="Direction bas" type="Action command" generic="CAMERA_DOWN">

Tilts the camera down

</Option>

<Option name="Direction left" plugin="Direction gauche" type="Action command" generic="CAMERA_LEFT">

Pans the camera left

</Option>

<Option name="Direction right" plugin="Direction droite" type="Action command" generic="CAMERA_RIGHT">

Pans the camera right

</Option>

<Option name="Stop the movement" plugin="Arrêt du mouvement" type="Action command">

Optional, for a camera that keeps turning until it reaches its limit. With this command, the camera turns as long as the arrow is held and stops when you release it. A short press moves it by a small step. App 2.0.1 or later

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Username" plugin="Nom d'utilisateur" type="Text">

Allows you to use the #username# tag in the stream and snapshot URLs

</Option>

<Option name="Password" plugin="Mot de passe" type="Text">

Allows you to use the #password# tag in the stream and snapshot URLs

</Option>

<Option name="Video stream URL" plugin="URL flux" type="Text">

Address of the video stream (RTSP). `#username#` and `#password#` are replaced with your credentials

</Option>

<Option name="Video stream only on LAN" plugin="Flux vidéo uniquement sur le LAN" type="Checkbox">

Only shows the video on the home network. Elsewhere, the widget shows the still pictures

</Option>

<Option name="Optimized video stream (go2rtc)" plugin="Flux vidéo optimisé (go2rtc)" type="Checkbox">

Smooth stream on and off the LAN through go2rtc, instead of the classic RTSP/Snapshot stream

</Option>

<Option name="Two-way audio (microphone)" plugin="Audio bidirectionnel (micro)" type="Checkbox">

Microphone button to talk through the camera's speaker. Requires the optimized video stream (go2rtc) and a compatible camera

</Option>

<Option name="Microphone return stream URL (optional)" plugin="URL flux retour micro (facultatif)" type="Text">

Optional. go2rtc source dedicated to the audio return channel when the camera doesn't use the standard ONVIF backchannel (e.g. local RTSP Talk URL given by the Reolink plugin)

</Option>

<Option name="Sound on when opened" plugin="Son automatique à l'ouverture" type="Checkbox">

Turns the sound on as soon as the widget opens. Otherwise muted by default (sound button)

</Option>

<Option name="Controls always visible" plugin="Contrôles toujours visibles" type="Checkbox">

Control buttons on a fixed row above the video, instead of the bars shown on touch (except in full screen)

</Option>

<Option name="Network caching (ms)" plugin="Mise en cache réseau (ms)" type="Text">

300ms by default. Increase it if the video stutters on an unstable network, reduce it for less latency

</Option>

<Option name="Disable hardware decoding (iOS)" plugin="Désactiver le décodage matériel (iOS)" type="Checkbox">

Turn on only if the picture stays black: software decoding, uses more CPU

</Option>

<Option name="Snapshot authentication" plugin="Authentification Snapshot" type="List of choices">

Sets the authentication method, if needed

Choices: None (default), Basic, Digest

</Option>

<Option name="Snapshot URL" plugin="URL SnapShot" type="Text">

Address of a still picture of the camera, shown when the video isn't possible

</Option>

<Option name="Refresh" plugin="Rafraîchissement" type="Text">

Time in seconds between two images (3s by default)

</Option>

<Option name="Snapshot quality (%)" plugin="Qualité SnapShot (%)" type="Text">

70% by default

</Option>

<Option name="Snapshot size (%)" plugin="Taille SnapShot (%)" type="Text">

100% default (no resizing)

</Option>

<Option name="Ratio" type="Text">

Force ratio (width/length). Example: 0.75

</Option>

<Option name="Recording folder" plugin="Dossier des enregistrements" type="Text">

for example /plugins/camera/data/records/camID

</Option>

<Option name="Displays on the card" plugin="Afficher sur carte" type="Checkbox">

Display of the player on the cards

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |

<!-- AUTO:CONFIG:END -->
