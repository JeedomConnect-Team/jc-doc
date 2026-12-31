---
title: Connecting the car
description: "Showing JeeConnect in the car with Android Auto, Apple CarPlay or Android built in."
keywords: ["CarPlay", "Android Auto", "Android Automotive", "car"]
---

What to do depends on your car. In any case, start by [choosing your favorites](./configurer.md#favoris).

## Android Auto {#android-auto}

<Steps>

1. Install JeeConnect **from the Play Store**. Android Auto doesn't offer an app installed another way, for example with the APK file.
2. Connect the app of the phone to Jeedom.
3. Link the phone to the car, with a cable or wirelessly: JeeConnect appears among the Android Auto apps.

</Steps>

There is nothing to type in the car: it uses the equipment of the phone.

## Apple CarPlay {#carplay}

<Steps>

1. Connect the app of the iPhone to Jeedom.
2. Open it at least once: it is what passes the connection on to CarPlay.
3. Link the iPhone to the car, with a cable or wirelessly: JeeConnect appears on the CarPlay screen.

</Steps>

Here too, there is nothing to type in the car.

:::tip The icon doesn't appear?
Add it in the settings of the iPhone: `General` → `CarPlay` → your car → `Customize`.
:::

CarPlay presents the favorites as **lists**. After a tap, “Command sent” is shown for a few seconds under the row. In a group, the screen of an item replaces that of the group: so going back leads to the home screen.

## Cars with Android built in {#android-integre}

The car has its own app, which connects to Jeedom without going through the phone.

<Steps>

1. In the car, install **JeeConnect** from the Play Store and open it.
2. Tap **Sign in**: a QR code appears.
3. Scan it with the phone on which JeeConnect is installed, with the camera or from `Preferences` → `Car` → **Pair a car**.
4. Confirm the pairing on the phone.

</Steps>

<Figures>
  <Figure src="/img/app/carQr.png" alt="The QR code to sign in on the car screen" width="520px">The QR code to scan</Figure>
</Figures>

The car then uses **the equipment of the phone**, with the same favorites.

- **Without a phone**: the **Manual sign-in** button, with the car stopped, asks for Jeedom's external address, your user name, your password and the equipment.
- **Disconnecting the car**: the account icon, at the top right of the home screen.

:::info Your credentials
They go from the phone to the car encrypted end to end. The online service that puts the two in touch can't read them and doesn't keep them.
:::

:::note The app doesn't appear in the car?
Its Play Store only offers the apps accepted by the manufacturer and by the version of its system. Use Android Auto if the car allows it.
:::
