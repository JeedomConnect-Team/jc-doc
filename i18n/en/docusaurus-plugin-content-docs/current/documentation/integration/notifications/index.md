---
title: Notifications
sidebar_label: Overview
pagination_label: Notifications
keywords: ["push notification", "push notifications", "alert"]
description: "Receiving Jeedom's messages on the phone, the tablet, the computer and in the car."
---

import MovedAnchors from '@site/src/components/Widgets/MovedAnchors';

<MovedAnchors dir="integration/notifications" to={{
  'les-canaux': 'configurer#canaux',
  'les-notifications': 'configurer#notifications',
  'comment-envoyer-une-notification-': 'envoyer',
  'comment-envoyer-une-notification-à-tous-les-appareils-': 'configurer#plusieurs',
  app: 'configurer',
  'options-denvoi': 'envoyer#options',
  'les-options-disponibles': 'envoyer#options',
  'syntaxe-1--dans-le-champ-titre': 'envoyer#titre',
  'syntaxe-2--dans-un-bloc-code': 'envoyer#code',
  'supprimer-une-notification-affichée-android': 'envoyer#retirer',
  'utilisation-avec-ask': 'envoyer#ask',
  'options-de-configuration-plugin': 'configurer#reglages',
  'envoyer-des-images': 'images',
}} />

Jeedom can send you a message, as it would by text message or e-mail: the door opened while you were away, the washing machine is done, someone is ringing. The message arrives even when the app is closed, and can contain a photo, buttons or a question.

<Figures>
  <Figure src="/img/app/notifTray.png" alt="Notifications from Jeedom in the panel of a phone" width="300px">On the phone</Figure>
  <Figure src="/img/app/pageNotifications.png" alt="The Notifications page of the app" width="300px">In the app</Figure>
</Figures>

<LinkCards>
  <LinkCard to="/docs/documentation/integration/notifications/configurer" icon="tune-variant" title="Configuring your notifications">Channels, color, picture, buttons, several devices</LinkCard>
  <LinkCard to="/docs/documentation/integration/notifications/envoyer" icon="send-outline" title="Sending a notification">Title, page to open, question, removal</LinkCard>
  <LinkCard to="/docs/documentation/integration/notifications/images" icon="image-outline" title="Sending pictures">A camera photo, a file</LinkCard>
  <LinkCard to="/docs/documentation/app/pages/notifications" icon="bell-outline" title="The Notifications page">Reading again, answering and erasing in the app</LinkCard>
</LinkCards>

## First notification {#premiere}

Each equipment already has a notification, ready to use.

<Steps>

1. **Open a scenario** in Jeedom and add an action.
2. **Choose the `Notification` command** of your JeeConnect equipment.
3. **Write the message**, and a title if you want.
4. **Launch the scenario**: the notification arrives on the device.

</Steps>

Nothing arrives? Check that the notifications of JeeConnect are allowed in the settings of the device, then send a test from the app with the [**Test** button](./configurer.md#tester).

## Three words to know {#vocabulaire}

| | What it is | Example |
|---|---|---|
| **Notification** | A template for messages: a color, a picture, buttons. Each notification becomes **a command** of the equipment | `Urgent notif`, red, with a *House alarm* button |
| **Channel** | The way the device reacts: ringtone, vibration, discretion. Several notifications can share a channel | `Silence`, without any sound |
| **Sending options** | What you add when sending | The page to open, a photo |

So you set the channels and the notifications once and for all, then your scenarios use the commands.

## Depending on the device {#appareils}

| | Android | iPhone, iPad | Computer |
|---|---|---|---|
| **Sound and discretion** | In the settings of the phone, channel by channel | Sound of the system, or [critical alert](./configurer.md#reglages) | In the app, channel by channel |
| **App closed** | The notification arrives | The notification arrives | It is shown the next time the app opens |
| **Answering a question** | In the notification or in the app | In the notification (long press) or in the app | In the notification or in the app |
| **In the car** | [Android Auto, Android built in](../car/configurer.md#notifications) | [CarPlay](../car/configurer.md#notifications) (iOS 18.4 or newer) | |

### On a computer {#ordinateur}

The notifications arrive as long as the app is open. To receive them without keeping the window on screen, turn on **Stay in the notification area** (**Stay in the menu bar** on a Mac) in `Preferences` → `Startup and notification area`: the app stays open next to the clock when you close its window. [Find out more](../service/ordinateur.md)

What you missed is shown the next time the app opens: the 5 most recent ones, plus the critical alerts, the persistent notifications and the questions still unanswered. Jeedom keeps them for 7 days at most.
