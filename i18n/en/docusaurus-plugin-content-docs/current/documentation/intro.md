---
title: Discovering JeeConnect
sidebar_label: Introduction
pagination_label: Introduction
description: "JeeConnect shows and controls your Jeedom home from a phone, a tablet, a computer or a car. What it does, what you need, and where to start."
---

import Screens from '@site/src/components/Screens';

**JeeConnect** shows and controls your Jeedom home from your phones, your tablets, your computers and your car. You compose your pages the way you want. The plugin and the app are free.

<Screens />

## A plugin and an app {#principe}

JeeConnect comes in two parts, which work together:

<LinkCards>
  <LinkCard to="/docs/documentation/plugin" icon="puzzle-outline" title="The plugin">Installed in Jeedom. It knows your devices, your widgets and the content of your pages.</LinkCard>
  <LinkCard to="/docs/documentation/app" icon="cellphone" title="The app">Installed on each device. It shows your pages and sends your commands to Jeedom.</LinkCard>
</LinkCards>

Each device has its **equipment** in the plugin, with its own pages. The **widgets** are shared: a light created once can be used everywhere.

:::info The plugin is in French
The app speaks English, but the plugin, in Jeedom, is only available in French. This documentation gives its buttons and options as you see them, followed by their meaning: **Sauvegarder** (Save). Most screenshots are in French too.
:::

## Pages that look like you {#personnalisation}

Colors, background, menus, place and size of each item: everything can be set, device by device. A wall tablet doesn't need to show the same thing as your phone.

<Figures>
  <Figure src="/img/gallery/sunset.webp" alt="A home page in evening colors: weather, house mode, energy, lights" width="150px">Home</Figure>
  <Figure src="/img/gallery/gradients.webp" alt="A page of tiles, each with its own color gradient" width="150px">Tiles</Figure>
  <Figure src="/img/gallery/security.webp" alt="A Security page: camera, alarm, siren and locks" width="150px">Security</Figure>
  <Figure src="/img/gallery/kitchen.webp" alt="A Kitchen page: timers, lights, blind and dishwasher" width="150px">Kitchen</Figure>
</Figures>

More ideas in the [gallery](/showcase), and how to do it in [Changing the look](/docs/documentation/app/apparence).

:::tip Take your time
With so many choices, people often redo their layout once or twice before finding the right one: that's normal. Start with one or two pages, then add to them.
:::

## More than a remote control {#possibilites}

<LinkCards>
  <LinkCard to="/docs/documentation/widgets/catalogue" icon="widgets" title="More than 60 widgets">Lights, shutters, heating, energy, alarm, cameras, scenarios...</LinkCard>
  <LinkCard to="/docs/documentation/app/pages/overview" icon="file-document-multiple-outline" title="Ready-made pages">Rooms, scenarios, batteries, Jeedom's health, history</LinkCard>
  <LinkCard to="/docs/documentation/integration/notifications" icon="bell-outline" title="Notifications">Messages with a photo, buttons and questions</LinkCard>
  <LinkCard to="/docs/documentation/integration/geoloc" icon="map-marker-radius-outline" title="Geolocation">Act when you leave or arrive</LinkCard>
  <LinkCard to="/docs/documentation/integration/speechRecognition" icon="microphone-outline" title="Voice">Talk to Jeedom, with a button or a wake word</LinkCard>
  <LinkCard to="/docs/documentation/integration/car" icon="car-outline" title="Car">Open the gate from the dashboard screen</LinkCard>
  <LinkCard to="/docs/documentation/app/preferences/security" icon="shield-lock-outline" title="Security">Fingerprint, face or code for sensitive actions</LinkCard>
  <LinkCard to="/docs/documentation/app/multiJeedom" icon="account-switch" title="Several Jeedoms">And several layouts on the same device</LinkCard>
</LinkCards>

## Getting started {#getStarted}

<Steps>

