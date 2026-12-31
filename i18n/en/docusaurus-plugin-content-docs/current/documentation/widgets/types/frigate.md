---
title: "Frigate camera"
hide_title: true
description: "A camera managed by Frigate: the live view, and the history of what it detected."
keywords: ["video", "surveillance", "NVR", "events"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="frigate" name="Frigate camera" plugin="Caméra Frigate" summary="A camera managed by Frigate: the live view, and the history of what it detected." family="Cameras and multimedia" familyId="multimedia" />

<WidgetShots type="frigate" name="Frigate camera" />

<AtGlance page="The live video, then the latest events, with their picture and their video." />
<!-- AUTO:HEADER:END -->

## Overview {#présentation}

The **Frigate camera** widget connects to your [Frigate](https://frigate.video) server (an open source video recorder with object detection) to show in the app:

- the **live** stream of the camera;
- the **history of the events** detected by Frigate (people, vehicles, animals…), with their snapshots and video clips.

All requests go through the plugin: the app never accesses Frigate directly. You can therefore watch the live view and the history from outside your local network, without exposing Frigate to the internet.

:::info Plugin and app
This widget needs recent versions of the plugin **and** of the app (1.30.0 or later).
:::

## Setting it up {#mise-en-place}

1. Enter the **Frigate URL** (e.g. `http://192.168.1.50:5000`) and the **camera name** as it appears in the `cameras` section of Frigate's `config.yml` (mind the capitals). It is the name of the **camera** that is expected, not that of a go2rtc stream: see [Video stream](#flux-vidéo).
2. If authentication is enabled in Frigate, check **Frigate authentication enabled**, enter the username and the password, and use the authenticated port (`8971` by default).
3. Recommended: check **Optimized video stream (go2rtc)** for a smooth, low latency stream, at home and away. A go2rtc stream must exist for this camera in Frigate, see [Video stream](#flux-vidéo). Away from home, **no TURN relay is needed**: it only improves the latency and allows two-way audio, see [Cameras away from home](../../integration/cameraTurn.md).
4. Optional: fill in **Frigate camera status MQTT command** so that the history updates instantly at each new event, instead of being refreshed every minute (see [below](#rafraîchissement-de-lhistorique)).

## Video stream {#flux-vidéo}

The widget uses two separate things from Frigate:

| Use | What is used |
|---|---|
| Snapshot, history of events, clips | Frigate's API, with the **camera name** |
| Live video stream | the **go2rtc restream** built into Frigate (`rtsp://<Frigate host>:8554/<stream name>`) |

The restream isn't automatic in Frigate: the camera must be declared in the `go2rtc` section of its `config.yml`. Without it, the snapshot and the history work, but not the video stream.

```yaml
go2rtc:
  streams:
    entrance:                      # name of the go2rtc stream
      - rtsp://user:password@192.168.1.60:554/stream1
cameras:
  entrance:                        # name of the camera, to enter in the widget
    ffmpeg:
      inputs:
        - path: rtsp://127.0.0.1:8554/entrance
          roles: [record, detect]
```

Frigate's documentation recommends giving the go2rtc stream **the same name** as the camera. If that isn't the case (e.g. a camera `reolink_front` fed by the streams `rtsp_front` and `rtsp_front_sub`), the plugin finds the right stream by itself when the widget is saved, by reading Frigate's configuration, in this order:

1. the stream chosen by Frigate for the live view of the camera (`live` option of the camera);
2. a stream with the name of the camera;
3. the stream used by the inputs of the camera (`rtsp://127.0.0.1:8554/<stream>`), with priority to the one with the `record` role.

So always enter the **name of the camera** in the widget. If you later change your go2rtc streams in Frigate, save the widget again so that it takes them into account.

You can also enter a **Direct stream source** (the snapshots and the history still go through Frigate). Two forms are possible:

- the **RTSP URL of the camera** (credentials included): the live video then comes directly from the camera instead of Frigate's restream, with **the original sound of the camera**. The audio track of Frigate's restream is often missing, or in AAC (the format of its recordings), which WebRTC can't play;
- the **go2rtc stream of Frigate over WebRTC**, `webrtc:ws://<Frigate host>:1984/api/ws?src=<stream name>`, for [two-way audio](#audio-bidirectionnel) when Frigate is the one managing the audio channel towards the camera. The video remains that of the restream; this link is only used to send your voice, and only while the microphone is on.

**Without** the Optimized video stream option, the app plays the restream directly over RTSP: this only works on the local network. Away from it, or if the video stream can't start, the app shows the latest snapshot of the camera instead, refreshed every 2 seconds.

:::tip Troubleshooting
- **Grayed picture with a spinner that keeps turning, or snapshot without video**: Frigate doesn't provide a go2rtc stream for this camera. Check the `go2rtc` section of Frigate then save the widget again; the plugin's log tells which stream was selected, or that there is none.
- **Black screen, 404 error on `/api/<name>/latest.jpg` in the log**: the name entered in the widget isn't that of a Frigate camera (often, the name of a go2rtc stream was entered instead).
- **Video without sound**: the audio track of Frigate's restream is missing or can't be played over WebRTC. Enter the RTSP URL of the camera as the direct stream source, or add an audio track converted to Opus in the `go2rtc` section of Frigate (`- "ffmpeg:<stream name>#audio=opus"`), then save the widget again.
- **About 30 seconds of loading, then the snapshot refreshed every 2 seconds, although Frigate works**: the plugin's go2rtc can't start, because another program already uses its port (`1984`) on the Jeedom machine, often the go2rtc of Frigate or Home Assistant installed on the same machine. A message from the plugin reports it. Choose another free port in the plugin's configuration (**Port go2rtc**, different from `1985`, used by the plugin itself) then save: go2rtc restarts, and the app (1.31.0 or later) uses the new port at its next connection. Don't change the port directly in the `go2rtc.yaml` file: the plugin sets it back to the value of its configuration.
:::

## In the app {#dans-lapplication}

### The card of the widget {#la-carte-du-widget}

The card offers two views, which you switch with the buttons at the top of the card:

- **Live**: the live stream of the camera;
- **Timeline**: the latest events of the camera, which you can view directly from the card.

The **Default view** option chooses the view shown first. The **Screen opened on tap** option chooses what a tap on the widget opens: the details view (live) or directly the history of the events.

### The details view (live) {#la-vue-détail-live}

In addition to the usual controls of the camera widget (sound, reload, full screen, zoom), the details view offers:

- **Snapshot**: captures the current picture and opens it in the phone's share menu (save, send…);
- **Download a video**: choose a start time and a duration (1, 5, 15 minutes or a custom duration) to get the matching Frigate recording;
- **History**: opens the full list of events;
- **Directions**: controls a motorized camera, if the *Direction up/down/left/right* commands are set;
- **Microphone**: if two-way audio is enabled (see [below](#audio-bidirectionnel));
- **Recording**: starts / stops a recording (see [below](#enregistrement-a-la-demande)).

Below the video (and any additional widgets), a **Timeline** card lists the latest events of the camera, like the Timeline view of the widget's card.

With the **Controls always visible** option, these buttons are permanently shown on a row above the video, instead of appearing when you tap.

### The history of the events {#lhistorique-des-événements}

The History screen lists the Frigate events of the camera, from the most recent to the oldest, with their snapshot, their type (label), their zone and their duration (an event still active is marked *In progress*). For each event, you can:

- **play the clip** directly in the list, or in full screen;
- **download** the snapshot or the clip;
- **keep** it (star): Frigate then keeps it indefinitely, without erasing it when the retention expires;
- **delete** it (after a confirmation).

The **Filters** button narrows the list by date (all, today, yesterday, 7 days or a given date), by type of event, by zone, by sub-label, or to the kept events only. Pull down to refresh the list.

## On-demand recording {#enregistrement-a-la-demande}

The **Recording** button of the live controls **starts** then **stops** a recording, whatever Frigate detects. During the recording, a **blinking red dot** is shown at the top right of the picture, on the card, in the details view and in full screen. The state is kept by the plugin and sent at once to all the connected devices: a recording started from one phone also shows on the others, which can stop it.

The recording is a **manual event** of Frigate (label `manual`): it appears in the history like the other events, and Frigate makes it an **alert**. It lasts until you press the stop button: remember to stop it.

Requirements in Frigate:

- recording (`record`) must be enabled for the camera;
- if Frigate's authentication is enabled, the user entered in the widget must have the **admin** role (Frigate reserves the creation of events to this role);
- the footage kept follows the retention of the **alerts** of the camera (`record.alerts.retain`). With the default mode (`motion`), only the parts with motion are kept; to keep everything, use `mode: all`:

```yaml
record:
  enabled: true
  alerts:
    retain:
      days: 30
      mode: all
```

## Refreshing the history {#rafraîchissement-de-lhistorique}

Without any particular configuration, the history (History screen and Timeline view of the card) is refreshed automatically **every minute**, as well as when it opens and when you pull down.

For it to update **instantly** as soon as an event is detected, use Frigate's MQTT messages:

1. In Jeedom, create an info command (type *other*) fed by the MQTT topic `frigate/<camera_name>/review_status` of your camera, with jMQTT, MQTT Manager or another MQTT plugin. It takes the values `NONE`, `DETECTION` or `ALERT`.
2. Select this command in the **Frigate camera status MQTT command** field of the widget. The refresh every minute is then turned off.

## Two-way audio {#audio-bidirectionnel}

With a compatible camera (intercom, video doorbell…), the **Two-way audio (microphone)** option adds a microphone button to the live view: speak into your phone and your voice comes out of the camera's speaker.

Requirements:

- the **Optimized video stream (go2rtc)** option must be enabled, and the camera must support the audio *backchannel* (the audio channel towards the camera);
- fill in the **Direct stream source** (see [Video stream](#flux-vidéo)), depending on your installation (see below);
- if go2rtc was already installed before the plugin was updated, restart it once with the **Redémarrer go2rtc** button (Restart go2rtc: `Gestion` page of the plugin, **Services de streaming** button) so that it takes the configuration needed by the microphone into account. Restarting the daemon or the plugin isn't enough.

Many cameras, including Dahua intercoms (VTO), only accept **one conversation at a time**. So only one go2rtc must ask for the audio channel towards the camera, otherwise the second one is refused and the microphone stays silent:

- **Frigate doesn't ask for the audio channel** (no `#backchannel=1` source for this camera in its `go2rtc` section): enter the **RTSP URL of the camera**, credentials included.  
  Example for a Dahua camera (the `unicast=true&proto=Onvif` parameters are needed for the camera to announce its audio channel):  
  `rtsp://user:password@192.168.1.60/cam/realmonitor?channel=1&subtype=0&unicast=true&proto=Onvif`
- **Frigate holds the audio channel** (`#backchannel=1` source in its `go2rtc` section, to share the microphone with Home Assistant or make announcements): enter its stream over WebRTC, for example `webrtc:ws://192.168.1.50:1984/api/ws?src=doorbell`. Frigate's go2rtc API (port `1984`) and its WebRTC port (`8555`) must be reachable from Jeedom. The app only asks for the audio channel when the microphone is turned on (the picture is briefly interrupted while the stream reconnects) and releases it when it is turned off: announcements remain possible while the doorbell is open in the app. Frigate's RTSP restream isn't suitable for speaking: for the return it only offers the first audio format of the camera (AAC on a Dahua VTO), which a phone can't send.  
  In this case, separate in Frigate the source used to **listen** from the one used to **speak**, and put the listening one first. go2rtc takes each track from the first source that provides it: the connection that holds the audio channel then only opens while someone speaks (microphone, announcement), and closes afterwards. Otherwise it stays open all the time for listening, and go2rtc has to reconnect it each time someone speaks, which the intercom often refuses (“wrong response on DESCRIBE” in Frigate's go2rtc log). Example for a Dahua intercom:

  ```yaml
  go2rtc:
    streams:
      doorbell:
        - ffmpeg:rtsp://user:password@192.168.1.60/cam/realmonitor?channel=1&subtype=0#video=copy
        # listening only (a # fragment disables the audio channel towards the camera)
        - rtsp://user:password@192.168.1.60/cam/realmonitor?channel=1&subtype=0#media=audio
        # speaking only
        - rtsp://user:password@192.168.1.60/cam/realmonitor?channel=1&subtype=0&unicast=true&proto=Onvif#media=audio#backchannel=1
  ```

:::note
The microphone is only available over WebRTC. Away from home, if the connection falls back to MSE (without a TURN relay), the live view works but the microphone button isn't offered.
:::

:::tip Silent Dahua intercom (VTO)
The VTO switches its audio back to PCM 16 kHz at each restart, and then stays silent even if the audio channel is open. It must be set back to G.711A (`Encode[0].MainFormat[0].Audio.Compression=G.711A` through its `configManager.cgi` API). In Frigate, the `fix_vto_codecs.sh` script placed before the VTO's sources does it automatically.
:::

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Frigate camera status MQTT command" plugin="Commande MQTT statut caméra Frigate" type="Text info command">

Optional: info of the MQTT topic frigate/&lt;camera&gt;/review_status, to refresh the history at each event (otherwise every minute)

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

<Option name="Frigate URL" plugin="URL Frigate" type="Text" required>

Frigate URL, e.g. http://192.168.1.50:5000 (port 8971 if Frigate authentication is enabled)

</Option>

<Option name="Camera name (Frigate)" plugin="Nom de la caméra (Frigate)" type="Text" required>

Name of the camera in the cameras section of Frigate's config.yml (case sensitive)

</Option>

<Option name="Optimized video stream (go2rtc)" plugin="Flux vidéo optimisé (go2rtc)" type="Checkbox">

Smooth stream on and off the LAN through go2rtc, instead of direct RTSP (LAN only). Requires a go2rtc stream for this camera in Frigate

</Option>

<Option name="Two-way audio (microphone)" plugin="Audio bidirectionnel (micro)" type="Checkbox">

Microphone button to talk through the camera's speaker. Requires the optimized video stream (go2rtc) and a compatible camera

</Option>

<Option name="Direct stream source" plugin="Source directe du flux" type="Text">

Optional. Replaces the Frigate restream for the live view: RTSP URL of the camera (credentials included), or Frigate's go2rtc stream over WebRTC (webrtc:ws://&lt;frigate ip&gt;:1984/api/ws?src=&lt;stream&gt;) for two-way audio when Frigate handles the return channel. See the documentation

</Option>

<Option name="Controls always visible" plugin="Contrôles toujours visibles" type="Checkbox">

Control buttons on a fixed row above the video, instead of the bars shown on touch (except in full screen)

</Option>

<Option name="Frigate authentication enabled" plugin="Authentification Frigate activée" type="Checkbox">

To be checked if Frigate asks for a username and a password

</Option>

<Option name="Frigate username" plugin="Nom d'utilisateur Frigate" type="Text">

Only used if Frigate authentication is enabled

</Option>

<Option name="Frigate password" plugin="Mot de passe Frigate" type="Text">

Only used if Frigate authentication is enabled

</Option>

<Option name="Screen opened on tap" plugin="Écran ouvert au tap" type="List of choices">

Screen opened by tapping the widget. The history can still be reached from the details view

Choices: Details view (live) (default), Event history

</Option>

<Option name="Default view" plugin="Vue par défaut" type="List of choices">

View shown when the card opens (Live or Timeline), can then be changed with the buttons of the card

Choices: Live (default), Timeline

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |

<!-- AUTO:CONFIG:END -->
