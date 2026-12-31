---
title: Configuring your notifications
description: "Creating channels and notifications, in the app or in the plugin, and warning several devices."
keywords: ["push", "sound", "ringtone", "channel", "do not disturb"]
---

The settings are made **on both sides**, on the same configuration:

- **in the app**: `Preferences` → `Notifications` → `Notification management`, for this device;
- **in the plugin**: the **Assistant notification** (Notification assistant) button, a bubble, under the equipment, or `Notifications` → `Configurer` (Configure) on its page.

<Figures>
  <Figure src="/img/app/prefNotifications.png" alt="The management of the notifications in the app" width="300px">In the app</Figure>
  <Figure src="/img/app/notifEdit.png" alt="The settings of a notification" width="300px">A notification</Figure>
</Figures>

<Figures>
  <Figure src="/img/plugin/notifications.png" alt="The window of the plugin to configure the notifications" width="760px">In the plugin</Figure>
</Figures>

In the app, **+** adds an item, a tap opens it and a swipe sideways deletes it, after confirmation. In a notification, confirm with the ✓ of the header bar. In the plugin, always finish with **Sauvegarder** (Save): that is when the commands are created.

## Channels {#canaux}

A channel decides the noise a notification makes. It doesn't exist on the iPhone.

*Example*: keep `Défaut` (Default) for most of them, create `Silence` for what must not disturb you, and `Urgent` for what must always be heard.

Once the channel is created, choose its behavior on the device:

- **Android**: the cogwheel of the channel opens the settings of the phone. There you choose the ringtone, the vibration, the importance, and whether the channel overrides *Do Not Disturb*.
- **Computer**: the sound and the importance are set in the app, in the same list.

The `Défaut` channel can't be renamed or deleted.

## Notifications {#notifications}

Each notification creates **a command** of the equipment, which your scenarios use. The first one, `Notification`, exists from the start.

*Example*: `Urgent notif`, linked to the `Urgent` channel, red, with a button that sets off the alarm.

<Figures>
  <Figure src="/img/plugin/notificationEdit.png" alt="The settings of a notification in the plugin" width="560px" />
</Figures>

### Settings {#reglages}

| Setting | Effect | Android | iPhone | Computer |
|---|---|:-:|:-:|:-:|
| **Channel** | Sound and discretion ([see](#canaux)) | ✅ | | ✅ |
| **Update the existing one** | The new one replaces the previous one: only one is visible at a time | ✅ | | ✅ |
| **Persistence** | The notification can't be swiped away. It is removed by sending [`cancel`](./envoyer.md#retirer) | ✅ | | ✅ |
| **Critical alert**, **Alert volume** | Rings even in silent mode or *Do Not Disturb*, at the chosen volume (from 0 to 1, 0.9 by default) | | ✅ | ✅ |
| **In the car** | Also shown on the [car screen](../car/configurer.md#notifications) | ✅ | ✅ | |
| **Color**, **Picture** | Color and small picture of the notification. On the iPhone, they are seen on the [Notifications](/docs/documentation/app/pages/notifications) page of the app | ✅ | In the app | ✅ |
| **Actions** | Up to 3 buttons, which run a command or a scenario. They are ignored if the notification asks a [question](./envoyer.md#ask) | ✅ | ✅ | ✅ |

On Android, a priority alert is made with a channel: turn on *Override Do Not Disturb* in its settings.

### Trying a notification {#tester}

In the app, the **play** button of a notification sends it to the device. It is the fastest way to check a sound, a color or the permission of the phone.

## Warning several devices {#plusieurs}

Each device has its own notifications: Jeedom can't guess which ones to use for “everyone”. So you create your own groups, for example `Notify the parents` or `The whole family`.

<Figures>
  <Figure src="/img/plugin/notificationsMultiples.png" alt="The Notifications multiples window of the plugin" width="760px" />
</Figures>

<Steps>

1. On the page of the plugin, open **Notifications multiples** (Multiple notifications).
2. **Ajouter** (Add): give the group a name.
3. **Check** the notification to use for each device. Several groups can share the same one.
4. **Sauvegarder** (Save): the command of the group appears on each equipment checked. Use it only once, on any of them.

</Steps>

## Notification of the automations {#programmations}

The **Notify me** action of an [automation](../../app/pages/programmation.md) uses the notification chosen in the **Programmation** (Automation) tab of the plugin's window. By default, it is the first one.

## Other settings of the app {#general}

- **Auto remove** erases from the app the notifications more than a day, a week or a month old.
- **Centering the content** centers the texts on the [Notifications](/docs/documentation/app/pages/notifications) page.