1. **Install the JeeConnect plugin** in Jeedom, from the [Market](https://market.jeedom.com/index.php?v=d&p=market_display&id=4077).
2. **Install the app** on your device, from the [Download](/download) page.
3. **Link the two**: add a device in the plugin, then scan its QR code with the app.

</Steps>

The [First steps](./firststeps.md) guide takes you all the way to your first page.

### What you need {#compatibilite}

<Options>
<Option name="Jeedom">Version 4.2 or later.</Option>
<Option name="Android">Android 7 or later, with Google services. On [Google Play](https://play.google.com/store/apps/details?id=com.jeedomconnect.app), or with the [APK](#apk).</Option>
<Option name="iPhone and iPad">iOS 16 or later. On the [App Store](https://apps.apple.com/app/id1566533727).</Option>
<Option name="Windows">Windows 10 or 11, 64-bit.</Option>
<Option name="macOS">macOS 13 or later, Intel or Apple Mac.</Option>
<Option name="Linux">PC or Raspberry Pi, 64-bit: Debian 12, Ubuntu 22.04, Mint 21, Raspberry Pi OS 12 or later.</Option>
<Option name="Car">[Android Auto, Apple CarPlay or Google built-in](/docs/documentation/integration/car/connecter).</Option>
</Options>

The computer versions are on the [Download](/download) page.

### Keep both up to date {#version-table}

The plugin and the app are released **together, with the same version number**. Update both: the plugin from Jeedom, the app from your store, or from the app itself on a computer and with the APK. If one becomes too old for the other, a message tells you.

There is no beta version: everyone gets the same one. What's new is in the [changelog](/docs/changelog/stable).

### Android: Google Play or APK? {#apk}

- **Google Play** suits almost everyone, and it is the only version that works with Android Auto.
- **The APK**, from the [Download](/download) page, adds what Google Play doesn't accept: text messages (SMS), step count, wake word in the background, device used as a camera.

They are two separate apps. You can install both on the same device, each with its own equipment.

## What the app does on each device {#features}

Everywhere, you get:

<Checks>
  <Check>Your equipment, your scenarios and your [cameras](/docs/documentation/widgets/types/camera)</Check>
  <Check>The [history](/docs/documentation/app/pages/history), as a curve or a table</Check>
  <Check>All the [customization](/docs/documentation/app/apparence) of the pages</Check>
  <Check>Jeedom's [notifications](/docs/documentation/integration/notifications) (1)</Check>
  <Check>[Voice recognition](/docs/documentation/integration/speechRecognition)</Check>
  <Check>Actions protected by [fingerprint or face](/docs/documentation/app/preferences/security) (2)</Check>
  <Check>[Sessions](/docs/documentation/app/multiJeedom#les-sessions) and [multiple Jeedoms](/docs/documentation/app/multiJeedom#multi-jeedom)</Check>
  <Check>[App shortcuts](/docs/documentation/app/preferences/shortcuts)</Check>
</Checks>

The rest depends on the device:

<Compare>

| | Android<br/>Google Play | Android<br/>APK | iPhone,<br/>iPad | Computer |
|---|:-:|:-:|:-:|:-:|
| [Geolocation](/docs/documentation/integration/geoloc) | ✅ | ✅ | ✅ | App open |
| [Device information](/docs/documentation/integration/service) | ✅ | ✅ | Battery, app open | ✅ |
| [Actions on the device](/docs/documentation/integration/service/actions) | ✅ | ✅ | App open | ✅ |
| [Wake word](/docs/documentation/integration/speechRecognition#mot-cle) in the background | | ✅ | | ✅ (3) |
| [Android Auto](/docs/documentation/integration/car/connecter#android-auto) | ✅ | | | |
| [Apple CarPlay](/docs/documentation/integration/car/connecter#carplay) | | | ✅ | |
| [Critical alerts](/docs/documentation/integration/notifications/configurer#reglages) | | | ✅ | |
| [Quick settings tiles](/docs/documentation/app/preferences/shortcuts#quickTiles) | ✅ | ✅ | | |
| Android [device controls](/docs/documentation/widgets/reglages#android) | ✅ | ✅ | | |
| Home screen of the device (*launcher*) | ✅ | ✅ | | |
| [Text messages (SMS)](/docs/documentation/integration/service/actions#sms) | | ✅ | | |
| [Step count](/docs/documentation/integration/service/android#steps) | | ✅ | | |
| [Device used as a camera](/docs/documentation/integration/service/camera-tablette), face detection | | ✅ | | |
| Update from within the app | | ✅ | | ✅ |

</Compare>

1. On a computer, they arrive as long as the app is open, even with its window closed if it stays next to the clock. The others are shown the next time it opens (within 7 days).
2. On a computer: Windows Hello, Touch ID or the password of the session (on Linux, with the `.deb` package).
3. On Linux, Debian 13, Ubuntu 24.04, Fedora 39 or later is required.

[Cars with Google built-in](/docs/documentation/integration/car/connecter#android-integre) (Android Automotive) have their own JeeConnect app: it works without a phone.

## Free {#prix}

The plugin and the app are **free**, and will remain so. The team has no commercial or financial agreement with anyone.

A single service has a price, and it is optional: the [relay by subscription](/docs/documentation/integration/cameraTurn#abonnement), to watch your cameras in real time away from home without setting anything up. A free relay exists too.

If you like JeeConnect, you can [buy us a coffee](/docs/donate).

## What next {#suite}

<LinkCards>
  <LinkCard to="/docs/documentation/firststeps" icon="login" title="First steps">From the installation to your first page</LinkCard>
  <LinkCard to="/showcase" icon="image-outline" title="Gallery">Pages of all styles, to find ideas</LinkCard>
  <LinkCard to="/docs/tutorials" icon="format-list-checks" title="Tutorials">Step-by-step guides and community examples</LinkCard>
  <LinkCard to="/docs/help" icon="forum-outline" title="Need help?">The FAQ, then Jeedom's forum</LinkCard>
</LinkCards>
