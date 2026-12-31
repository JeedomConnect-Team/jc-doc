---
title: Backup and restore
keywords: ["backup", "reset", "change phones", "new phone", "restore"]
---

<Figures>
  <Figure src="/img/app/prefBackup.png" alt="The Backup and restore card" width="360px" />
</Figures>

The settings of the app are saved on the device. The backup sends a copy of them **to Jeedom**, with the equipment used: handy before changing phones or installing the app again.

## Backup {#sauvegarder}

<Figures>
  <Figure src="/img/app/backupDialog.png" alt="The content of the backup" width="330px" />
</Figures>

Give the backup a name (the date and time by default) and choose its content:

- **App settings**: all the settings, the app shortcuts, the quick shortcuts and the list of the connected Jeedoms;
- **Geolocation settings**;
- **Notification history**;
- **Grid layouts**: the layout of the [advanced grids](/docs/documentation/app/mise-en-page/grille-avancee).

The menus, the widgets and their customizations aren't in it: they are already in the plugin, therefore in Jeedom's backups.

:::caution
With the preferences or the grids, the backup contains the API key of your equipment: don't share this file.
:::

## Automatic backup {#sauvegarde-auto}

Backs everything up, automatically: never (by default), every day, every week or every month. It takes place when the app opens, if the time has elapsed.

## Restore and edit backups {#restaurer-et-gérer-les-sauvegardes}

Shows the backups, from the most recent to the oldest. Select one then tap **Restore**, or delete it with the trash can.

:::info Changing phones
The backups are stored by equipment. On the new phone, first connect to the **same equipment** as the old one: its backups then appear in this list.
:::

With several Jeedoms, the restoration connects them again too: see [Sessions and several Jeedoms](/docs/documentation/app/multiJeedom#sauvegarde-et-restauration).

## Reset configuration to default {#réinitialiser-la-configuration-par-défaut}

Sets the settings of the app back to their original value, and turns the geolocation off. Your menus and your widgets don't change.
