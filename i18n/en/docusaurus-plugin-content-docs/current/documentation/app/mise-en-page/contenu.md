---
title: The content of a page
description: "Adding widgets, components and groups to a page, arranging and moving them."
keywords: ["add a widget", "move a widget", "delete a widget", "remove", "group of widgets"]
---

A page contains three kinds of items:

- **[widgets](/docs/documentation/widgets)**: your lights, your shutters, your sensors...;
- **[components](/docs/documentation/widgets/composants)**: a text, a picture, a button, a divider...;
- **[groups](#groupes)**: blocks that unfold and contain other items.

## Adding items {#ajouter}

<Steps>

1. **Long press the menu** of the page, then choose **Manage content**.
2. Tap **Widgets**, **Components** or **Group**. For the widgets and the components, check the ones to add; you can also create a new one.
3. Tap the **floppy disk** to save.

</Steps>

<Figures>
  <Figure src="/img/app/grids/menuContent.webp" alt="Long press on the menu of the page" width="300px">The long press on the menu</Figure>
  <Figure src="/img/app/grids/elements.webp" alt="The list of the items of the page" width="300px">The items of the page</Figure>
</Figures>

Other paths lead to the same screen:

- the **Add items** button, on an empty page;
- `Preferences` → `Menus and widgets` → **Menus management**: open the menu, then tap **Elements**;
- in [advanced grid](./grille-avancee.md), the long press on the background of the page, then **Manage elements**.

With several Jeedoms, a page can also contain [widgets of another Jeedom](../multiJeedom.md#ajouter-un-widget-dun-autre-jeedom).

## Using the list {#listes}

- **Tap** an item to open its settings.
- The **handle**, on the right, changes the order. With the [advanced grid](./grille-avancee.md), the order doesn't matter: the handle is replaced by the lock and the depth of the item.
- **Swipe** an item sideways to remove it from the page. A banner lets you undo for a few seconds.

Removing a widget from a page doesn't delete it: it stays in the plugin, and on your other pages.

## Moving an item {#deplacer}

To move a widget without opening the list:

<Steps>

1. **Long press** the widget, then choose **Move this widget**.
2. **Long press its destination**: another widget (it goes just before it), a group, or the menu of another page.

</Steps>

## Groups {#groupes}

A group gathers items under a title. Tapping this title opens or closes the group: the page stays short, and everything stays within reach.

<Figures>
  <Figure src="/img/app/grids/group.webp" alt="A page with an open group and a closed group" width="300px">An open group, and a closed one</Figure>
</Figures>

A group is created with the **Group** button of the list of items. A **long press on its title** then lets you edit it, move it, delete it or add items to it.

<Options>
<Option name="Enable">

Shows or hides the group, without deleting anything.

</Option>
<Option name="Name">

The title of the group.

</Option>
<Option name="Expanded by default">

The group is open when the page is shown. Otherwise, it is closed.

</Option>
<Option name="Title color">

The color of the text of the title.

</Option>
<Option name="Background, background opacity">

The [background](../apparence/arriere-plans.md) of the group, and its opacity.

</Option>
</Options>

:::warning
**Remove this group** also removes from the page the widgets it contains. To keep them, move them first.
:::

:::tip A group or a group widget?
The group arranges items. To **control** several lights or shutters with a single gesture, use a widget such as [Group of lights](/docs/documentation/widgets/types/group-light).
:::
