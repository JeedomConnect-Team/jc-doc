---
title: The device in Jeedom
sidebar_label: Overview
pagination_label: The device in Jeedom
description: "What the device tells Jeedom, and what Jeedom can make it do."
---

import MovedAnchors from '@site/src/components/Widgets/MovedAnchors';

<MovedAnchors dir="integration/service" to={{
  'liste-des-déclencheurs-disponibles': 'android#declencheurs',
  'optimisation-batterie': 'android#batterie',
  'applications-dalarme': 'android#alarmes',
  steps: 'android#steps',
  streaming: 'camera-tablette',
  actions: 'actions',
}} />

Your phone, your tablet or your computer becomes an equipment like any other. Jeedom knows its battery or the state of its screen, and can run actions on it: reading a text aloud, turning the screen on, playing a sound.

<Figures>
  <Figure src="/img/app/service.png" alt="The management of the service on Android" width="300px">The Android service</Figure>
  <Figure src="/img/app/actions.png" alt="The actions allowed on the device" width="300px">The allowed actions</Figure>
</Figures>

<LinkCards>
  <LinkCard to="/docs/documentation/integration/service/android" icon="cellphone-cog" title="Android service">Information sent, triggers, battery, step count</LinkCard>
  <LinkCard to="/docs/documentation/integration/service/ordinateur" icon="monitor" title="On a computer">Staying open next to the clock, starting with the session</LinkCard>
  <LinkCard to="/docs/documentation/integration/service/actions" icon="gesture-tap-button" title="Actions on the device">Making it speak, ring, light up... and choosing what is allowed</LinkCard>
  <LinkCard to="/docs/documentation/integration/service/camera-tablette" icon="cctv" title="The device as a camera">Streaming its camera and detecting faces</LinkCard>
</LinkCards>

## How it works {#principe}

- **From the device to Jeedom**: the **information** arrives in the commands of the equipment. A **trigger** decides when: the screen turns on, the charger is plugged in, or every 15 minutes. At each trigger, **all** the information is sent.
- **From Jeedom to the device**: the **actions** are commands run by your scenarios. You choose on the device those you allow.

For this to work all the time, the app must keep running:

| | What to turn on |
|---|---|
| **Android** | The [service](./android.md), which works even when the app is closed |
| **Computer** | [Stay in the notification area](./ordinateur.md), so that closing the window doesn't quit the app |
| **iPhone, iPad** | Nothing: the system doesn't allow a service. The battery is sent when the app is open, and the actions that exist on the iPhone require it to be open |

The full lists: [Info commands](/docs/documentation/plugin/equipment/commands) and [Action commands](/docs/documentation/plugin/equipment/actions).

## An example {#exemple}

A wall tablet that lights up when someone enters the room:

<Steps>

1. On the tablet, turn on the **service** and allow the **Turn on the screen** action.
2. In Jeedom, create a scenario triggered by the motion detector.
3. Add the `Allumer écran` (Turn the screen on) command of the tablet's equipment.

</Steps>
