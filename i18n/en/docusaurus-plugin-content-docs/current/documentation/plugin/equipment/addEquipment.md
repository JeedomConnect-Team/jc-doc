---
id: add-equipment
title: Adding a device
description: "Creating the equipment of a device, connecting the app to it, changing devices, copying a configuration."
keywords: ["add a phone", "new phone", "add an equipment", "add a user"]
---

import MovedAnchors from '@site/src/components/Widgets/MovedAnchors';

<MovedAnchors dir="plugin/equipment" to={{
  configuration: 'reglages',
  'la-partie-général': 'reglages#general',
  'la-partie-paramètres': 'reglages#connexion',
  'la-partie-informations-position': 'reglages#position',
  'la-partie-informations': 'reglages#informations',
  'la-partie-partager-le-fichier-de-configuration': 'reglages#partager',
}} />

For a phone, a tablet or a computer to connect, create its equipment in Jeedom, then scan its QR code.

## Creating the equipment {#creer}

<Steps>

1. In Jeedom, open `Plugins` → `Communication` → `JeeConnect`, then click **Ajouter un Appareil** (Add a device).
2. Give it a **name** that says which device it is, for example “Lea's phone”.
3. Choose its **objet parent** (parent object), check **Activer** (Enable), and choose the Jeedom **utilisateur** (user) of the person who will use it.
4. Click **Sauvegarder** (Save). The QR code appears on the right.

</Steps>

With the **Jeedom DNS**, the plugin checks **Activer le polling** (Enable polling) by itself. The rest can wait: all the settings are described in [Settings of the equipment](./reglages.md).

## Connecting the app {#connecter}

<Steps>

1. On the device, open JeeConnect and tap **Scan the QR code**.
2. Point at the QR code of the equipment, on your computer's screen.

</Steps>

The app receives the address, the user and the equipment: there is nothing to type. The device is now **attached** to this equipment.

No camera, or no computer at hand? The app can also connect with an address, a user name and a password: see [Connecting](/docs/documentation/app/connexion).

:::warning The QR code opens your home
It contains what is needed to connect in place of the chosen user. Don't publish it, not even in a request for help on the forum.
:::

Now fill the pages, with the [configuration assistant](./deviceConfig.md) or [in the app](/docs/documentation/app/mise-en-page).

## Changing devices {#changer}

You have a new phone? **Keep the same equipment**: you get your pages, your notifications and your commands back, and your scenarios keep working.

<Steps>

1. On the page of the equipment, on the **Appareil enregistré** (Registered device) row, click **Détacher** (Detach).
2. On the new phone, scan the QR code.

</Steps>

If you don't detach the old one, the equipment is shown as **attached** to it in the app. A Jeedom administrator can still take it over from the new phone; for other users, it is grayed.

The settings made in the app itself (theme, look, sizes of the widgets...) aren't in the equipment: use the [backup of the app](/docs/documentation/app/preferences/backup).

## Copying a configuration {#copier}

The menus, the pages and their content can go from one equipment to another, with the buttons of the **Configuration de l'équipement** (Configuration of the equipment) row.

<Figures>
  <Figure src="/img/plugin/equipment-config.webp" alt="The Sessions, Assistant and Configuration de l'équipement rows" width="640px" />
</Figures>

| Button | Use |
|---|---|
| **Copier vers** (Copy to) | Copies the layout to one or more other equipment |
| **Exporter** (Export) | Saves the layout in a file |
| **Importer** (Import) | Reads an exported file back, into the session of your choice or into a new one |

These three buttons act on the **session chosen** in the list just above. If the equipment only has one, you don't have to worry about it.

<Figures>
  <Figure src="/img/plugin/equipment-copy.webp" alt="The Copier vers window, with the list of the equipment" width="420px">Choosing the equipment to fill</Figure>
</Figures>

**Copier vers** can also take the **customizations** of the widgets along. If the target equipment already has a session with the same name, it is **replaced** after you agree.

The copy doesn't take the sizes and positions of the [advanced grid](/docs/documentation/app/mise-en-page/grille-avancee) along, since they depend on the screen: see the [Copying the settings](/docs/tutorials/recopie) tutorial.

:::tip Two layouts on the same device
No need to create a second equipment: add a [session](/docs/documentation/app/multiJeedom#les-sessions) with the **+** button, empty or copied from another one.
:::

## Disabling or deleting {#supprimer}

- When **disabled** (**Activer** unchecked), the equipment keeps everything, but the app can no longer connect to it.
- **Supprimer** (Delete) erases the equipment, its pages and its commands. Your widgets remain in the plugin.
