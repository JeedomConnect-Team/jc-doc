---
title: Menus
description: "Creating the bottom and top menus, and setting their name, picture, background and badge."
keywords: ["add a menu", "add a page", "new page", "tab", "submenu"]
---

import MovedAnchors from '@site/src/components/Widgets/MovedAnchors';

<MovedAnchors dir="app/mise-en-page" to={{ 'contenu-dune-page': 'contenu', 'gérer-les-listes': 'contenu#listes' }} />

- The **bottom menus** are the main pages of the app.
- The **top menus** split one of these pages into several tabs. They are optional.

:::info You need at least two
A bar only appears if it has **at least two menus**. With a single bottom menu, its page is shown without a bar.
:::

## The fastest way: the long press {#appui-long}

Long press a menu, at the bottom or at the top (right-click on a computer).

<Figures>
  <Figure src="/img/app/menuPopover.png" alt="The menu of a long press on a tab" width="330px" />
</Figures>

| Choice | Effect |
|---|---|
| **Edit this menu** | Opens [its settings](#menus-du-bas) |
| **Delete this menu** | Removes it, with the content of its page. The widgets remain in the plugin |
| **Move this menu** | Top menus: puts it in another bottom menu |
| **Manage menus** | Opens the [list](#liste), to add some or change their order |
| **Manage content** | Opens the [list of the items](./contenu.md) of its page |
| **Edit grid**, **Reset this grid** | Only with the [advanced grid](./grille-avancee.md) |

## The list of menus {#liste}

`Preferences` → `Menus and widgets` → **Menus management**

<Figures>
  <Figure src="/img/app/prefMenusWidgets.png" alt="The Menus and widgets card of the preferences" width="330px">The **Menus and widgets** card</Figure>
  <Figure src="/img/app/menuManager.png" alt="The list of the bottom menus" width="330px">The list of menus</Figure>
</Figures>

At the top, a **preview** shows the bar as it will be.

- **Add** creates a menu.
- **Tap** a menu to open its settings.
- The grey button under its name (*3 top menus*, *8 items*) directly opens what it contains.
- **⋮** also lets you **hide** it, **remove** it or, for a top menu, **move** it to another bottom menu.
- The **handle**, on the right, changes the order.
- **Swipe** a menu sideways to delete it. A banner lets you undo for a few seconds.

:::note Saving
As soon as you change something, the **Save** button appears at the bottom of the screen. If you leave the page without tapping it, the app asks you what to do.
:::

## Settings of a bottom menu {#menus-du-bas}

<Figures>
  <Figure src="/img/app/menuEdit.png" alt="Settings of a bottom menu" width="330px" />
</Figures>

The picture and the name are changed directly at the top of the screen: tap the picture to choose another one, write the name in its field.

Below, **Content** opens what the page contains: **Top menus** if it has tabs, **Elements** otherwise.

<Options>
<Option name="Enable">

Shows or hides the menu, without deleting anything.

</Option>
<Option name="Visible under condition">

Only shows the menu if the condition is true, for example a Pool menu only when the pump is running. [Choose the command and the value expected](/docs/documentation/app/apparence/fond-ecran#choisir-la-condition): the page says whether the menu is visible or hidden right now.

</Option>
<Option name="Name">

The text shown in the bar.

</Option>
<Option name="Picture" required>

The icon shown in the bar.

</Option>
<Option name="Background">

A background specific to this page, instead of the [background of the app](../apparence/fond-ecran.md).

</Option>
<Option name="Grid mode" id="mode-de-grille">

**Standard**, **Advanced**, or **Automatic** to follow the general setting. See [Choosing your grid](./grilles.md).

</Option>
<Option name="Badge" id="pastille">

A small red mark on the icon of the menu. Tap **Visibility**, then choose:

- **Nothing**;
- **A dot**, shown when a [condition](/docs/documentation/app/apparence/fond-ecran#choisir-la-condition) is true, for example when a window is open;
- **A number**, given by a command of Jeedom. With several commands, their values are added up. At zero, nothing is shown.

The top of the page shows the badge as it is right now. For a more complex calculation, tap the text icon to the right of **The number to show**.

The colors can be chosen too. The badge of a widget is set the same way, in [Customize this widget](/docs/documentation/widgets/apparence#personnaliser).

</Option>
<Option name="Actions">

A command or a scenario to run when you swipe **up** or **down** on the icon of the menu, or when you tap it.

</Option>
</Options>

## Top menus {#menus-du-haut}

They are created from the settings of a bottom menu, with the **Top menus** line. You can also use only top menus, without any bottom menu.

Their settings are the same, but fewer: enable, visible under condition, name and grid mode.

:::note
A page contains either top menus or items, not both. If you add a first top menu to a page that already has a content, the app offers to move its widgets there.
:::

## See also {#voir-aussi}

- [Menu bars](../apparence/menus.md): place, size and opacity of the bars.
- [Shortcuts](../preferences/shortcuts.md): opening a menu from the icon of the app.
