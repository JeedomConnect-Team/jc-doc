---
title: Shortcuts
keywords: ["tile", "quick settings", "shortcut", "device controls"]
---

Two types of shortcuts give access to Jeedom without opening the app. They are set in the **Service and actions** card of the Preferences.

| | App shortcuts | Quick shortcuts |
|---|---|---|
| Where | Long press on the icon of the app | Android's quick settings panel |
| Number | 4 | 10 |
| Actions | Opening a page, running a command, launching a scenario | Turning on / off, with the state shown |
| Android | ✅ | ✅ |
| iOS | ✅ | |

## App shortcuts {#raccourcis-dapplication}

The **+** button adds a shortcut. The handle on the right changes the order, a swipe sideways deletes the shortcut, and a tap opens its settings:

<Figures>
  <Figure src="/img/app/shortcutEdit.png" alt="Settings of a shortcut" width="360px" />
</Figures>

- **Name**: text shown under the icon of the app.
- **Icon**: to be chosen among those offered.
- **Type of action**:
  - **Display page**: a bottom or top menu, a widget, the notifications, the web interface, the scenarios, the rooms, the timeline or the messages;
  - **Execute a command**;
  - **Launch a scenario**.

Save with the floppy disk icon of the header bar. To use a shortcut, long press the JeeConnect icon on the home screen of the device.

## Quick shortcuts *(Android)* {#quickTiles}

These are the tiles of Android's quick settings panel, next to the Wi-Fi or the flashlight. Ten tiles are available.

<Figures>
  <Figure src="/img/app/quickTiles.png" alt="The list of quick shortcuts" width="360px" />
</Figures>

### Configuring a tile {#configurer-une-tuile}

Tap a shortcut of the list:

<Figures>
  <Figure src="/img/app/quickTileEdit.png" alt="Settings of a quick shortcut" width="360px" />
</Figures>

- **Import from a widget**: takes the name, the icon and the commands of an existing widget. This is the fastest way.
- **Title**, **Subtitle**, **Icon**: what the tile shows.
- **ON command** and **OFF command**: a tap sends the ON command if the tile is off, OFF if it is on. A confirmation or a password can be asked for.
- **Status command**: the binary info that gives the state of the tile.
- **Block the ON / OFF action on the lockscreen**: ignores the tap as long as the device is locked. To be turned on for a gate or an alarm.

Save with the floppy disk icon.

:::note
A command that asks for a confirmation or a password is never run from the lock screen.
:::

### Adding the tile to the panel {#ajouter-la-tuile-au-volet}

- **Android 13 or newer**: tap the **+** of the shortcut, Android offers to add it.
- **Older versions**: open the quick settings panel, switch to edit mode and drag the JeeConnect tile to the active part. The list shows `Enable` or `Inactive` for each shortcut.

:::tip Several Jeedoms
Each shortcut keeps the Jeedom shown at the time it was configured. To edit a tile of another Jeedom, first show that Jeedom. See [The role of each Jeedom](/docs/documentation/app/multiJeedom#le-rôle-de-chaque-jeedom).
:::
