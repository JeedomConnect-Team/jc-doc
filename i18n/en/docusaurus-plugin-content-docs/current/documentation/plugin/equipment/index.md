---
title: Devices
sidebar_label: Overview
pagination_label: Devices
description: "One Jeedom equipment per phone, tablet or computer: creating it, setting it up, choosing what it shows."
---

Each phone, tablet or computer that uses the app has its **equipment** in Jeedom, like a light or a sensor. This equipment contains everything specific to the device: its pages, its rights, its notifications and its commands.

:::info The rule
**One equipment = one device.** For two phones, create two equipment: [copying the configuration](./addEquipment.md#copier) of the first one saves you from redoing everything.
:::

<Figures>
  <Figure src="/img/plugin/equipment.webp" alt="The page of an equipment, with its settings and its QR code" width="760px">The page of an equipment</Figure>
</Figures>

<LinkCards>
  <LinkCard to="/docs/documentation/plugin/equipment/add-equipment" icon="qrcode" title="Adding a device">Creating the equipment, scanning the QR code, changing devices</LinkCard>
  <LinkCard to="/docs/documentation/plugin/equipment/reglages" icon="tune-variant" title="Settings of the equipment">Connection, user, access to the pages, position</LinkCard>
  <LinkCard to="/docs/documentation/plugin/equipment/deviceConfig" icon="view-dashboard-outline" title="The configuration assistant">The menus, the pages and what they contain</LinkCard>
  <LinkCard to="/docs/documentation/plugin/equipment/commands" icon="information-outline" title="Info commands">Battery, position, screen, network, volume...</LinkCard>
  <LinkCard to="/docs/documentation/plugin/equipment/actions" icon="gesture-tap-button" title="Action commands">Changing page, reading a text aloud, playing a sound...</LinkCard>
  <LinkCard to="/docs/documentation/app/multiJeedom" icon="account-switch" title="Sessions">Several layouts for the same device</LinkCard>
</LinkCards>

## The tabs of the equipment {#onglets}

| Tab | Content |
|---|---|
| **Équipement** (Equipment) | The [settings](./reglages.md), the assistant and the QR code |
| **Commandes Infos** (Info commands) | What the device [sends to Jeedom](./commands.md) |
| **Commandes Position** (Position commands) | Its position, and one command per [place](/docs/documentation/integration/geoloc/lieux) |
| **Commandes Actions** (Action commands) | What Jeedom can [make it do](./actions.md) |
| **Commandes Notifications** (Notification commands) | One command per [notification](/docs/documentation/integration/notifications/configurer) created |

## What is shared, what isn't {#partage}

| | Shared by all the devices | Specific to each device |
|---|:-:|:-:|
| The [widgets](/docs/documentation/widgets): name, commands, settings | ✅ | |
| The menus, the pages and what they contain | | ✅ |
| The [customization](/docs/documentation/widgets/apparence) of a widget made in the app | | ✅ |
| The notifications, the places, the commands | | ✅ |

So editing a widget changes its look everywhere; removing it from a page only concerns this device.
