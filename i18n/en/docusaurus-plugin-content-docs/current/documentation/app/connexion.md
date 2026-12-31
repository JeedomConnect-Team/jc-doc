---
title: First connection
description: "Connecting the app to Jeedom, with the QR code or by typing the address."
keywords: ["sign in", "login", "log in", "credentials", "password", "2FA", "two-factor authentication", "can't connect", "address of Jeedom"]
---

:::info Before you start
You need the [plugin installed](/docs/documentation/intro#getStarted) and [configured](/docs/documentation/plugin/plugin-config), an [equipment](/docs/documentation/plugin/equipment/add-equipment) for this device, and [the app](/download).
:::

The first time it starts, the app offers to connect you to Jeedom.

<Figures>
  <Figure src="/img/app/login1.png" alt="Connection screen" width="280px" />
</Figures>

## With the QR code {#avec-le-qr-code}

This is the easiest way: there is nothing to type. The QR code is in the plugin, on the [page of your equipment](/docs/documentation/plugin/equipment/reglages#informations).

- **Scan the QR code** opens the camera.
- **QR code from a picture** reads a picture of the QR code saved on your device.

The app connects directly to the equipment of the QR code.

## By typing the address {#en-saisissant-ladresse}

Tap **Type the address**.

<Steps>

1. **Jeedom address.** Enter the address you type in your browser to open Jeedom, then tap **Continue**.
2. **Jeedom account.** Enter the user name and password of Jeedom. The app then asks for the two-factor authentication code, if this user has one.
3. **Equipment.** Choose one of the equipment created in the plugin.

</Steps>

<Figures>
  <Figure src="/img/app/loginAddress.png" alt="Typing the address" width="230px">1. The address</Figure>
  <Figure src="/img/app/login2.png" alt="Typing the account" width="230px">2. The account</Figure>
  <Figure src="/img/app/login3.png" alt="Choosing the equipment" width="230px">3. The equipment</Figure>
</Figures>

### Which equipment should I choose? {#quel-équipement-choisir-}

| State | Meaning |
|---|---|
| **Free** | No device uses it, you can choose it |
| **Linked with ...** | Another device already uses it. An administrator can detach it from that device and take it; for other users, it is grayed |
| **Inactive** | It is disabled in Jeedom and can't be chosen |

:::note Is Android asking for a home app?
After the installation, Android may ask which app to use as the **home app** (*launcher*). Keep yours, unless you want JeeConnect to replace the home screen, for example on a wall tablet.
:::

## What next {#et-ensuite}

- Your pages are empty? [Create your menus](./mise-en-page/menus.md), then [add widgets to them](./mise-en-page/contenu.md).
- You have several Jeedoms? The same app can [connect to all of them](./multiJeedom.md).
