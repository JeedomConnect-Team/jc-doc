---
title: Info commands
description: "What each device sends to Jeedom: battery, position, screen, network, alarm, volume..."
keywords: ["info command", "last connection"]
---

import MovedAnchors from '@site/src/components/Widgets/MovedAnchors';

<MovedAnchors dir="plugin/equipment" to={{
  'commandes-infos': 'commands',
  'commandes-actions': 'actions',
  shellexample: 'actions#shellexample',
  scheme: 'actions#scheme',
}} />

The equipment of a device contains commands, created by the plugin depending on the type of device. This page describes those that **give information**; the others are in [Action commands](./actions.md).

They are used like any Jeedom command: in a scenario, a widget, a history. The plugin creates them with French names.

:::info To receive them all the time
- **Android**: turn on the [service](/docs/documentation/integration/service/android). Most of this information depends on it.
- **Computer**: keep the app [next to the clock](/docs/documentation/integration/service/ordinateur).
- **iPhone, iPad**: the battery comes when the app is open, the position depending on the [geolocation](/docs/documentation/integration/geoloc).
:::

## Position and movement {#position}

| Command | Value | Android | iPhone | Computer |
|---|---|:-:|:-:|:-:|
| **Position** | `latitude,longitude`, and with the [Ajouter données à la position](./reglages.md#position) (Add data to the position) option, afterwards: altitude, activity and battery | ✅ | ✅ | ✅ |
| **Distance** | In meters, to the plugin's [reference point](../configuration.md#localisation) | ✅ | ✅ | ✅ |
| **Activité** (Activity) | `still`, `on_foot`, `running`, `on_bicycle`, `in_vehicle` | ✅ | ✅ | |
| **Zone Actuelle** (Current zone) | The name of the [place](/docs/documentation/integration/geoloc/lieux) where the device is, or `Hors zone` (Out of zone) | ✅ | ✅ | ✅ |
| *One command per place* | `1` if the device is in this place, `0` otherwise | ✅ | ✅ | ✅ |

## Battery and screen {#etat}

| Command | Value | Android | iPhone | Computer |
|---|---|:-:|:-:|:-:|
| **Batterie** (Battery) | The level, in % | ✅ | ✅ | Laptop |
| **En charge** (Charging), **Sur secteur** (On mains, computer) | `1` if the charger is plugged in | ✅ | | ✅ |
| **Etat écran** (Screen state) | `1` if the screen is on | ✅ | | ✅ |
| **Session verrouillée** (Session locked) | `1` if the session of the computer is locked | | | ✅ |
| **Visage présent** (Face present) | `1` if someone is [in front of the screen](/docs/documentation/integration/service/camera-tablette) | APK | | |
| **Session affichée** (Session shown) | The name of the [session](/docs/documentation/app/multiJeedom#les-sessions) shown by the app | ✅ | ✅ | ✅ |

## Network {#reseau}

| Command | Value | Android | iPhone | Computer |
|---|---|:-:|:-:|:-:|
| **Etat Wifi** (Wi-Fi state) | `1` if the device is connected to a Wi-Fi network | ✅ | | ✅ |
| **Réseau wifi (SSID)** (Wi-Fi network) | The name of this network | ✅ | | ✅ |
| **Adresse IP** (IP address) | The address on the local network | ✅ | | ✅ |
| **Type de réseau** (Type of network) | `wifi`, `ethernet`, `cellular` or `none` | | | ✅ |
| **Etat Bluetooth** (Bluetooth state) | `1` if a Bluetooth device is connected | ✅ | | |

On Android, the Wi-Fi and its name require the **location** to be allowed and turned on: it is a rule of the system.

## Alarm, volume, text messages {#divers}

| Command | Value | Android | iPhone | Computer |
|---|---|:-:|:-:|:-:|
| **Prochaine Alarme** (Next alarm) | The time of the next alarm, as a timestamp | ✅ | | |
| **Package Prochaine Alarme** (Next alarm package) | The app that will make it ring | ✅ | | |
| **Volume actuel** (Current volume) | See [below](#volume) | ✅ | | ✅ |
| **Nombre de pas** (Step count) | The steps since midnight, read in [Health Connect](/docs/documentation/integration/service/android#steps) | APK | | |
| **Dernier message SMS**, **Dernier numéro SMS** (Last SMS message, last SMS number) | The text and the sender of the [last text message received](/docs/documentation/integration/service/actions#sms) | APK | | |
| **Dernier évènement** (Last event) | The [trigger](/docs/documentation/integration/service/ordinateur#infos) that caused the last sending, for example `sessionLocked`, `screenOff` or `sleep` | | | ✅ |
| **Disque libre**, **Taille du disque** (Free disk space, disk size) | In GB | | | ✅ |

*APK: only with the Android [APK version](/docs/documentation/faq#qOU).*

### Reading the volume {#volume}

On a **computer**, `Volume actuel` is a simple percentage.

An **Android** device has six volumes. The command gives them all one after the other, in this order: `Alarm;Call;Music;Notification;Ringtone;System;`. To keep only one, choose it in **Commande info Volume** (Volume info command), in the [settings of the equipment](./reglages.md#divers).
