---
title: Choosing a background
description: "The tool that sets the background of the app, a menu, a group or a widget."
---

The same tool is used wherever a background is chosen: [app](./fond-ecran.md), [menus](../mise-en-page/menus.md), [groups](../mise-en-page/contenu.md#groupes) and [widgets](/docs/documentation/widgets/apparence#personnaliser).

First choose the **type**: none, picture or colors. The preview, in the proportions of the element, shows the result and stays visible while you adjust the rest. You can try another type without losing your settings as long as the page is open. Confirm with the **✓** of the header bar.

On a wide screen, such as a computer or a tablet, the preview and the [favorites](#favoris) are on the left, the settings on the right.

<Figures>
  <Figure src="/img/app/backgroundPicker6.png" alt="The page on a wide screen, in two columns" width="720px" />
</Figures>

## None {#aucun}

The element keeps the background provided by the app: color of the theme, background of the page or color of the widget, depending on the place.

## Picture {#image}

<Figures>
  <Figure src="/img/app/backgroundPicker1.png" alt="Choosing a picture" width="380px" />
</Figures>

<Options>
<Option name="Picture">

Tap **Choose a picture**: a picture from the library, or one of yours.

</Option>
<Option name="Resize mode" id="mode-de-redimensionnement">

What to do when the picture doesn't have the shape of the element:

| Mode | Result |
|---|---|
| **Cover** | The picture fills everything; what goes beyond is cut. This is the most common one for a background |
| **Contain** | The whole picture is visible; there may be some empty space around it |
| **Stretch** | The picture fills everything without being cut, but it may be distorted |
| **Center** | The picture keeps its size, in the middle |

</Option>
<Option name="Opacity">

The opacity of the picture.

</Option>
</Options>

## Colors {#couleurs}

<Figures>
  <Figure src="/img/app/backgroundPicker3.png" alt="A gradient of three colors" width="230px">A gradient of three colors</Figure>
  <Figure src="/img/app/backgroundPicker5.png" alt="Slanted bands of color" width="230px">Bands of color</Figure>
  <Figure src="/img/app/backgroundPicker4.png" alt="The direction and opacity settings" width="230px">Direction and opacity</Figure>
</Figures>

<Options>
<Option name="Blended or bands">

**Blended** mixes the colors into each other. **Bands** keeps them plain, side by side. Going from one to the other spreads the colors evenly.

</Option>
<Option name="Bar of the colors">

It shows your colors in order, with handles to drag:

- with **Blended**, each circle is a color: drag it to move the color, tap it to change it;
- with **Bands**, each handle is the limit between two colors: drag it to change their size. Tap a band to change its color.

</Option>
<Option name="List of the colors">

On the right of each color, its place, or the part taken by its band.

- **Add a color** adds one at the end and spreads the colors evenly again;
- tap a row to change its color;
- the **handle**, on the right, changes the order;
- **swipe** a row sideways to delete it.

</Option>
<Option name="Direction" id="direction">

The direction of the gradient or the bands, when there are at least two colors. Tap one of the eight arrows, or set the exact angle with the slider. If you choose nothing, the colors go from top to bottom.

**Center** then moves the point around which the colors turn, as a percentage of the width and the height. <img src="https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/restart_alt/default/48px.svg" width="20" zoom="false" alt="return arrow" /> goes back to the initial direction.

This card isn't shown for the elements that need no angle, such as the bar of a slider.

</Option>
<Option name="Opacity">

The opacity of the whole.

</Option>
</Options>

## Opacity depending on a command {#transparence-selon-une-commande}

For the picture as for the colors, **Use a command** gives the opacity the value of a Jeedom info command. The background can thus become more or less visible depending on a brightness or a battery level.

## Favorites {#favoris}

The favorites let you reuse a background elsewhere in the app. They are shown on the page, whatever the type chosen.

<Figures>
  <Figure src="/img/app/backgroundPicker2.png" alt="The favorite backgrounds, the one of the page is circled" width="380px" />
</Figures>

- **Tap a favorite** to use it. You can then change it: the favorite itself stays the same.
- <img src="https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/heart_plus/default/48px.svg" width="20" zoom="false" alt="heart with a plus" /> adds the current background to the favorites.
- <img src="https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/favorite/default/48px.svg" width="20" zoom="false" alt="full heart" /> means that it is already one of them, and the favorite is circled. Tap this heart to remove it; **Cancel** puts it back.
