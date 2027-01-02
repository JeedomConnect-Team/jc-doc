---
title: Components
description: "Raw elements to place and stack to draw your own pages."
---

A **component** is a very simple element: a text, a picture, a button... It has no title, no icon and no details page. You place it wherever you want, on top of another one if needed, to draw exactly what you have in mind.

<Figures>
  <Figure src="/img/widgets/components/thermometer.webp" alt="A thermometer drawn with components" width="215px">A thermometer...</Figure>
  <Figure src="/img/widgets/components/thermometer-parts.webp" alt="The six components of the thermometer" width="396px">... made of six stacked components</Figure>
</Figures>

:::tip
To stack components, switch the page to the [advanced grid](/docs/documentation/app/mise-en-page/grille-avancee).
:::

To change the look of a component on one device only, use [Customize this component](./apparence.md#composants).

## The 7 components {#les-7-composants}

<Gallery>

<GalleryItem title="Text" src="/img/widgets/components/text.webp">

A text, with its color, its size and its alignment. [Dynamic texts](./textes-dynamiques.md) show the values from Jeedom in it.

</GalleryItem>

<GalleryItem title="Picture" src="/img/widgets/components/image.webp">

A picture or an icon, which can change under conditions. Set its opacity and the way it fills the space available.

</GalleryItem>

<GalleryItem title="Divider" src="/img/widgets/components/separator.webp">

A line, with or without a title, to organize a page. Choose its color and its thickness (**Width**), and center the title if you like.

</GalleryItem>

<GalleryItem title="Button" src="/img/widgets/components/button.webp">

Runs one or more actions, one after the other: command, scenario, opening a page or an app. You choose its shape, its text, its icon and its background, and you can ask for a [confirmation](./reglages.md#securite).

</GalleryItem>

<GalleryItem title="Switch" src="/img/widgets/components/switch.webp">

A switch, with a command to turn on, one to turn off and a state.

</GalleryItem>

<GalleryItem title="Slider" src="/img/widgets/components/slider.webp">

A slider, to send a value.

</GalleryItem>

<GalleryItem title="Gauge" src="/img/widgets/components/gauge.webp">

A value on a dial, with its limits and its colors.

</GalleryItem>

</Gallery>

## Creating a component {#créer-un-composant}

Like a widget: `Preferences` → `Menus and widgets` → **Component management** in the app, or **Ajouter un Composant** (Add a component) on the page of the plugin. Then add it to a page, or inside a group.

**Enable**, **Visible under condition**, **Room**, **Name** and **Display name** work as for the widgets, see the [common settings](./reglages.md). The **Name** isn't shown: it is used to find the component in the lists.
