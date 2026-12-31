---
title: Notifications
---

The **Notifications** page keeps the notifications received on the device, the most recent first, sorted by day. There you can read a message again, see a photo again or answer a question from Jeedom.

<Figures>
  <Figure src="/img/app/pageNotifications.png" alt="The Notifications page" width="300px" />
</Figures>

It gathers the notifications of all your Jeedoms, if you have [several](/docs/documentation/app/multiJeedom). Opening it marks all the notifications as read, and the badge disappears.

## What a notification shows {#ce-que-montre-une-notification}

- its color, its icon, its title, its message and its time;
- its photos, its videos and its files;
- its action buttons, to be tapped as in the notification itself;
- for a question ([Ask](/docs/documentation/integration/notifications/envoyer#ask)), the suggested answers. **Another answer** lets you write one, if the question allows it. Once the question is answered or has expired, the card says so.

The look and the content of the notifications are set in Jeedom: see [Notifications](/docs/documentation/integration/notifications).

## Deleting {#supprimer}

- **One notification**: swipe it left or right. **Cancel** brings it back, for a few seconds.
- **Several**: the trash can in the header bar offers to erase everything, or only what is more than a day, a week or a month old.
- **Automatically**: choose a duration in `Preferences` → `Notifications` → `Auto remove`.

Only the device is concerned: nothing is deleted in Jeedom.

## Hiding some notifications {#masquer-certaines-notifications}

The filter button of the header bar chooses the notifications shown, according to their type in Jeedom. This choice is kept.
