---
title: The plugin
sidebar_label: Overview
pagination_label: The plugin
description: "The JeeConnect plugin, on the Jeedom side: your devices, your widgets and what the app shows."
---

The plugin is the part of JeeConnect installed **in Jeedom**. It knows your devices, your widgets and the content of each page; the app shows what the plugin gives it.

Once it is set up, you only come back to it for the settings that concern Jeedom: many things can also be done [in the app](/docs/documentation/app).

:::info The plugin is in French
The plugin is only available in French. These pages give the names of its buttons and options as you see them, followed by their meaning in English.
:::

<LinkCards>
  <LinkCard to="/docs/documentation/plugin/plugin-config" icon="cog-outline" title="Configuring the plugin">The addresses of Jeedom, the websocket, the pictures, the location</LinkCard>
  <LinkCard to="/docs/documentation/plugin/equipment" icon="tablet-cellphone" title="Devices">One equipment per phone, tablet or computer</LinkCard>
  <LinkCard to="/docs/documentation/plugin/equipment/deviceConfig" icon="view-dashboard-outline" title="The configuration assistant">The menus, the pages and the widgets of a device</LinkCard>
  <LinkCard to="/docs/documentation/plugin/equipment/commands" icon="information-outline" title="Info commands">What Jeedom knows about the device</LinkCard>
  <LinkCard to="/docs/documentation/plugin/equipment/actions" icon="gesture-tap-button" title="Action commands">What Jeedom can make the device do</LinkCard>
  <LinkCard to="/docs/documentation/plugin/outils" icon="wrench-outline" title="Maintenance and troubleshooting">Overviews, backup, logs, reset</LinkCard>
</LinkCards>

## The page of the plugin {#page}

In Jeedom, open `Plugins` → `Communication` → `JeeConnect`.

<Figures>
  <Figure src="/img/plugin/home.webp" alt="The main page of the plugin: management, devices, widgets and components" width="760px">The main page of the plugin</Figure>
</Figures>

### Gestion (Management) {#gestion}

| Button | What it does |
|---|---|
| **Ajouter un Appareil** (Add a device) | Creates the [equipment](./equipment/addEquipment.md) of a phone, a tablet or a computer |
| **Ajouter un Widget** (Add a widget) | Creates a [widget](/docs/documentation/widgets/creer) |
| **Ajouter un Composant** (Add a component) | Creates a [component](/docs/documentation/widgets/composants): text, button, gauge... |
| **Création de widgets en masse** (Bulk creation of widgets) | Creates several widgets at once, from the generic types of your equipment |
| **Notifications multiples** (Multiple notifications) | Sends the same notification to [several devices](/docs/documentation/integration/notifications/configurer#plusieurs) |
| **Localisation** (Location) | Shows your devices on [a map](/docs/documentation/integration/geoloc/positions#localisation) |
| **Configuration** | Opens the [configuration of the plugin](./configuration.md) |
| **Services de streaming** (Streaming services) | Sets the access to cameras and web pages [away from home](/docs/documentation/integration/distance) |
| **Télécharger l'application** (Download the app) | Gives the links to the app stores |
| **Plus d'options** (More options) | Shows the [maintenance tools](./outils.md) |

Two buttons only appear if there is something to fix: **Erreur** (Error, in red) and **Warning** (in orange). See [Widgets to fix](./outils.md#corriger).

### Mes appareils (My devices) {#appareils}

Click a device to open its [settings](./equipment/reglages.md). Three buttons, under its name, save time:

- the first one opens the [configuration assistant](./equipment/deviceConfig.md), for the menus and the pages;
- the second one sets its [notifications](/docs/documentation/integration/notifications/configurer);
- the third one chooses its [places](/docs/documentation/integration/geoloc/lieux#plugin).

### Mes widgets, Mes composants (My widgets, My components) {#widgets}

All your widgets are there, whether they are shown on a device or not. Click one to edit it.

- **Rechercher** (Search) finds a widget by its name or its number (`id`), shown when the mouse is over it.
- **Tri** (Sort) sorts them by room, name or type; **Filtre** (Filter) only keeps one type.
- A **grayed** widget is disabled: the app doesn't show it.

## What do you want to do? {#besoins}

| You want to... | See |
|---|---|
| Install the app on a new phone | [Adding a device](./equipment/addEquipment.md) |
| Replace a phone without redoing everything | [Changing devices](./equipment/addEquipment.md#changer) |
| Give the same pages to the whole family | [Copying the configuration](./equipment/addEquipment.md#copier) |
| Create the menus and fill the pages | [The configuration assistant](./equipment/deviceConfig.md) |
| Use the app away from home | [The addresses of Jeedom](./configuration.md#adresses) |
| Hide a menu or change page from a scenario | [Action commands](./equipment/actions.md) |
| Change a module without redoing its widgets | [Replacing commands](/docs/documentation/widgets/commandes-jeedom#remplacer) |
| Keep a copy of your widgets | [Backing up and transferring](./outils.md#sauvegarder) |
| Understand why something doesn't work | [Troubleshooting](./outils.md#depannage) |
