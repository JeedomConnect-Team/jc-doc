---
title: Sending pictures
description: "Attaching a camera photo or a file to a notification, and understanding why it doesn't arrive."
keywords: ["photo", "camera snapshot", "attachment"]
---

The `files` option attaches one or more pictures to a notification: the photo of the doorbell, a camera snapshot, a chart.

In the `Titre` (Title) field of a notification command:

```
title=Doorbell | gotoPageIdOnTap=262 | files=/var/www/html/data/img/doorbell.jpg
```

In a code block, with several pictures:

```php
cmd::byString("#[Home][My phone][Notification]#")->execCmd(array(
  "title"   => "Motion detected",
  "message" => "Entrance and garage",
  "files"   => array(
    "/var/www/html/data/img/entrance.jpg",
    "/var/www/html/data/img/garage.jpg"
  )
));
```

## What you will see {#affichage}

- **Android**: the first picture (`jpg`, `jpeg`, `png`, `gif`, `webp`) is shown large in the notification.
- **iPhone**: a preview of the first file.
- **Everywhere**: all the files are on the [Notifications](/docs/documentation/app/pages/notifications) page of the app.

## The picture doesn't arrive? {#probleme}

The plugin doesn't send the picture, but a link: it is **the device that downloads it** from your Jeedom when the notification arrives. Check in this order:

1. **Jeedom can be reached from outside.** The link uses the `Adresse http externe` (External http address) of the plugin's configuration or, if it is empty, Jeedom's external access. It must work on Wi-Fi as well as on 4G/5G.
2. **The path is absolute**, for example `/var/www/html/data/img/doorbell.jpg`. A relative path or an `http://...` address doesn't work.
3. **The file is in Jeedom's folder** (`/var/www/html/...`), not in `/tmp`. `/var/www/html/data/` suits your files well.
4. **The file exists at the time of sending.** A file that can't be found is ignored, without an error message. If the scenario takes a photo just before, wait until it is finished.
5. **The user is allowed to read it.** The file is requested with the Jeedom user of the equipment. If this user isn't an administrator, they only have access to the public folders of the plugins, and not to the paths containing `log`, `backup`, `scenario`, `.tar` or `.gz`. The `.php` files are always refused.
