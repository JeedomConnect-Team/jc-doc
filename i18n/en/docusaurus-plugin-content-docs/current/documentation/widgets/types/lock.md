---
title: "Lock"
hide_title: true
description: "A smart lock, with the state of the door, the battery and the last person who used it."
keywords: ["door lock", "bolt"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="lock" name="Lock" plugin="Serrure" summary="A smart lock, with the state of the door, the battery and the last person who used it." family="Security and presence" familyId="securite" since="2.0.0" />

<WidgetShots type="lock" name="Lock" />

<AtGlance tap="Locks or unlocks the lock." view="The state of the lock and its buttons: lock, unlock and, if it supports it, open the door." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Status" plugin="Statut" type="Info command" required generic="LOCK_STATE">

Lock state (Locked=1, Unlocked=0)

</Option>

<Option name="Lock" plugin="Verrouiller" type="Action command" required generic="LOCK_CLOSE">

Locks the door

</Option>

<Option name="Unlock" plugin="Déverrouiller" type="Action command" required generic="LOCK_OPEN">

Unlocks the door

</Option>

<Option name="Open the door" plugin="Ouvrir la porte" type="Action command">

Lock able to pull the latch: the door opens

</Option>

<Option name="Door" plugin="Porte" type="Info command" generic="OPENING">

Door contact (Closed=0, Open=1)

</Option>

<Option name="Battery" plugin="Batterie" type="Info command" generic="BATTERY">

Battery level in %

</Option>

<Option name="Last user" plugin="Dernier utilisateur" type="Info command">

Name of the last person who used the lock

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device, Control from the lock screen. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#statusText#` | Status 'Locked' or 'Unlocked' |
| `#battery#` | Battery level |
| `#user#` | Last user |

<!-- AUTO:CONFIG:END -->
