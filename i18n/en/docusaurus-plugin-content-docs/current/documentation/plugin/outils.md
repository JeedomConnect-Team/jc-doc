---
title: Maintenance and troubleshooting
description: "Overviews, widgets to fix, backup and transfer, logs, reset."
keywords: ["problem", "error", "failure", "doesn't work", "not working", "can't connect", "troubleshooting", "logs"]
---

Keeping an eye on all your widgets and devices, making a copy of them, and finding where a problem comes from.

## The tools {#outils}

On the page of the plugin, **Plus d'options** (More options) adds four buttons at the end of the Gestion (Management) part.

<Figures>
  <Figure src="/img/plugin/management.webp" alt="The management buttons, with the additional options" width="760px">The buttons after clicking “Plus d'options”</Figure>
</Figures>

| Button | What it does |
|---|---|
| **Synthèse des widgets** (Summary of the widgets) | [All the widgets](#synthese-widgets) in a table |
| **Synthèse des équipements JC** (Summary of the JC equipment) | [All the devices](#synthese-equipements) in a table |
| **Remplacer des commandes** (Replace commands) | Changes an equipment or a command [in all the widgets](/docs/documentation/widgets/commandes-jeedom#remplacer) |
| **Config types génériques** (Generic types config) | Opens the Jeedom page that assigns the generic types, on which the [automatic creation](/docs/documentation/widgets/creer#automatiquement) depends |

### Summary of the widgets {#synthese-widgets}

One widget per row: type, room, name, subtitle, state, forced display, blocking options, and **Nb Eq**, the number of devices that use it.

- **To edit** a widget: click its number.
- **To edit or delete several widgets** at once: check them, then choose the action.
- **Exporter CSV** (Export CSV): saves the table, to open it in a spreadsheet.

### Summary of the equipment {#synthese-equipements}

<Figures>
  <Figure src="/img/plugin/equipment-summary.webp" alt="The table of all the devices and their settings" width="760px" />
</Figures>

The main [settings](./equipment/reglages.md) of all your devices, side by side: name, room, type of connection, access to the pages, position, user. Change what you want in the table, then click **Sauvegarder** (Save). The QR code of a device shows when the mouse is over it.

## Widgets to fix {#corriger}

| Button | What it reports | What to do |
|---|---|---|
| **Erreur** (Error), in red | Some widgets use a command that **no longer exists**, or whose name must be updated | Open the widget, choose the right command, save |
| **Warning**, in orange | Some widgets depend on an equipment that is **missing or disabled** | Enable the equipment in Jeedom again, or remove the widget |

Clicking the button only shows the widgets concerned. If you changed a module, [Replacing commands](/docs/documentation/widgets/commandes-jeedom#remplacer) fixes them all in one go.

## Backing up and transferring {#sauvegarder}

The **Jeedom backup** already contains the whole plugin. The exports are for transferring a part of it to another Jeedom, or for keeping a copy before a big change.

| What | Where |
|---|---|
| The **layout of a device** | **Exporter** (Export), in the settings of the [equipment](./equipment/addEquipment.md#copier) |
| All the **widgets** | **Exporter** (Export) → **Widgets**, at the bottom of the plugin's configuration |
| All the **customizations** made in the app | **Exporter** (Export) → **Personnalisation** (Customization), at the same place |
| The **preferences of the app** | In the app: [Backup](/docs/documentation/app/preferences/backup) |

<Figures>
  <Figure src="/img/plugin/config-danger.webp" alt="The danger zone, at the bottom of the plugin's configuration" width="760px">At the bottom of the plugin's configuration</Figure>
</Figures>

**Importer** (Import) reads the files of widgets and customizations back. A widget of the file **replaces** the one with the same number (`id`).

:::warning To another Jeedom
A widget refers to its commands by their number. On another Jeedom, these numbers no longer match: the commands must be chosen again.
:::

### Cleaning up {#menage}

**Utilisation des widgets** (Use of the widgets) → **Lister** (List) shows:

- the **non-utilisés** (unused) widgets, which aren't on any device;
- the **non-existants** (non-existent) widgets, present on the page of a device but deleted from the plugin;
- **all** the widgets, with the number of times each one is used.

### Starting over {#reinitialiser}

| Button | What you lose |
|---|---|
| **Réinitialiser l'ensemble des équipements** (Reset all the equipment) | The menus and pages of **all** your devices. The widgets remain |
| **Supprimer tous les widgets** (Delete all the widgets) | **All** the widgets, and the menus and pages of all your devices |

:::danger
These two actions can't be undone. Make a Jeedom backup first.
:::

For a single device, use **Réinitialiser** (Reset) in [its assistant](./equipment/deviceConfig.md#enregistrer) instead.

## Something doesn't work {#depannage}

| Problem | What to check |
|---|---|
| The app doesn't connect | The [addresses of Jeedom](./configuration.md#adresses), and that the equipment is **enabled** |
| It connects at home, not elsewhere | The **external http address**: open it in the phone's browser, without Wi-Fi |
| The values don't change by themselves, with the Jeedom DNS | The **Activer le polling** (Enable polling) option of the [equipment](./equipment/reglages.md#connexion) |
| The equipment is grayed in the app | It is [attached to another device](./equipment/addEquipment.md#changer) |
| A widget is missing on the device | That it is **enabled**, [placed on a page](./equipment/deviceConfig.md#widgets), and that the assistant was saved |
| The daemon says “Address already in use” | [The answer in the FAQ](/docs/documentation/faq#qAddressUsed) |
| “Vous ne pouvez pas envoyer de notifications !” (You can't send notifications!) in the configuration | A file of the plugin is missing: click **Réinitialiser** (Reset), next to the message |
| The “A lire” (To read) message keeps coming back | [The answer in the FAQ](/docs/documentation/faq#qWarning) |

### The logs {#logs}

The plugin writes what it does in its logs, available at the top of its configuration page. To look into a problem, set the level to **Debug**, do again what doesn't work, then look at the log. **Then set the level back**: the Debug mode writes a lot.

The app also has [its own logs](/docs/documentation/app/pages/logs).

### Asking for help {#aide}

On the right of the page of the plugin:

- **Créer un post Community** (Create a Community post) opens a new message on Jeedom's forum;
- **Infos** prepares the description of your installation, to copy into this message.

A developer may also ask you for the file of your equipment: **Partager** (Share) button, in [its settings](./equipment/reglages.md#partager).
