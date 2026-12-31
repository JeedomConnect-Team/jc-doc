---
title: Car
sidebar_label: Overview
pagination_label: Car
description: "Controlling your home from the car screen: Android Auto, Apple CarPlay and cars with Android built in."
keywords: ["CarPlay", "Android Auto", "Android Automotive", "car"]
---

import MovedAnchors from '@site/src/components/Widgets/MovedAnchors';

<MovedAnchors dir="integration/car" to={{
  'ce-qui-saffiche-dans-la-voiture': 'widgets',
  'confirmation-et-code': 'widgets#confirmation',
  configuration: 'configurer',
  favoris: 'configurer#favoris',
  navigation: 'configurer#navigation',
  'android-auto': 'connecter#android-auto',
  'apple-carplay': 'connecter#carplay',
  'voitures-avec-android-intégré': 'connecter#android-integre',
  'notifications-dans-la-voiture': 'configurer#notifications',
}} />

JeeConnect appears on the screen of your car: opening the gate when arriving, launching a scenario, checking that the shutters are closed, receiving Jeedom's messages.

<Figures>
  <Figure src="/img/app/carGrid.png" alt="The favorites in the car, as tiles" width="350px">Your favorites</Figure>
  <Figure src="/img/app/carRooms.png" alt="The favorites sorted by room" width="350px">The same ones, sorted by room</Figure>
</Figures>

The car shows **the widgets you chose as favorites**, with their icon and their live state. For safety reasons, it only accepts simple screens: tiles, lists and buttons.

<LinkCards>
  <LinkCard to="/docs/documentation/integration/car/connecter" icon="car-outline" title="Connecting the car">Android Auto, CarPlay or Android built in</LinkCard>
  <LinkCard to="/docs/documentation/integration/car/configurer" icon="star-outline" title="Choosing what is shown">Favorites, navigation, notifications</LinkCard>
  <LinkCard to="/docs/documentation/integration/car/widgets" icon="apps" title="The widgets in the car">What each of them shows and what a tap does</LinkCard>
</LinkCards>

## Which car? {#voitures}

| | Android Auto | Apple CarPlay | Android built in |
|---|---|---|---|
| **Principle** | The Android phone appears on the car screen | The iPhone appears on the car screen | The car has its own Android and its own Play Store (Volvo, Polestar, Renault, Ford, GM...) |
| **App** | That of the phone | That of the iPhone | An app specific to the car |
| **Phone** | Linked to the car | Linked to the car | Useful only once, for the connection |
| **Presentation** | Tiles | Lists | Tiles |
| **Notifications** | ✅ with 2 buttons | ✅ without buttons, iOS 18.4 or newer | ✅ with buttons |

The settings and the controls available are the same everywhere.

## Requirements {#prerequis}

- The plugin and the app in version **1.31.0** or newer.
- An **[external address](../distance.md#jeedom)** of Jeedom, available from the Internet: the car isn't on your local network.

## Good to know {#bon-a-savoir}

- **The states change by themselves**, without touching anything. While driving, however, the car limits how often the screen is refreshed: a value that changes often (power, temperature) can be a few seconds late. The state of the device you have just controlled is shown at once.
- **Each command is confirmed** by a short message, or reported if it failed.
- **The fine settings require the car to be stopped** on Android Auto and Android built in: setpoint, brightness, volume, fan speed, position of a shutter. The car says so if you tap while driving. On, off, modes, scenarios, opening and closing remain available.
- **The number of screens that follow one another is limited** by the car: prefer a simple organization.

:::note “Can't reach Jeedom”
Check that the plugin is up to date, and that Jeedom's external address opens from a phone on mobile data.
:::
