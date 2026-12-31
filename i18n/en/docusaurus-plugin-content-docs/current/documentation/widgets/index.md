---
title: Widgets
sidebar_label: Overview
pagination_label: Widgets
description: "What a widget is, where to create it, and where to start."
---

import MovedAnchors from '@site/src/components/Widgets/MovedAnchors';

<MovedAnchors to={{
  gestionWidget: 'reglages',
  'textes-dynamiques': 'textes-dynamiques',
  momentjs: 'textes-dynamiques#fonctions',
  'utilise-par': 'commandes-jeedom#utilise-par',
  remplacer: 'commandes-jeedom#remplacer',
}} />

A **widget** stands for something in your home: a light, a shutter, a temperature, a scenario, a camera... It shows its state and lets you control it.

Widgets are saved in the plugin and shown by the app. You can create and set them up **on both sides**: it is the same list.

<LinkCards>
  <LinkCard to="/docs/documentation/widgets/catalogue" icon="view-grid" title="Catalog">All the types, with their screenshots and settings</LinkCard>
  <LinkCard to="/docs/documentation/widgets/creer" icon="plus-circle" title="Creating a widget">By hand, by copying another one, or automatically</LinkCard>
  <LinkCard to="/docs/documentation/widgets/utiliser" icon="gesture-tap" title="Using the widgets">Tap, slide, long press, large view</LinkCard>
  <LinkCard to="/docs/documentation/widgets/apparence" icon="palette" title="Changing the look">Dynamic or Classic style, colors, customization</LinkCard>
  <LinkCard to="/docs/documentation/widgets/reglages" icon="tune-variant" title="Common settings">Name, picture, display condition, confirmation...</LinkCard>
  <LinkCard to="/docs/documentation/widgets/textes-dynamiques" icon="code-braces" title="Dynamic texts">Show values from Jeedom in a name or a subtitle</LinkCard>
  <LinkCard to="/docs/documentation/widgets/composants" icon="puzzle" title="Components">Raw elements to draw your own pages</LinkCard>
  <LinkCard to="/docs/documentation/widgets/commandes-jeedom" icon="swap-horizontal" title="Replacing commands">Change a Jeedom equipment without redoing its widgets</LinkCard>
</LinkCards>

## From the widget to the screen {#du-widget-à-lécran}

<Steps>

1. **Create the widget** and choose its Jeedom commands. It joins the list shared by all your devices.
2. **Add it to a page** of one or more devices. As long as it isn't on any page, it isn't shown.
3. **Customize it** if you like, on each device.

</Steps>

So what you change doesn't always apply to all your devices:

| You want to... | Where | What it applies to |
|---|---|---|
| Change the name, the picture or the commands of a widget | `Edit this widget` in the app, or the page of the plugin | **All** the devices that use it |
| Change its colors, its sizes, what it shows | `Customize this widget` in the app | **This device** only |
| Add it to a page or remove it from one | The menu of the page in the app, or **Configurer l'appareil** (Configure the device) in the plugin | **This device** only |
| Delete it | The list of widgets, in the app or the plugin | **All** the devices that use it |

## The displays of a widget {#affichages}

The same widget can take several forms on a page.

<Figures>
  <Figure src="/img/widgets/displays/vignette.webp" alt="A light as a tile" width="139px">**Tile**</Figure>
  <Figure src="/img/widgets/displays/card.webp" alt="A light as a card" width="385px">**Card**</Figure>
</Figures>

<Figures>
  <Figure src="/img/widgets/displays/big.webp" alt="A thermostat as a big widget" width="292px">**Big widget**</Figure>
  <Figure src="/img/widgets/displays/wide.webp" alt="The Energy widget in full width" width="532px">**Full width**</Figure>
</Figures>

- **Tile** and **Card**: the compact version, and the one that shows more details. A button in the header bar switches the whole page from one to the other.
- **Big widget** (all the controls on the page) and **Full width** (a card on the whole row) are chosen widget by widget, with the [Forced display](./reglages.md#affichage-force) setting.
- **How many per row?** See the [standard grid](/docs/documentation/app/mise-en-page/grille-standard#nombre-par-ligne).
- With the [advanced grid](/docs/documentation/app/mise-en-page/grille-avancee), you give each widget the size and place you want.

Two other views open when you tap the widget:

- the **[large view](./utiliser.md#grande-vue)**, over the page, with all the controls (Dynamic style);
- the **[details page](/docs/documentation/app/pages/details)**, with the information, the history and the linked widgets.

## Widget, component or group? {#widget-composant-ou-groupe-}

A page can contain three kinds of items:

| | What it is for |
|---|---|
| **Widget** | A device or a function, ready to use: icon, name, state, controls, details page |
| **[Component](./composants.md)** | A raw element: a text, a picture, a button... It's up to you to place it and dress it |
| **Group** | A block that unfolds and contains others, created in [the content of a page](/docs/documentation/app/mise-en-page/contenu) |

:::note
Don't confuse the **group** of a page, which sorts items, with the group widgets such as [Group of lights](./types/group-light.md), which control several devices together.
:::
