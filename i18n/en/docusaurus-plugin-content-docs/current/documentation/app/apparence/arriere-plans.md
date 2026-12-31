---
title: Choosing a background
description: "The tool that sets the background of the app, a menu, a group or a widget."
---

The same tool is used wherever a background is chosen: [app](./fond-ecran.md), [menus](../mise-en-page/menus.md), [groups](../mise-en-page/contenu.md#groupes) and [widgets](/docs/documentation/widgets/apparence#personnaliser).

First choose the **type**: none, picture or colors. The preview shows the result. Confirm with the **✓** of the header bar.

## None {#aucun}

The element keeps the background provided by the app: color of the theme, background of the page or color of the widget, depending on the place.

## Picture {#image}

<Figures>
  <Figure src="/img/app/backgroundPicker1.png" alt="Choosing a picture" width="380px" />
</Figures>

<Options>
<Option name="Picture">

A picture from the library, or one of yours.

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
  <Figure src="/img/app/backgroundPicker4.png" alt="The opacity and rotation settings" width="230px">Opacity and rotation</Figure>
  <Figure src="/img/app/backgroundPicker5.png" alt="Slanted bands" width="230px">Bands of color</Figure>
</Figures>

<Options>
<Option name="List of the colors">

- **+** adds a color; tap a row to change it;
- the **slider** sets the place of the color in the background;
- the **handle**, on the right, changes the order;
- **swipe** a row sideways to delete it.

</Option>
<Option name="Gradient or bands">

The <img src="https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/gradient/default/48px.svg" width="20" zoom="false" alt="gradient" /> button switches from a gradient, where the colors blend into each other, to bands of plain color.

</Option>
<Option name="Opacity">

The opacity of the whole.

</Option>
<Option name="Rotation">

Tilts the gradient or the bands: an angle in degrees, and a center as a percentage of the width and the height. At least two colors are needed.

</Option>
</Options>

## Opacity depending on a command {#transparence-selon-une-commande}

For the picture as for the colors, **Use a command** gives the opacity the value of a Jeedom info command. The background can thus become more or less visible depending on a brightness or a battery level.

## Favorites {#favoris}

The favorites let you reuse a background elsewhere in the app.

<Figures>
  <Figure src="/img/app/backgroundPicker2.png" alt="List of the favorite backgrounds" width="380px" />
</Figures>

- <img src="https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/heart_plus/default/48px.svg" width="20" zoom="false" alt="heart with a plus" /> adds the current background to the favorites.
- <img src="https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/favorite/default/48px.svg" width="20" zoom="false" alt="heart" /> opens the list. Tap a favorite, then **OK** to use it or **Remove** to delete it.
