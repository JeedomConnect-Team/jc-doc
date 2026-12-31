---
title: The ready-made pages
sidebar_label: Overview
pagination_label: The ready-made pages
description: "Notifications, rooms, scenarios, batteries, health...: the pages that need no widget."
---

Besides your menus, the app has ready-made pages, which need no widget. They open from the [main menu](/docs/documentation/app/interface#menu-principal).

<Figures>
  <Figure src="/img/app/mainMenu.png" alt="The main menu" width="300px" />
</Figures>

| Page | What it is for | Condition |
|---|---|---|
| [Notifications](/docs/documentation/app/pages/notifications) | Reading the notifications received again and answering Jeedom's questions | |
| [Rooms](/docs/documentation/app/pages/rooms) | Finding your widgets room by room, turning everything off or closing everything in a room | |
| [Scenarios](/docs/documentation/app/pages/scenarios) | Launching, stopping or disabling the scenarios | **Accès scénarios** (Access to scenarios) |
| [Automations](/docs/documentation/integration/programmation) | Running an action at a chosen time, or when an equipment changes | **Accès Programmations** (Access to automations) |
| [Timeline](/docs/documentation/app/pages/timeline) | Seeing what happened in the house | **Accès à la timeline** (Access to the timeline) |
| [Batteries](/docs/documentation/app/pages/batteries) | Spotting the batteries to replace | |
| [Health](/docs/documentation/app/pages/health) | Checking that Jeedom and its plugins work | |
| [Plugins](/docs/documentation/app/pages/plugins) | Updating the plugins | |
| [Messages](/docs/documentation/app/pages/messages) | Reading Jeedom's message center | |
| [Web interface](/docs/documentation/app/pages/webInterface) | Opening Jeedom in the app | **Accès Interface web** (Access to the web interface) |
| [App launcher](/docs/documentation/app/pages/appLauncher) | Opening the apps of the device | Header bar button only |

The accesses of the last column are turned on in the plugin, in the [settings of the equipment](/docs/documentation/plugin/equipment/reglages#acces). Without them, the page isn't in the menu.

Three other pages open from the previous ones or from a widget: the [details page](/docs/documentation/app/pages/details) of a widget, its [history](/docs/documentation/app/pages/history) and the [logs](/docs/documentation/app/pages/logs).

## Opening a page faster {#ouvrir-une-page-plus-vite}

- **Header bar**: add a button for the pages you often use, in `Preferences` → [Header bar](/docs/documentation/app/apparence/barre-du-haut#boutons-de-la-barre-du-haut).
- **Shortcuts**: some pages also open from a [shortcut](/docs/documentation/app/preferences/shortcuts) or from a [notification](/docs/documentation/integration/notifications/envoyer#options).

## Badges {#les-pastilles}

A number on the icon of a page, in the menu and in the header bar, tells you that there is something to see there:

| Page | Number shown |
|---|---|
| **Notifications** | Unread notifications |
| **Batteries** | Critical batteries, or low batteries if there are none (in orange) |
| **Health** | Jeedom tests that fail |
| **Plugins** | Available updates |
| **Messages** | Messages present in Jeedom (in orange) |

## What these pages have in common {#ce-que-ces-pages-ont-en-commun}

- **Refreshing**: pull the page down. On a computer, use the button of the header bar or the `F5` key (`⌘R` on a Mac).
- **Filtering**: on the pages that start with a summary card, tap a chip of this card to only show these items. Tap it again to see everything.
- **Cards or tiles**: in Rooms, Scenarios and Batteries, the display button of the header bar switches from cards, over the whole width, to smaller tiles.
- **Deleting**: in Notifications, Automations and Messages, swipe a row left or right. You have a few seconds to undo.
- **Confirming**: important actions, such as deleting everything or updating a plugin, ask you to slide a slider all the way.

:::info Administrator profile
Deleting a message, updating a plugin, restarting a daemon, disabling a scenario or recording a battery change is reserved for the Jeedom users with the administrator profile. For the others, the pages are read-only.
:::
