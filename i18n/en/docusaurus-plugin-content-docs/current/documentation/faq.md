---
title: FAQ
description: "The answers to the most frequent questions about the app and the plugin."
---

The most frequent questions, by theme. If something doesn't work in Jeedom, see also the [Something doesn't work](./plugin/outils.md#depannage) table.

## Installation and updates {#installation}

### How do I download the app? {#qOU}

- **Phone or tablet**: on the [Play Store](https://play.google.com/store/apps/details?id=com.jeedomconnect.app) for Android, on the [App Store](https://apps.apple.com/app/id1566533727) for iPhone and iPad.
- **Computer** (Windows, macOS, Linux) and Android **APK version**: on the [Download](/download) page.

The APK version contains a few features that the Play Store doesn't accept, such as text messages or the step count: [the comparison](./intro.md#features).

### “This app requires a newer version of the plugin” {#qVersion}

The plugin and the app are released together, with the **same version number**. This message means that one of them is behind:

| Message | What to do |
|---|---|
| The app requires a newer version **of the plugin** | Update the plugin, in Jeedom's update center. An administrator can also accept the update offered by the app |
| The plugin requires a newer version **of the app** | Update the app, from your store or the [Download](/download) page |

Both versions are shown in the app, main menu → **About**.

<Figures>
  <Figure src="/img/app/about.webp" alt="The About window, with the versions of the app and the plugin" width="280px" />
</Figures>

### I was a beta tester, what should I do? {#qBeta}

There has been no beta version since 1.31.0: what's new comes directly in the published version, the same for everyone. Your settings are kept.

| You were using | What to do |
|---|---|
| **The plugin** (Jeedom Market) | Nothing: the beta channel gets the same version as the stable channel. You can go back to stable in Jeedom's update center |
| **Android** (Play Store) | Nothing. You can leave the [testing program](https://play.google.com/apps/testing/com.jeedomconnect.app), but you don't have to |
| **iPhone** (TestFlight) | Install the app from the [App Store](https://apps.apple.com/app/id1566533727): it replaces the TestFlight version, which is no longer updated |
| **The Android APK** (GitHub) | Nothing: it is still published on [GitHub](https://github.com/JeedomConnect-Team/JeedomConnect/releases) |

## Connection {#connexion}

### What is the difference between http, polling and websocket? {#qConnexion}

These are three ways for the app to receive the changes from Jeedom.

- **Http**: the original mode. It needs no setup and suits most cases.
- **Polling**: to be turned on if the states don't update by themselves, or if you use the Jeedom DNS.
- **Websocket**: the fastest and most stable, but your network must be configured to use it away from home. Not possible with the Jeedom DNS.

The [HTTP/Websocket connection](/docs/tutorials/connection) tutorial compares them and explains how to switch.

### “Another device uses this equipment” {#qDetacher}

An equipment is only for **one device at a time**. Two cases:

- **it is a new device, in addition to the other one**: [create its own equipment](./plugin/equipment/addEquipment.md#creer) in the plugin;
- **it replaces the other one**, or you reinstalled the app: detach the old one. The app offers it to administrators; otherwise, it is the **Détacher** (Detach) button on the [page of the equipment](./plugin/equipment/addEquipment.md#changer).

### “Your configuration file is not valid” {#qMigration}

The file that contains the menus and widgets of the equipment is damaged, for example after importing a wrong file. Older versions said “This equipment uses an old configuration format”.

- **You have an export of the configuration**: [import it](./plugin/equipment/addEquipment.md#copier) into the equipment.
- **Otherwise**, open a Jeedom backup from before the problem, and put back the file `plugins/JeedomConnect/data/configs/<API key of the equipment>.json`.

## Widgets and display {#affichage}

### What is the difference between editing and customizing a widget? {#qEditCustom}

| | Edit | Customize |
|---|---|---|
| **Changes** | The widget: its name, its commands, its options | Its look: colors, sizes, hidden items |
| **For** | All your devices | This device only |
| **Example** | Choosing another command to turn the light on | Making the icon yellow on your phone |

If they differ, the customization wins. Learn more: [Widgets](/docs/documentation/widgets) and [Customizing a widget](/docs/documentation/widgets/apparence#personnaliser).

### How do I show a date or a time my way? {#qDatetime}

With a [function](/docs/documentation/widgets/textes-dynamiques#fonctions) in the text of the widget: the page gives the formats and examples to copy.

### I can't see the battery of one of my devices {#qBattery}

The [Batteries](/docs/documentation/app/pages/batteries) page shows the same equipment as Jeedom, in `Analyse` → `Équipements` (Analysis → Equipment).

- **It isn't in Jeedom either**: the plugin of this equipment doesn't give its battery level. Ask its developer.
- **It is in Jeedom**: check that it is **enabled**.

### How do I set up the Camera widget? {#qCamera}

Enter the address of the camera's stream, and turn on **Optimized video stream (go2rtc)**: the picture is smooth at home, and shows away from home too, without opening a port on your router.

- All the fields are explained on the page of the [Camera widget](/docs/documentation/widgets/types/camera).
- For real time and the microphone away from home, see [Cameras away from home](./integration/cameraTurn.md).
- You have Frigate? It has its [own widget](/docs/documentation/widgets/types/frigate).

## Geolocation {#geolocalisation}

### Maps open on Paris, how do I change that? {#qCarteParis}

Enter the **latitude** and **longitude** of your home in the [plugin's configuration](./plugin/configuration.md#localisation). Without them, the plugin takes the position saved in Jeedom, or Paris if there is none.

### Entering a place is detected late, why? {#qGeofenceDelay}

It is the phone, not the app, that watches the places. To save battery, it only checks the position from time to time: a delay of a few minutes is normal.

For an action that can't wait, like opening a gate, [turn on tracking](/docs/documentation/integration/geoloc#geofencingTracking).

## Android phone and tablet {#android}

### Android asks to choose a home app {#qSetLauncher}

The home app (*launcher*) is the screen shown when you tap the Home button. JeeConnect can replace it: this is useful on a **wall tablet**, only used for home automation.

**On your phone, keep the original home app** and choose **Always**.

### JeeConnect shows instead of my home screen {#qLauncher}

JeeConnect was chosen as the home app. To go back to yours, open the Android settings: `Apps` → `Default apps` → **Home app**, then choose the original one. The path differs slightly from one model to another: search for “home” in the settings if you can't find it.

### How do I clear the cache or delete the data? {#qVideCache}

- **Clearing the cache** deletes the temporary files, without touching your settings. In the app: `Preferences` → [Data management](./app/preferences/connectionData/dataManagement.md) → **Clear cache**.
- **Deleting the data** puts the app back as it was when installed. Make a [backup](./app/preferences/backup.md) first, then go through Android: long press on the JeeConnect icon → **App info** (or **i**) → `Storage` → **Clear data**. You will have to connect to Jeedom again.

## Plugin {#plugin}

### The “A lire” (To read) message comes back each time I open the plugin {#qWarning}

This window explains how to ask for help on the forum. It only goes away if you confirmed that you read it:

<Steps>

1. Read the message: the buttons only appear after a few seconds.
2. Click **J'ai lu et je le ferai. Promis juré** (I have read it and I will do it. I promise). The buttons change places each time: read before clicking.

</Steps>

Closing the window any other way, or clicking another button, makes it come back.

### The daemon says “Address already in use” {#qAddressUsed}

The port of the daemon is already taken, most often by an old daemon that wasn't properly stopped.

- **The simplest way**: restart Jeedom.
- **If it happens again**, another program uses this port: [change the plugin's one](./plugin/configuration.md#websocket).
- **None of your devices uses the websocket?** The daemon is useless: [turn it off](./plugin/configuration.md#démon).

<details>
<summary>Stopping the old daemon without restarting Jeedom</summary>

For advanced users only: stopping the wrong process can block Jeedom.

<Steps>

1. In Jeedom, open `Réglages` → `Système` → `Configuration` → `OS/DB` (Settings → System → Configuration), then the **system administration**.
2. Find what uses the port (`8090` by default):

   ```bash
   sudo netstat -tulpn | grep LISTEN | grep 8090
   ```

3. The line found ends with the number and the name of the process, for example `7476/python3`.
4. If it really is `python3`, stop it, with **your** number:

   ```bash
   sudo kill -9 7476
   ```

5. Restart the daemon, at the top of the plugin's configuration page.

</Steps>

</details>

## Help and support {#aide}

### I can't find the answer to my problem {#qForum}

Come and ask your question on the forum: the [Need help?](/docs/help) page explains how to create a message already filled in with the information about your installation.

### I love the app, how can I help you? {#qDon}

By sharing your ideas and reporting bugs on the forum. And if you want to buy us a coffee, it's on the [Support us](/docs/donate) page.
