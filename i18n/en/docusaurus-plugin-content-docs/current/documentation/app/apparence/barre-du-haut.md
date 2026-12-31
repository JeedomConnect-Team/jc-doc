---
title: Header bar
description: "Buttons, clock and weather of the header bar."
---

`Preferences` → **Header bar** sets the bar shown at the top of all the pages.

<Figures>
  <Figure src="/img/app/headerBar2.png" alt="The header bar, with three buttons" width="400px">The main menu, the title of the page and three buttons</Figure>
</Figures>

<Figures>
  <Figure src="/img/app/headerBar.png" alt="Settings of the header bar" width="380px" />
</Figures>

## Display header bar {#afficher-la-barre-du-haut}

Hides the bar to leave all the room to your pages, for example on a wall tablet.

:::warning Keeping access to the menu
Without the bar, the main menu opens by swiping from the left edge of the screen. It is harder if your device uses the same gesture to go back.
:::

## Text color {#couleur-des-textes}

Color of the title and the buttons. It is set separately for light mode and dark mode: you change that of the mode shown.

## Header bar buttons {#boutons-de-la-barre-du-haut}

Check the buttons to show, and drag a row by its handle to change the order.

<Figures>
  <Figure src="/img/app/headerBar3.png" alt="List of the header bar buttons" width="380px" />
</Figures>

Most of them open a [page of the app](../pages/overview.md). The others act directly:

| Button | Effect |
|---|---|
| **Cards/Tiles display** | Switches all the pages to [cards or tiles](../mise-en-page/grille-standard.md#cartes-ou-vignettes) |
| **Home** | Goes back to your menus |
| **Speech Recognition** | Starts [listening to a voice command](/docs/documentation/integration/speechRecognition) |
| **Sessions** | Opens the [choice of the session](../multiJeedom.md#changer-de-session), if there are several |

## The clock {#afficher-lhorloge}

**Display clock** puts the time and the date in the middle of the bar. The buttons are spread on each side, on two rows if there are many.

### Clock style {#style-de-lhorloge}

- **Sense**: the hours and the minutes on two flaps, with a picture of the weather.
- **Classic**: a card with the time and the date and, next to it, the weather with the lowest and highest temperatures of the day.

### Clock weather {#météo-de-lhorloge}

Choose one of your [Weather](/docs/documentation/widgets/types/weather) widgets: its conditions and its temperature are shown with the time. The widget doesn't need to be on a page. The cross removes the weather.

This setting is saved in Jeedom: you must be connected to change it. It can also be done from the [configuration of the device](/docs/documentation/plugin/equipment/deviceConfig#météo) in the plugin.

:::note
If you had chosen an equipment of Jeedom's Weather plugin with an older version, it stays shown as long as you don't choose a widget.
:::
