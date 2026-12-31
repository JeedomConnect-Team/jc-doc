---
title: Action commands
description: "What Jeedom can make the device and the app do, with the fields to fill in."
keywords: ["action command", "TTS", "text to speech", "show a page", "turn on the screen"]
---

These commands act on the device or the app, from a scenario or the dashboard. They are in the **Commandes Actions** (Action commands) tab of the equipment; a device only has those that exist for it.

Most of them have two fields, **Titre** (Title) and **Message**. The tables say what to put in them.

:::info When does the action happen?
- **Android**: at once if the app is open, otherwise through an invisible notification.
- **iPhone, iPad**: only if the app is **open**, except for the notifications.
- **Computer**: when the app is open, even [without a window](/docs/documentation/integration/service/ordinateur).

On Android and on a computer, the actions on the device must also be [allowed](/docs/documentation/integration/service/actions#autoriser) there.
:::

## Warning and speaking {#messages}

| Command | Fields | Android | iPhone | Computer |
|---|---|:-:|:-:|:-:|
| **Notification** | The [fields of a notification](/docs/documentation/integration/notifications/envoyer) | ✅ | ✅ | ✅ |
| **Notifier les appareils JC** (Notify the JC devices) | The same ones, to [several devices](/docs/documentation/integration/notifications/configurer#plusieurs) | ✅ | ✅ | ✅ |
| **Pop-up** | *Message*: the text to show over the screen | ✅ | ✅ | ✅ |
| **TTS** (Text to speech) | *Message*: the text to read aloud<br/>*Titre*: the volume, from `0` to `100` (optional) | ✅ | ✅ | ✅ |
| **Envoyer un SMS** (Send a text message) | *Titre*: the number<br/>*Message*: the text | [APK](/docs/documentation/faq#qOU) | | |

## Changing what is shown {#affichage}

| Command | Fields |
|---|---|
| **Afficher page** (Show page) | *Id page*: the [`id` of the menu](./deviceConfig.md#id) to open. The app must be on screen |
| **Session** | The [session](/docs/documentation/app/multiJeedom#les-sessions) to show. In a scenario, its name works too. The app switches at once if it is open, otherwise the next time it opens |
| **Visibilité Menu** (Menu visibility) | *Visibilité*: `Afficher` (Show) or `Masquer` (Hide)<br/>*Id du menu*: one or more `id`, separated by commas |
| **Visibilité Widget** (Widget visibility) | *Visibilité*: `Afficher` (Show) or `Masquer` (Hide)<br/>*widgetId*: one or more, separated by commas |
| **Supprimer la personnalisation** (Remove the customization) | *widgetId*: the widget that must go back to the look set in the plugin |

These commands exist on **all** devices, and only act on that of the equipment. `Visibilité Menu` acts on the session shown.

The `id` of a menu and the `widgetId` of a widget are shown when the mouse is over them, in the [configuration assistant](./deviceConfig.md).

:::tip Without a scenario
To hide a menu or a widget depending on a value from Jeedom, a condition is often simpler: **Visible under condition** in the settings of the [menu](/docs/documentation/app/mise-en-page/menus) or the [widget](/docs/documentation/widgets/reglages).
:::

## Acting on the device {#appareil}

| Command | Fields | Android | Computer |
|---|---|:-:|:-:|
| **Allumer écran**, **Eteindre écran** (Turn the screen on, off) | None | ✅ | ✅ |
| **Modifier Volume** (Change the volume) | *Titre*: the volume to set on Android, `music`, `call`, `ring`, `alarm`, `notification` or `system`<br/>*Message*: the level, from `0` to `100` | ✅ | ✅ |
| **Mode sonnerie** (Ringer mode) | *Titre*: `silent`, `normal` or `vibrate` (Android only) | ✅ | ✅ |
| **Ne pas déranger** (Do not disturb) | *Titre*: `dndOn` or `dndOff` | ✅ | |
| **Jouer un son** (Play a sound) | See [below](#son) | ✅ | ✅ |
| **Lancer App** (Launch app) | Android: the name of the app or its *package*<br/>Computer: the program | ✅ | ✅ |
| **Commande shell** (Shell command) | The command to run. [Examples](#shellexample) | Root | ✅ |
| **Obtenir infos** (Get information) | None. Asks the device to send its [information](./commands.md) | ✅ | ✅ |
| **Effacer données** (Erase data) | *Message*: `erase`. Empties the Jeedom data kept by the app; it then reads them again | ✅ | ✅ |

The iPhone allows none of these actions. Its equipment contains a `Modifier Volume` command, but the system refuses it.

### Android permissions {#autorisations}

| Command | What Android asks for |
|---|---|
| **Lancer App** | *Display over other apps* |
| **Eteindre écran** | Setting JeeConnect as a *device admin app* |
| **Mode sonnerie**, **Ne pas déranger** | *Do Not Disturb access* |
| **Envoyer un SMS** | Sending text messages |
| **Commande shell** | A *rooted* device, and the agreement of the superuser manager |

On a computer, **Lancer App** and **Commande shell** are [refused by default](/docs/documentation/integration/service/actions#autoriser).

### Playing a sound {#son}

The field accepts three forms:

| File | Example |
|---|---|
| On the Internet or the local network | `https://example.com/doorbell.mp3` |
| In Jeedom | `/var/www/html/data/doorbell.mp3` |
| On the device | `file:///storage/emulated/0/Music/doorbell.ogg` |

### Examples of shell commands {#shellexample}

On Android, with a *rooted* device:

| To... | Command |
|---|---|
| Open JeeConnect | `su -c am start -n com.jeedomconnect.app/.MainActivity` |
| Turn on the Wi-Fi | `su -c svc wifi enable` (`disable` to turn it off) |
| Turn on the Bluetooth | `su -c service call bluetooth_manager 6` (`8` to turn it off) |
| Restart the device | `su -c reboot` |

## Changing a setting of the app {#preferences}

**Modifier Préférences Appli** (Change app preferences) changes a setting. Choose the parameter in the list, and its value in the second field:

| Parameter | Value | For |
|---|---|---|
| **Schéma thème** (Theme scheme) | The id of a [color scheme](#scheme) | All |
| **Activer mode sombre** (Enable dark mode) | `ON`, `OFF`, or another word for the automatic mode | All |
| **Activer le tracking** (Enable tracking) | `ON` or `OFF`. See [Tracking](/docs/documentation/integration/geoloc#tracking) | All |
| **Activer le geofence** (Enable geofencing) | `ON` or `OFF` | All |
| **Recharger les données** (Reload data) | Any text: the field must not be empty | All |
| **Service JC** (JC service) | `ON` or `OFF`. See [Service](/docs/documentation/integration/service/android) | Android |
| **Activer le serveur de streaming** (Enable the streaming server) | `ON` or `OFF`. See [The device as a camera](/docs/documentation/integration/service/camera-tablette) | Android, APK version |

`MARCHE`, `START` and `1` mean `ON`; `ARRET`, `STOP` and `0` mean `OFF`.

### The color schemes {#scheme}

`jeedomConnect` is the original one, `customColors` uses the colors chosen in the [look](/docs/documentation/app/apparence/theme).

<details>
<summary>All the ids</summary>

`jeedomConnect`, `material`, `materialHc`, `blue`, `indigo`, `hippieBlue`, `aquaBlue`, `brandBlue`, `deepBlue`, `sakura`, `mandyRed`, `red`, `redWine`, `purpleBrown`, `green`, `money`, `jungle`, `greyLaw`, `wasabi`, `gold`, `mango`, `amber`, `vesuviusBurn`, `deepPurple`, `ebonyClay`, `barossa`, `shark`, `bigStone`, `damask`, `bahamaBlue`, `mallardGreen`, `espresso`, `outerSpace`, `blueWhale`, `sanJuanBlue`, `rosewood`, `blumineBlue`, `reactDash`, `materialBaseline`, `verdunHemlock`, `dellGenoa`, `customColors`

</details>

## Detaching the device {#detacher}

**Détacher** (Detach) frees the equipment, like the button of the same name in its settings. The app is disconnected, and [another device](./addEquipment.md#changer) can be attached to it.

## A few ideas {#idees}

- **At night**, switch the wall tablet to dark mode and turn its screen off.
- **When someone rings**, turn the screen on, show the page of the cameras and say “Someone is at the door”.
- **When friends come over**, show a *Guests* menu on the living room tablet, hidden the rest of the time.

More examples in [Actions on the device](/docs/documentation/integration/service/actions#idees).
