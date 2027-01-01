---
title: Background
description: "A picture or colors behind your pages, which can change by themselves."
keywords: ["background picture", "wallpaper", "photo in the background"]
---

`Preferences` → **Background** chooses what is shown behind all the pages.

<Figures>
  <Figure src="/img/app/background.png" alt="Background settings" width="400px" />
</Figures>

:::info
These settings are saved in the plugin, with the [configuration of the device](/docs/documentation/plugin/equipment/deviceConfig): you can change them there too.
:::

<Options>
<Option name="Background">

The usual background, shown large. Tap **Edit** to choose it with the [Background](./arriere-plans.md) tool: none, a picture or colors.

</Option>
<Option name="Background under conditions" id="fond-décran-sous-conditions">

Other backgrounds, shown when their condition is true. The app tests them from top to bottom and keeps **the first one whose condition is true**. If none fits, it shows the usual background.

**+** adds one, with its background and its [condition](#écrire-une-condition). Tap a row to change it, move it with its **handle** to change the order, swipe it sideways to delete it.

</Option>
<Option name="Background animations" id="animations">

Small animations during the holidays: snowflakes at Christmas, bells at Easter. They are off by default, and this setting is only shown at these times.

</Option>
</Options>

Save with the **floppy disk** of the header bar.

A [menu](../mise-en-page/menus.md) can also have its own background: on its page, it replaces these ones.

## Writing a condition {#écrire-une-condition}

A condition compares one or more values: a Jeedom info command, or one of these variables.

| Variable | Value |
|---|---|
| `#bottomTabId#` | Number of the bottom menu shown |
| `#topTabId#` | Number of the top menu shown |
| `#roomId#` | Number of the room shown on the Rooms page (`0` for the first tab) |
| `#screenId#` | Number of the page shown, see below |

The number of a menu is shown in the plugin, when the mouse is over this menu.

<details>
<summary>The numbers of the pages (`#screenId#`)</summary>

| Number | Page |
|---|---|
| 1 | Main page (your menus) |
| 2 | Rooms |
| 3 | Notifications |
| 4 | Scenarios |
| 5 | Preferences |
| 6 | App launcher |
| 7 | Batteries |
| 8 | Health |
| 9 | Plugins |
| 10 | Details page of a widget |
| 11 | Messages |
| 12 | Timeline |

</details>

A few examples:

- `#[Home][Alarm][State]# == 1`: a red background when the alarm is on;
- `#screenId# == 5`: a plain background in the preferences;
- `#screenId# == 1 && #bottomTabId# == 12`: a background for only one of your pages.
