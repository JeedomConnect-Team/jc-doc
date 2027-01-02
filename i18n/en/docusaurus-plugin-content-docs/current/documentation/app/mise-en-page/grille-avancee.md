---
title: Advanced grid
description: "Placing, resizing, stacking and locking the items of a page."
keywords: ["enlarge a widget", "size of the widgets", "floor plan", "free layout"]
---

With the advanced grid, you choose the place and the size of each item. It suits a screen that doesn't change, such as a wall tablet.

<Figures>
  <Figure src="/img/app/grids/advanced-tablet.webp" alt="A wall tablet with the advanced grid" width="760px" />
</Figures>

To turn it on for a page, or everywhere, see [Changing the grid](./grilles.md#changer).

## Editing the grid {#modifier-la-grille}

<Steps>

1. **Long press the background of the page**, outside any widget (right-click on a computer).
2. Choose **Edit grid**. The items shrink a little, shake and are surrounded by dotted lines.
3. **Move** an item by dragging it. To **resize** it, tap it, then pull one of its four corners.
4. Tap the **background of the page** to finish. The back button or the `Esc` key work too.

</Steps>

<Figures>
  <Figure src="/img/app/grids/pageMenuAdvanced.webp" alt="The menu of the long press on the background" width="225px">1. The long press</Figure>
  <Figure src="/img/app/grids/edit.webp" alt="The grid being edited" width="225px">2. The grid to edit</Figure>
  <Figure src="/img/app/grids/editSelected.webp" alt="A selected widget, with its four corners" width="225px">3. A selected item</Figure>
</Figures>

There is nothing to save: each change is kept at once.

:::note
- The items snap to an invisible grid, to make alignments easier.
- The widgets hidden by their display condition are visible while editing, so that you can place them too.
- Bring an item close to the top or bottom edge of the screen: the page scrolls.
:::

### The buttons of an item {#boutons-de-chaque-élément}

<Options>
<Option name="Padlock">

Locks the item: it can no longer be moved or resized, and the others can go over it. This is how to put widgets **on a picture**, such as the plan of a floor: place the picture, then lock it.

</Option>
<Option name="Layers">

Sets the **depth**, from 0 to 10. When two items overlap, the one with the greater number is in front.

</Option>
</Options>

### The floating buttons {#boutons-flottants}

They can be moved if they are in your way.

<Options>
<Option name="Undo">

Undoes the last change. The button appears after the first one.

</Option>
<Option name="Size and position">

Sets the width, the height and the position of the selected item with numbers. Ideal to give exactly the same size to several items.

</Option>
<Option name="Padlock">

Decides what happens to the neighbors:

- **green**: the moved item pushes the others;
- **red**: the others don't move, and the item goes to the nearest free place.

</Option>
</Options>

<Figures>
  <Figure src="/img/app/grids/editDialog.webp" alt="The Size and position window" width="300px">**Size and position**</Figure>
</Figures>

### With the keyboard {#clavier}

| Key | Effect |
|---|---|
| `Tab` | Selects the next item |
| Arrows | Move the item |
| `Shift` + arrows | Resize it |
| `Enter` | Opens **Size and position** |
| `Ctrl` + `Z`, `Ctrl` + `Y` | Undo, redo |
| `Esc` | Finishes |

On a Mac, `⌘` replaces `Ctrl`.

## The size changes the presentation {#presentation}

A widget adapts to the room you give it: **small**, it is a tile; **wider**, a card; **large** in width and height, a big widget with all its controls.

<Figures>
  <Figure src="/img/app/grids/sizes.webp" alt="The same light in three sizes" width="760px">The same widget in three sizes</Figure>
</Figures>

To always keep the same presentation, choose it with the [Forced display](/docs/documentation/widgets/reglages#affichage-force) option of the widget.

## Groups {#groupes}

In an advanced grid, a [group](./contenu.md#groupes) is a frame that is always open, with **its own grid**: its items are placed freely inside. It doesn't fold: tapping its title doesn't close it, and the **Expanded by default** option has no effect.

<Figures>
  <Figure src="/img/app/grids/groupAdvanced.webp" alt="A Lights group at the top of an advanced grid" width="280px">A group and its three lights</Figure>
  <Figure src="/img/app/grids/groupMenu.webp" alt="The menu of the long press on the title of the group" width="280px">The long press on its title</Figure>
</Figures>

- For the frame, edit the grid of the page, as for a widget.
- For its content, long press the **title of the group**, then choose **Edit group grid**.

What goes beyond the height of the group is cut: enlarge the frame to see everything.

## Portrait, landscape and screen size {#orientations}

The layout is specific to **this device**, and to the shape of its screen:

- **phone and tablet**: one layout in portrait and another one in landscape. Place the items in both if you use both;
- **computer**: one layout per window width. For a width you haven't set, the app takes the one that fits best, without changing it.

If your tablet always stays the same way up, [lock its orientation](../apparence/ecran.md): a single layout is enough.

:::warning Before changing devices
The layout isn't in the plugin. Make a [backup](../preferences/backup.md) with **Grid layouts** to get it back on the new device.
:::

## Tidying everything up {#réinitialiser}

The reset erases the place and the size of the items, which line up again one after the other. They all stay on the page.

- **One page**: long press the background → **Reset this grid**. A banner lets you undo.
- **One group**: long press its title → **Reset this grid**.
- **All the pages**: `Preferences` → `Menus and widgets` → **Reset grids**.
