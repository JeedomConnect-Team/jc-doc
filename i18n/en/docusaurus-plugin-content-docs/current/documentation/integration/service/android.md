---
title: Android service
description: "The service that permanently links an Android phone or tablet to Jeedom."
keywords: ["step count", "phone sensors", "wifi", "SMS", "text message", "call", "alarm clock"]
---

The service runs in the background and keeps the device linked to Jeedom, whether the app is on screen, in the background or closed.

<Figures>
  <Figure src="/img/app/service.png" alt="The management of the service" width="300px">The service</Figure>
  <Figure src="/img/app/serviceTriggers.png" alt="The list of the triggers" width="300px">The triggers</Figure>
</Figures>

## Getting started {#activer}

<Steps>

1. Open `Preferences` → `Service and actions` → `Service management`, and turn on the service.
2. With **Battery optimization**, exclude JeeConnect from the battery savings.
3. In **Triggers**, turn on those you need.

</Steps>

A notification stays displayed as long as the service is on: Android requires it. You can change its **title** and its **message**, and show the picture of the app in it or not.

## The triggers {#declencheurs}

| Trigger | The information is sent... |
|---|---|
| **Recurrent** | Every X minutes (0: off) |
| **Device startup** | After the startup, once the device is unlocked |
| **Connectivity changed** | When the network changes, for example from the mobile network to the Wi-Fi |
| **Battery plugged in**, **disconnected** | When the charger is plugged in or removed |
| **Low battery**, **OK** | When the battery goes below about 15%, or goes up again |
| **Screen off**, **on** | When the screen changes state |
| **Bluetooth connected**, **disconnected** | When a Bluetooth device connects, and when none is left |
| **Next alarm changed** | When the time of the next alarm clock changes |
| **Volume changed** | When a volume is changed |
| **SMS received** *(APK version)* | When a text message arrives. Its text and its number go to the `Dernier message SMS` (Last SMS message) and `Dernier numéro SMS` (Last SMS number) commands |

*Example*: to know whether the phone is on the Wi-Fi of the house, **Connectivity changed** is enough.

:::warning
Each trigger uses the battery. Only turn on those used by a scenario.
:::

## Battery {#batterie}

To save power, Android stops the apps in the background. The **Battery optimization** row excludes JeeConnect from these savings. Some brands have their own setting as well: look for “auto-start” or “background activity” in the settings of the phone.

## Next alarm {#alarmes}

The `Prochaine Alarme` (Next alarm) command can come from any app: alarm clock, calendar, sport... **Alarm apps** chooses those that count, so that an appointment of the calendar isn't taken for an alarm clock.

## Step count {#steps}

:::note
This option is only available in the **APK version**. It isn't in the Play Store version yet.
:::

The **Step count** row sends the steps taken since midnight in the `Nombre de pas` (Step count) command. They come from **Health Connect**, Android's space for health data. You need:

- **Health Connect**: included in Android 14 and newer, to be installed from the Play Store on Android 9 to 13;
- **the permission** to read the steps, including in the background, asked for when you turn it on;
- **a sport or health app** that records your steps in it: Samsung Health, Google Fit, Fitbit, that of your watch... You get the same total as in that app.

Tapping the row opens Health Connect, to manage the permissions.

:::info When are the steps sent?
With the other information, at each trigger (except `SMS received`). To follow them regularly, turn on **Recurrent**. The health apps write in batches: the number can stay the same for a while, then go up all at once.
:::
