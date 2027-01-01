---
title: Common settings
description: "The settings found in all widgets: name, pictures, display condition, security..."
keywords: ["conditional picture", "conditional images", "icon depending on the state", "change the icon", "PIN code", "confirmation", "edit a widget"]
---

These settings are found in almost all widgets, in the app as well as in the plugin. Those specific to a type are on its page, in the [catalog](./catalogue.md).

## Showing or hiding {#afficher-ou-masquer}

<Options>

<Option name="Enable" plugin="Actif">

When unchecked, the widget isn't shown anywhere, but it still exists. Handy for a light you only control through a group.

</Option>

<Option name="Visible under condition" plugin="Visible sous condition">

The widget is only shown if the condition is true: the watering only when it is running, for example.

In the app, [choose the command and the value expected](/docs/documentation/app/apparence/fond-ecran#choisir-la-condition), without writing anything. The page says whether the widget is visible or hidden right now. In the plugin, write the [condition](./textes-dynamiques.md#conditions), for example `#1234# == 1`.

</Option>

</Options>

## Name and texts {#nom-et-textes}

<Options>

<Option name="Name" plugin="Nom">

The title of the widget. It can contain [dynamic texts](./textes-dynamiques.md).

</Option>

<Option name="Display name" plugin="Nom d'affichage">

The name used in the lists of the settings, instead of the **Name**. Useful to tell apart several widgets with the same name, or when the name contains variables.

</Option>

<Option name="Subtitle" plugin="Sous-titre">

A second line under the name: nothing, the room, the time elapsed since the last change, or a **custom** text, with [dynamic texts](./textes-dynamiques.md) if you like.

</Option>

<Option name="Room" plugin="Pièce">

The Jeedom object the widget belongs to. It is used to sort it in the [Rooms](/docs/documentation/app/pages/rooms) and to fill in the `#room#` variable.

</Option>

</Options>

## Pictures {#images}

<Options>

<Option name="Picture" plugin="Image">

Replaces the icon of the widget. You can choose among the app's pictures, thousands of icons (in the color of your choice) and your own pictures.

</Option>

<Option name="Pictures under conditions" plugin="Images sous conditions">

Changes the picture depending on a value: a gray or yellow bulb, a face depending on the air quality... The conditions are read **from top to bottom**, and the first true one wins. If none is, **Picture** is shown. See [Conditions](./textes-dynamiques.md#conditions).

</Option>

</Options>

### Choosing a picture in the app {#choisir-image}

- **Search** in your language: `shutter`, `washing machine`... The icons have English names, but the common words of the home are recognized in the other languages of the app.
- The buttons under the search only show one kind of pictures: **My pictures**, those of JeeConnect, then the Material Design, Font Awesome and Jeedom icons.
- Without a search, you first see the pictures similar to the current one, those **already chosen** on this device, and icons for the home.

Tap a picture: it is shown with its colors, or its filters for a picture that isn't an icon. Try others, the color is kept from one icon to another. **Choose** confirms.

**Animation** makes the picture move: tap the movement you want, then set its repetition, its duration and its direction.

:::tip Your own pictures
Add them with **Add**, next to **My pictures**, with the plugin's assistant, or copy them into `plugins/JeedomConnect/data/img/user_files/` on your Jeedom. Prefer PNG files of 128 x 128 pixels. Animated GIFs work too.
:::

## Size {#affichage-force}

**Forced display** gives the widget a fixed form, whatever the [display chosen for the page](./index.md#affichages).

| Choice | Effect |
|---|---|
| **Card** | Always a card, even on a page of tiles |
| **Tile** | Always a tile, even on a page of cards |
| **Big widget** | All the controls directly on the page |
| **Full width** | A card on the whole row, whatever the number of cards per row. Useful in landscape and on a tablet |
| **Detail** | The details page fills the screen. The widget must be **alone** on its page |

## Securing a command {#securite}

Next to each action command, three buttons ask for a check before sending it:

<Figures>
  <Figure src="/img/screen-secureBtn.png" alt="Security buttons of a command" />
</Figures>

| Button | The app asks for... |
|---|---|
| **?** | a confirmation. In Dynamic style, just [slide to confirm](./utiliser.md#confirmer) |
| **Fingerprint** | the fingerprint or the face, if the device has a sensor |
| **123** | the password chosen in the settings of the JeeConnect equipment |

## Settings of a command {#commande}

Once the command is chosen, a few settings may appear below it in the app, next to it in the plugin. Leave them empty if everything shows correctly.

<Options>

<Option name="Invert" plugin="Inverser">

To be checked if your device gives the opposite of what is expected, for example 1 for a closed door.

</Option>

<Option name="Min, Max">

The limits of the value. To be filled in if they aren't set in Jeedom, for example for a dimmer that goes from 0 to 255.

</Option>

<Option name="Step">

The gap between two values of a slider: `0.5` for a thermostat set by half degrees.

</Option>

<Option name="Unit" plugin="Unité">

The unit to show after the value, if it is missing in Jeedom.

</Option>

</Options>

## Additional information {#infos}

<Options>

<Option name="Add infos" plugin="Ajouter des infos">

Adds other info commands to the widget. They are shown on its details page, and you can use them in the name, the subtitle and the conditions.

</Option>

<Option name="Additional widgets" plugin="Widgets supplémentaires">

Other widgets to show on the details page of this one. For example the wear of the brushes for a robot, or the temperature of the room for a radiator.

</Option>

<Option name="Block detailled view" plugin="Bloquer vue Détails">

The widget no longer opens its details page. As a tile, tapping it directly runs the action of its icon.

</Option>

</Options>

## Outside the app {#android}

These two settings are about Android's **device controls**, available from the phone's quick settings.

<Options>

<Option name="Hide the device" plugin="Masquer l'appareil" type="Android 11 and later">

The widget isn't offered in Android's device controls.

</Option>

<Option name="Control from the lock screen" plugin="Contrôle depuis l'écran de verrouillage" type="Android 13 and later">

The device can be controlled without unlocking the phone. Keep it for what carries no risk.

</Option>

</Options>
