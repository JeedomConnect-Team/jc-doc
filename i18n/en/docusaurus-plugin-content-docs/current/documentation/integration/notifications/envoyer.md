---
title: Sending a notification
description: "The notification command: title, page to open, buttons, question and removal."
keywords: ["push", "alert", "ask", "question", "buttons", "answer", "scenario"]
---

A notification is sent with a command of the equipment, from a scenario, an interaction, a code block or anything that can run a Jeedom command. It has two fields:

| Field | Content |
|---|---|
| **Message** | The text of the notification |
| **Titre** (Title) | A simple title, or [options](#options): title, page to open, pictures... |

A title and a message are enough in most cases. The rest of this page is for going further.

## The options {#options}

| Option | Value | Effect |
|---|---|---|
| `title` | text | The title |
| `gotoPageIdOnTap` | `id` of a page | A **tap on the notification** opens this page. Without this option, it opens the *Notifications* page. Also accepts `notifications`, `scenarios`, `rooms`, `timeline`, `messages` and `webview` |
| `gotoPageId` | `id` of a page | Adds a **button** that opens the page |
| `gotoWidgetId` | `widgetId` of a widget | Adds a **button** that opens the details of the widget |
| `files` | paths of files in Jeedom | Attaches [pictures or files](./images.md) |
| `launchActivity` | *package* of an app, for example `com.android.chrome` | *Android only.* Launches this app when tapping the notification or one of its buttons. Requires the same permission as the [`Lancer App`](/docs/documentation/plugin/equipment/actions#autorisations) (Launch app) command |
| `message` | text | Replaces the `Message` field. Only in the `Titre` field |

:::info Where can I find the ids?
- The `id` of a page is shown when the mouse is over the menus, in the configuration of the device in the plugin.
- The `widgetId` can be read in the configuration of the widget on the equipment.

The page or the widget must be used by the device that receives the notification. Otherwise, the button isn't added and the tap doesn't change pages.
:::

### In the Titre field {#titre}

Write the options as `key=value`, separated by a `|`. This works everywhere.

```
title=You've got mail | gotoPageIdOnTap=10 | files=/var/www/html/data/img/mail.png
```

The notification is called “You've got mail”, shows the picture, and a tap opens page 10.

- The spaces around the `|` and the `=` don't count, nor do the quotes around a value.
- A value can't contain a `|`.
- Several files are separated by a comma: `files=/var/www/html/data/img/a.jpg,/var/www/html/data/img/b.jpg`.

:::warning A title with an = sign
As soon as the `Titre` field contains an `=`, it is read as a list of options. With `Temperature = 20°C`, the notification would therefore have no title: write `title=Temperature 20°C`.
:::

### In a code block {#code}

Pass the options directly, as keys of the array sent to the command:

```php
cmd::byString("#[Home][My phone][Notification]#")->execCmd(array(
  "title"           => "Doorbell",
  "message"         => "Someone is at the door",
  "gotoPageIdOnTap" => "262",
  "files"           => array('/var/www/html/data/img/doorbell.jpg')
));
```

`files` accepts an array, or paths separated by commas. You can mix the two ways of writing: if an option is given twice, the key of the array wins.

## Asking a question (Ask) {#ask}

The **Demander** (*Ask*) action of a Jeedom scenario works with the JeeConnect notifications. The notification then shows one button per answer, or a field to write freely.

- Give as many answers as you want: those that don't fit in the notification are still offered on the [Notifications](/docs/documentation/app/pages/notifications) page of the app.
- With a time limit, it is no longer possible to answer once it has passed.
- The action buttons of the notification aren't shown during a question.

## Removing a notification {#retirer}

Send the message `cancel` with the same command: the notification shown disappears. This works on Android and on a computer, for a notification set to [**Update the existing one** or **Persistence**](./configurer.md#reglages).

*Example*: a persistent “The window is open” notification, which the scenario removes when the window closes.
