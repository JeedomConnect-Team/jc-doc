---
title: Choosing what is shown
description: "Favorites, navigation and notifications on the car screen."
---

The configuration applies to all the cars of the equipment. Do it wherever you want, both change the same settings:

- in the app: `Preferences` → `Car`;
- in the plugin: page of the equipment → `Voiture` (Car) → `Configurer` (Configure).

Each change is saved at once, and reaches the car within a few seconds.

<Tabs>
<TabItem value="app" label="In the app" default>
<Figures>
  <Figure src="/img/app/car.png" alt="The Car page of the preferences" width="300px">The Car page</Figure>
  <Figure src="/img/app/carFavorites.png" alt="The list of the car favorites" width="300px">The favorites</Figure>
</Figures>
</TabItem>
<TabItem value="plugin" label="In the plugin">
<Figures>
  <Figure src="/img/plugin/car.png" alt="The Configuration voiture window of the plugin" width="640px">The configuration of the car</Figure>
</Figures>
</TabItem>
</Tabs>

## Favorites {#favoris}

The favorites are the widgets shown in the car. What a tap does is written under each of them.

| | In the app | In the plugin |
|---|---|---|
| **Adding** | **+**, check one or more widgets, then confirm | Check the widgets of the list at the bottom, then **Ajouter la sélection** (Add the selection) |
| **Changing the order** | Drag the handle | Drag the row |
| **Removing** | Swipe the row sideways | The red cross |

:::tip The most useful ones first
Each car limits the number of tiles per screen, at least 6. Beyond that, the last tile becomes **More** and opens the rest. On CarPlay, it is the length of the lists that is limited, to 12 rows in some cars: the following favorites aren't shown.
:::

## Navigation {#navigation}

With many favorites, sort them:

| Navigation | In the car |
|---|---|
| **None** | All the favorites on the first page |
| **By room** | The rooms that contain at least one favorite |
| **By type** | Lights, shutters, openings, security, climate, actions... |
| **Following the app menus** | Your bottom menus, then your top menus |

A favorite without a room or a menu goes to **Others**.

On CarPlay, each room, type or bottom menu becomes a tab at the top of the screen, and the top menus become sections of the list. The extra tabs are gathered in **More**.

## Notifications {#notifications}

A [notification](../notifications/index.md) can also appear in the car. Turn on its **In the car** option:

- in the app, `Preferences` → `Car` → **Notifications in the car**, or in the [settings of the notification](../notifications/configurer.md#reglages);
- in the plugin, in the settings of the notification.

| Car | What is shown |
|---|---|
| **Android Auto** | The notification of the phone, with 2 buttons at most. Tapping it opens JeeConnect in the car |
| **Apple CarPlay** | The notification of the iPhone, without its buttons. iOS 18.4 or newer is needed, and it must be allowed in the settings of the iPhone: `Notifications` → `JeeConnect` → **Show in CarPlay** |
| **Android built in** | The car receives it itself, even without a phone, with its buttons and one button per answer for a [question](../notifications/envoyer.md#ask). Accept the notifications the first time the app starts |

:::note Android built in
The system of the car only shows calls, navigation and messaging over the current screen. The notifications of JeeConnect go to the notification panel.
:::

## Several Jeedoms or sessions {#multi-jeedom}

- The car always shows the **main session** of the equipment.
- With [several Jeedoms](../../app/multiJeedom.md), Android Auto and CarPlay show the one chosen in `Preferences` → `Car` → **Car Jeedom**. The favorites are then set for that Jeedom.
