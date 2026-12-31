---
title: Getting to know the screen
description: "The parts of the screen, the main menu, the gestures and the keyboard shortcuts."
---

<Figures>
  <Figure src="/img/app/screen.webp" alt="The main screen, with its four numbered parts" width="330px" />
</Figures>

1. **The header bar**: the main menu, the title of the page and [the buttons of your choice](./apparence/barre-du-haut.md#boutons-de-la-barre-du-haut).
2. **The top menus**: the tabs of the page.
3. **The page**: your [widgets](/docs/documentation/widgets), your components and your groups.
4. **The bottom menus**: your main pages. In a large window, they move to the left.

The menus are optional. To create them and fill the pages, see [Organizing your pages](./mise-en-page/index.md).

## Gestures {#gestes}

| Gesture | Where | Effect |
|---|---|---|
| **Swipe left or right** | On the page | Goes to the next or previous top menu |
| **Tap the menu already shown** | Menu bars | Goes back to the top of the page |
| **Swipe from the left edge** | Edge of the screen | Opens the main menu |
| **Long press** | On a widget | [Edit, customize, move, remove, schedule](/docs/documentation/widgets/utiliser#gestes) |
| **Long press** | On a menu | [Edit the menu or the content of its page](./mise-en-page/menus.md#appui-long) |
| **Long press** | On the background of the page, in [advanced grid](./mise-en-page/grille-avancee.md) | Manage the items, edit the grid |

With a mouse, a **right-click** replaces the long press.

:::tip
To avoid changes by mistake, on a shared tablet for example, turn on [Lock interface](./preferences/security.md#verrouiller-interface): the long press no longer does anything.
:::

## The main menu {#menu-principal}

It opens with the button at the top left.

<Figures>
  <Figure src="/img/app/mainMenu.png" alt="The main menu" width="280px" />
</Figures>

At the top of the menu:

- **Logo**: tapping it reloads the menus and the pages from the plugin, then goes back to the first one. Useful after a change in Jeedom.
- **Connected on**: the name of the equipment, or of the session shown. Tapping it lets you change sessions; if you only have one, it opens `Connections and sessions`. See [Sessions and several Jeedoms](./multiJeedom.md).

Below:

- the **[Preferences](./preferences/overview.md)**: the settings of the app;
- the **[ready-made pages](./pages/overview.md)**: notifications, rooms, scenarios, batteries... Some only appear if they are [allowed in the equipment](/docs/documentation/plugin/equipment/reglages#acces);
- **Dark theme**: switches from light mode to dark mode.

### About {#a-propos}

At the bottom of the menu, **About** shows the version of the app and that of the plugin, with links to the documentation, the news and the forum.

<Figures>
  <Figure src="/img/app/about.webp" alt="The About window" width="280px" />
</Figures>

**Request help** prepares a message for Community, Jeedom's forum, from the app.

## With the keyboard, on a computer {#clavier}

| Action | Windows and Linux | Mac |
|---|---|---|
| Go back | `Esc` or `Alt` + `←` | `Esc` or `⌘` + `[` |
| Refresh a [ready-made page](./pages/overview.md) | `F5` | `⌘` + `R` |
| Full screen | `F11` | `⇧` + `⌘` + `F` |
| Open the main menu | `Alt` + `M` | `⇧` + `⌘` + `M` |
| Go to the first menu | `Alt` + `Home` | `⇧` + `⌘` + `H` |
| Go to a bottom menu | `Ctrl` + `1` to `9` | `⌘` + `1` to `9` |
| Next or previous top menu | `Ctrl` + `Tab`, `Ctrl` + `Shift` + `Tab` | `⌃` + `Tab`, `⌃` + `⇧` + `Tab` |

The advanced grid also has [its own keys](./mise-en-page/grille-avancee.md#clavier).
