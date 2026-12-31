---
title: Using the widgets
description: "Tap, slide, long press, large view: the gestures of the widgets in Dynamic style."
---

This page describes the **Dynamic** style, the default one in the app. In **Classic** style, tapping a widget opens its details page. To switch from one to the other, see [Look of the widgets](./apparence.md).

## Gestures {#gestes}

<Figures>
  <Figure src="/img/app/widgetStyleCards.png" alt="A page of cards" width="280px">Cards</Figure>
  <Figure src="/img/app/widgetStyleVignettes.png" alt="The same page as tiles" width="280px">The same widgets as tiles</Figure>
</Figures>

| Gesture | Effect |
|---|---|
| **Tap the icon** | The main action: turn on, open, start... If several choices are possible, the large view opens |
| **Tap the widget** | Opens its [large view](#grande-vue) |
| **Slide left or right** | Sets the brightness, the volume, the speed of a fan... |
| **Slide up or down** | Sets the position of a shutter |
| **Double tap** | Opens the [details page](/docs/documentation/app/pages/details) |
| **Long press**, or right click on a computer | Opens the menu: edit, customize, move, remove, schedule |

Each page of the [catalog](./catalogue.md) says what these gestures do for that widget.

:::tip Good to know
- The command is sent when you **lift your finger**. If you go back to the starting point, nothing is sent.
- To scroll the page starting from a shutter, put your finger on the **top** of the widget.
- The new state is shown at once. If Jeedom doesn't confirm it within 5 seconds, the widget goes back to the real state.
:::

### Content widgets {#widgets-de-contenu}

Tapping a camera, a picture, a curve, a map, a web page, a summary or favorites directly opens their **details page**.

In a [Summary](./types/widgets-summary.md) or [Favorites](./types/favorites.md), a long press on an icon runs its action.

### Changing what a tap does {#action-sur-widget}

Long press → **Customize this widget** → **Action on widget**. You can for example choose `Details page` to open it directly.

## The large view {#grande-vue}

It opens over the page, with controls suited to the device: brightness and color of a light, position of a shutter, setpoint and modes of a thermostat, history of a sensor, members of a group...

<Figures>
  <Figure src="/img/app/widgetStyleLight.png" alt="Large view of a light" width="230px">Light</Figure>
  <Figure src="/img/app/widgetStyleShutter.png" alt="Large view of a shutter" width="230px">Shutter</Figure>
  <Figure src="/img/app/widgetStyleThermostat.png" alt="Large view of a thermostat" width="230px">Thermostat</Figure>
</Figures>

At the top right, a button opens the details page and the cross closes the view.

## Slide to confirm {#confirmer}

When a command [asks for a confirmation](./reglages.md#securite), a slider appears. Slide it **all the way** to send the command. Released before the end, it goes back to its place and nothing is sent.

<Figures>
  <Figure src="/img/app/widgetStyleSlide.png" alt="Confirmation slider" width="380px" />
</Figures>

Commands protected by a password or a fingerprint show their own request.

## The curve of the sensors {#capteurs}

As a card, a numeric sensor (temperature, humidity, power, brightness...) also shows:

- the curve of the last 24 hours;
- the minimum and maximum of the day, unless you chose a subtitle, which then takes their place;
- an arrow when the value goes clearly up or down compared to the previous hour.

For this, the command must be **historized in Jeedom**.
