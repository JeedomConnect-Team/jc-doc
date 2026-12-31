---
title: On a computer
description: "Keeping JeeConnect open on Windows, macOS or Linux, and linking the computer to Jeedom."
keywords: ["Windows", "macOS", "Linux", "PC", "Mac"]
---

On Windows, macOS and Linux, the app can stay open without a window, as a small icon next to the clock. The computer thus stays linked to Jeedom: notifications, information and actions.

Everything is set in `Preferences` → `Startup and notification area` (`Startup and menu bar` on a Mac).

## Staying linked to Jeedom {#fenetre}

| Setting | Effect |
|---|---|
| **Stay in the notification area** | Closing the window keeps the app open. Off originally |
| **Keep the connection** | The notifications and the actions arrive even without a window. On originally |
| **Title** and **Text of the icon** | What is shown when the mouse is over the icon. The text can show a value from Jeedom |
| **Open with Windows** (**when the session opens** elsewhere) | The app starts with the computer |
| **Start without a window** | Only the icon appears at startup |
| **Open the links of JeeConnect** | A `jeedomconnect://` link of a page or a message opens the app |

:::note
Some Linux desktops don't show these icons. Closing the window then minimizes it; to quit the app, use `Ctrl` + `Q`.
:::

## What Jeedom knows about the computer {#infos}

The page shows the current state: power supply, network, storage and screen. **Triggers** chooses when this information is sent, and **Send now** sends it right away.

In the equipment, you will find among other things whether the session is locked, the screen, the power supply, the volume, the network and the disk space.

*Example*: turning down the heating of the office when the session has been locked for half an hour.

## What Jeedom can do on it {#actions}

Playing a sound, reading a text aloud, setting the volume, turning the screen on or off, starting a program or a command. The last two are **refused originally**: see [Actions on the device](./actions.md).
