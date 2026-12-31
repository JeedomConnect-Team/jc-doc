---
title: Standard grid
description: "How the app arranges the items: cards, tiles, number per row, full width."
keywords: ["number of columns", "tile", "card", "size of the widgets"]
---

With the standard grid, the app arranges the items **row by row, in the order of the list**. You choose the order and the general size, it takes care of the rest and adapts to the screen.

## Cards or tiles {#cartes-ou-vignettes}

The **Display** button of the header bar switches all the pages from cards to tiles, and back.

<Figures>
  <Figure src="/img/app/grids/standard-phone.webp" alt="A page with cards" width="290px">**Cards**: more details and more controls</Figure>
  <Figure src="/img/app/grids/standard-tiles.webp" alt="The same page with tiles" width="290px">**Tiles**: more items on the screen</Figure>
</Figures>

You don't see this button? Add it in `Preferences` → [Header bar](../apparence/barre-du-haut.md#boutons-de-la-barre-du-haut).

## How many per row? {#nombre-par-ligne}

- **Tiles**: as many as the width allows. Three on a phone, many more on a tablet.
- **Cards**: one on a phone, two on a tablet or in landscape, up to four in a large computer window.

<Figures>
  <Figure src="/img/app/grids/standard-tablet.webp" alt="A page with cards on a tablet" width="760px">On a tablet, two cards per row</Figure>
</Figures>

To force a number of cards, from 1 to 4, use `Preferences` → `Widgets options` → [Cards per row](../apparence/widgets.md#cartes-par-ligne). It is set separately for portrait and landscape.

## Changing the order {#ordre}

- **In the list**: long press the menu of the page → **Manage content**, then drag the rows by their handle and save.
- **On the page**: long press a widget → **Move this widget**, then long press the widget before which to put it.

## Giving a widget another size {#taille}

The **[Forced display](/docs/documentation/widgets/reglages#affichage-force)** option of a widget always gives it the same shape, whatever the display of the page:

| Forced display | Result in the grid |
|---|---|
| **Tile** or **Card** | Always a tile, or always a card |
| **Full width** | A card on the whole row |
| **Big widget** | All the controls of the widget, on the page |
| **Detail** | The widget alone on its page, in full |

<Figures>
  <Figure src="/img/app/grids/standard-wide.webp" alt="An Energy widget in full width above cards" width="760px">A **Full width** widget among the cards</Figure>
</Figures>

## Structuring the page {#mise-en-forme}

- A **[group](./contenu.md#groupes)** gathers items under a title and can be closed. Inside, there are always at least three tiles per row, and at least one card per row.
- A **[Divider](/docs/documentation/widgets/composants)** or **Text** component splits the page into parts. The divider always takes a whole row.
- **[Center widgets](../apparence/widgets.md#centrer-widgets)** puts the widgets of an incomplete row in the middle.

You need more freedom? Switch this page to the [advanced grid](./grille-avancee.md).
