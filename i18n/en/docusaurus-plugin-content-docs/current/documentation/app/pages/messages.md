---
title: Messages
---

The **Messages** page shows Jeedom's message center: the errors and warnings of the plugins, the scenarios and Jeedom itself, sorted by day.

<Figures>
  <Figure src="/img/app/pageMessages.png" alt="The Messages page" width="300px">The Messages page</Figure>
  <Figure src="/img/app/pageMessage.png" alt="A full message" width="300px">A full message</Figure>
</Figures>

:::note
Don't confuse it with the [Notifications](/docs/documentation/app/pages/notifications) page, which keeps what Jeedom sent to this device.
:::

## Reading the messages {#lire-les-messages}

- The card at the top tells how many messages are in Jeedom. On the ring, today's messages are in orange.
- `× 3` next to a name: the same message came 3 times. The time is that of the last one.
- Tap a message to read it in full. Depending on where it comes from, buttons let you **copy** it, open the **logs** of the plugin, the **Plugins** page or the **Scenarios** page.

## Filtering {#filtrer}

- **For a moment**: tap the name of a plugin in the card at the top.
- **For good**: the filter button of the header bar hides the messages of the plugins of your choice. The card at the top reminds you how many messages are hidden.

## Deleting {#supprimer}

An administrator can delete:

- **one message**, by swiping it left or right, with a few seconds to undo;
- **all the messages**, with the trash can in the header bar then a slider to slide. The messages hidden by the filter are deleted too.

:::caution
The messages are deleted in Jeedom, therefore for all your devices.
:::
