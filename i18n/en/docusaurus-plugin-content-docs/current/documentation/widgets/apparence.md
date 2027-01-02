---
title: Look of the widgets
description: "Choosing between the Dynamic and Classic styles, changing the colors, and customizing a widget on one device."
keywords: ["change the color", "color of the widgets", "style", "Dynamic", "Classic", "customize a widget"]
---

## Two styles to choose from {#deux-styles-au-choix}

<Figures>
  <Figure src="/img/app/widgetStyleDynamic.png" alt="Widgets in Dynamic style" width="290px">**Dynamic**</Figure>
  <Figure src="/img/app/widgetStyleClassic.png" alt="The same widgets in Classic style" width="290px">**Classic**</Figure>
</Figures>

- **Dynamic**: the color and the filling show the state of the device, and you control it by [sliding your finger](./utiliser.md) on it. It is the default style since version 2.0.0.
- **Classic**: the original display of JeeConnect.

The style is chosen in **Preferences → Theme and interface → Widget look**. It applies at once, and only to this device. Your widgets, your menus and your customizations are kept: you can change your mind at any time.

<Figures>
  <Figure src="/img/app/widgetStyle1.png" alt="Setting of the look of the widgets" width="380px" />
</Figures>

**Preview with your widgets** shows some of your widgets in both styles. They don't react to touch: no command is sent.

## Colors {#couleurs}

In Dynamic style, a widget takes the color of its family when the device is active (on, open, armed...) and stays neutral otherwise. You can change these colors at three levels:

<Steps>

1. **All at once**, with a palette: `Default`, `Soft` (toned-down colors) or `Monochrome` (the main color of the theme everywhere, except the alerts, which stay red).
2. **A family**, such as lighting or openings: tap its row. A button then lets you go back to the color of the palette.
3. **A single widget**: long press → **Customize this widget** → **General** → **Color**.

</Steps>

<Figures>
  <Figure src="/img/app/widgetStyleColors.png" alt="Setting the colors by family" width="380px">In Widget look, the Colors card</Figure>
</Figures>

The color of a widget takes precedence over that of its family.

:::caution
Choosing a palette erases the colors changed family by family.
:::

:::note A few widgets keep their colors
A color light keeps the color of the light, and a triggered alarm stays red. [Tempo tariff](./types/tempo.md) and [Air quality](./types/air-quality.md) keep the colors of the tariff and of the levels.
:::

## Customizing a widget {#personnaliser}

Long press on a widget (right click on a computer) → **Customize this widget**. You can also tap the **palette** next to its name, in the [list of the items](/docs/documentation/app/mise-en-page/contenu#listes) of a page.

These settings only apply **on this device** and take precedence over those of the widget. A preview shows the result as you go.

| Tab | What you set |
|---|---|
| **General** | Name, picture, color, background, [badge](/docs/documentation/app/mise-en-page/menus#pastille), action when tapped, display condition... |
| **Card**, **Tile**, **Big widget** | For each [display](./index.md#affichages): sizes and colors of the texts and the icon, items to hide |
| **Summary** | The look of the widget in a [Summary](./types/widgets-summary.md) |
| **History** | The look of its curve |

The menu of the page lets you set everything back with **Reset**, or copy these settings to other widgets with **Settings share**.

### Customizing a component {#composants}

A [component](./composants.md) is customized the same way: **Customize this component**, or the palette. You find its settings of appearance (text, colors, sizes...), its background, its badge and its display condition. What it does, its commands and its actions, stays the same on all your devices.

### Hiding items {#masquer}

In **Card** and **Big widget**, **Items to be hidden** removes what you don't need. The list depends on the widget:

- **Card**: curve, trend, modes, actions, weather forecast, energy breakdown, durations offered...
- **Big widget**: time elapsed, history, members of the group, presets, buttons, setpoint, modes, volume, measurements...

What you hide in **Big widget** is hidden on the page and on the details page. The **large view** always shows everything.

In **Card**, **Centering the content** centers what is under the title: buttons of the modes, actions, summary of a room...

:::note Settings of the Classic style
A few settings only exist in Classic style: `Slider`, `Gauge`, `Intensity slider`, `White temp. slider`, and the [style of the tiles](/docs/documentation/app/apparence/widgets#style-des-widgets). They are kept if you switch to the Dynamic style, and vice versa.
:::

## The other pages of the app {#pages}

The style you choose also changes these pages. In Dynamic, they start with a summary and first show what needs your attention:

[Rooms](/docs/documentation/app/pages/rooms) · [Scenarios](/docs/documentation/app/pages/scenarios) · [Batteries](/docs/documentation/app/pages/batteries) · [Health](/docs/documentation/app/pages/health) · [Plugins](/docs/documentation/app/pages/plugins) · [Messages](/docs/documentation/app/pages/messages) · [Timeline](/docs/documentation/app/pages/timeline) · [Details page](/docs/documentation/app/pages/details)

## After updating to version 2.0.0 {#presentation}

The first time you open the app, a presentation shows your widgets before and after, lets you try the gestures on a fictitious light, then asks you to choose between **Dynamic** and **Classic**. On a new installation, the app starts directly in Dynamic style.

<Figures>
  <Figure src="/img/app/widgetStyleWelcome1.png" alt="Presentation: your widgets before and after" width="220px">Before, after</Figure>
  <Figure src="/img/app/widgetStyleWelcome2.png" alt="Presentation: trying the gestures" width="220px">Trying the gestures</Figure>
  <Figure src="/img/app/widgetStyleWelcome3.png" alt="Presentation: choosing the style" width="220px">Choosing</Figure>
</Figures>

To see it again: **Preferences → Theme and interface → Widget look → See the introduction again**.
