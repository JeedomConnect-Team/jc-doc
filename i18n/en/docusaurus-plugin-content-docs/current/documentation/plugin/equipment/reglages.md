---
title: Settings of the equipment
description: "All the settings of the Équipement tab: connection, user, access to the pages, position, QR code."
keywords: ["QR code", "API key", "rights", "user"]
---

Open a device from the page of the plugin: its settings are in the **Équipement** (Equipment) tab. Don't forget to click **Sauvegarder** (Save) after a change.

<Figures>
  <Figure src="/img/plugin/equipment.webp" alt="The page of an equipment, with its settings and its QR code" width="760px" />
</Figures>

## General {#general}

The settings common to all Jeedom equipment: name, parent object, category.

- **Activer** (Enable): when unchecked, the app can no longer connect.
- **Visible**: shows the equipment on Jeedom's dashboard. No effect in the app.

## Connection {#connexion}

| Setting | Effect |
|---|---|
| **Activer la connexion par Websocket** (Enable the websocket connection) | Uses the [websocket](../configuration.md#websocket) instead of http. Your network must be configured for use away from home; not possible with the Jeedom DNS |
| **Activer le polling** (Enable polling) | The app asks for the new values itself, regularly. **To be checked with the Jeedom DNS**, or if the values don't update |

Only one of the two can be checked. **When in doubt, leave them unchecked**: that is the ordinary http connection. The differences are explained in [HTTP/Websocket connection](/docs/tutorials/connection).

## User and security {#utilisateur}

| Setting | Effect |
|---|---|
| **Utilisateur** (User) | The Jeedom user of this device. It decides what the app is allowed to do: a limited user can only run the commands they are allowed to. Its name and password are also used to connect without a QR code |
| **Mot de passe** (Password) | The password asked in the app before the actions protected by a password |

To ask for a confirmation, a code or a fingerprint in the app, see [Security](/docs/documentation/app/preferences/security).

## Layout {#mise-en-page}

| Setting | Effect |
|---|---|
| **Sessions** | The different [layouts](/docs/documentation/app/multiJeedom#les-sessions) of the device. The buttons add one, rename it or delete it; **Afficher** (Show) shows it in the app |
| **Assistant** → **Configurer l'appareil** (Configure the device) | Opens the [assistant](./deviceConfig.md) for the chosen session |
| **Configuration de l'équipement** (Configuration of the equipment) | [Export, import or copy](./addEquipment.md#copier) the chosen session |
| **Appareil enregistré** (Registered device) | The device attached to this equipment. **Détacher** (Detach) frees it to [connect another one](./addEquipment.md#changer) |
| **Notifications** → **Configurer** (Configure) | The [channels and notifications](/docs/documentation/integration/notifications/configurer) |
| **Voiture** (Car) → **Configurer** (Configure) | The [favorites shown in the car](/docs/documentation/integration/car/configurer) |

## Access to the pages {#acces}

Some pages of the app only appear if you allow them here:

| Checkbox | Page |
|---|---|
| **Accès scénarios** (Access to scenarios) | [Scenarios](/docs/documentation/app/pages/scenarios) |
| **Accès à la timeline** (Access to the timeline) | [Timeline](/docs/documentation/app/pages/timeline) |
| **Accès Interface web** (Access to the web interface) | [Web interface](/docs/documentation/app/pages/webInterface) |
| **Accès Programmations** (Access to automations) | [Automations](../../app/pages/programmation.md). **Voir** (See) lists the existing ones |

## Battery and volume {#divers}

| Setting | Effect |
|---|---|
| **Masquer la batterie sur page Equipement Jeedom** (Hide the battery on Jeedom's equipment page) | No longer shows this device on Jeedom's page of batteries |
| **Commande info Volume** (Volume info command) | *Android.* The volume given by the [`Volume actuel`](./commands.md#volume) (Current volume) command: a single one of your choice, or all of them one after the other |

## Position {#position}

These settings go with the [geolocation](/docs/documentation/integration/geoloc).

| Setting | Effect |
|---|---|
| **Ajouter données à la position** (Add data to the position) | The `Position` command also gives the altitude, the activity and the battery |
| **Afficher la position sur la carte globale** (Show the position on the global map) | Shows the device on the [Localisation map](/docs/documentation/integration/geoloc/positions#localisation) |
| **Personnaliser le repère** (Customize the marker) | The picture of the device on this map |
| **Personnaliser les Geofencing** (Customize the geofencing) | The [places](/docs/documentation/integration/geoloc/lieux#plugin) watched by the device |

## QR code and API key {#informations}

The **QR code** is used to [connect the app](./addEquipment.md#connecter). Click **Regénérer QR Code** (Regenerate the QR code) after changing the **user** or the **type of connection** of the equipment. After a change of address in the plugin's configuration, it is done for you.

The **API key** (Clé API) identifies the equipment to Jeedom. Regenerate it if you think someone else has seen your QR code: first close the app on the device, then scan the new QR code.

## Sharing for troubleshooting {#partager}

**Debug Configuration** → **Partager** (Share) saves a `..._DEBUG.json` file, to be sent to a developer **if they ask for it**. It isn't a backup: never import it into an equipment.
