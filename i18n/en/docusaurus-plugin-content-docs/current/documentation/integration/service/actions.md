---
title: Actions on the device
description: "Choosing what Jeedom can do on the device, and using it in a scenario."
---

Jeedom can run actions on your devices: they are commands of their equipment, to be used in a scenario like any other.

## Allowing {#autoriser}

`Preferences` → `Service and actions` → `Actions` lists what Jeedom can do on this device. **An unchecked action is ignored.**

<Figures>
  <Figure src="/img/app/actions.png" alt="The list of the actions allowed on Android" width="300px" />
</Figures>

| Action | Android | Computer | Good to know |
|---|:-:|:-:|---|
| **Launch an app** (**Start a program**) | ✅ | ✅ | Android: requires the *Display over other apps* permission. Computer: refused originally |
| **Display a pop-up** | ✅ | ✅ | A message over the screen |
| **Play TTS** | ✅ | ✅ | The voice of the device |
| **Play a sound** | ✅ | ✅ | An address, a file of Jeedom or of the device |
| **Turn on the screen**, **turn off the screen** | ✅ | ✅ | On Android, turning the screen off requires setting JeeConnect as a *device admin app* |
| **Send a text message** | ✅ | | APK version only |
| **Shell command** (**Run commands**) | ✅ | ✅ | System command. Computer: refused originally. [Examples](/docs/documentation/plugin/equipment/actions#shellexample) |

On a computer, the same page also shows the **last executions**.

:::warning Programs and commands on a computer
Anyone who can edit your Jeedom could then act on the computer with your rights. Only allow these two actions if you use them.
:::

On the iPhone and iPad, this page doesn't exist: the system limits the actions, which require the app to be open.

All the commands, with their fields and their conditions, are in [Action commands](/docs/documentation/plugin/equipment/actions).

## A few ideas {#idees}

- **Announcing** that a machine is done on the kitchen tablet: `TTS` command.
- **Waking up** the screen of the wall tablet when someone walks by: `Allumer écran` (Turn the screen on) command.
- **Making** a lost phone **ring**: `Modifier Volume` (Change the volume) command, then `Jouer un son` (Play a sound).
- **Changing pages** automatically, for example to the cameras when someone rings: `Afficher page` (Show page) command.

## Sending and receiving text messages {#sms}

With the **APK version** for Android, a phone can be used as an SMS gateway:

- **sending**: `Envoyer un SMS` (Send a text message) command, the number in the title and the text in the message;
- **receiving**: turn on the [`SMS received`](./android.md#declencheurs) trigger. The text and the number of the last text message arrive in the equipment.

Google doesn't allow these features in the Play Store version.
