---
id: plugin-config
title: Configuring the plugin
description: "The addresses of Jeedom, the websocket, the cameras, your own pictures and the location."
---

import MovedAnchors from '@site/src/components/Widgets/MovedAnchors';

<MovedAnchors dir="plugin" to={{
  'logs-et-surveillance': 'outils#logs',
  'la-zone-des-dangers': 'outils#sauvegarder',
}} />

In Jeedom: `Plugins` → `Communication` → `JeeConnect` → **Configuration**.

Everything is already filled in when the plugin is installed. **If the app connects, you have nothing to change here.** A grayed value is the one the plugin uses as long as the field is empty.

## The addresses of Jeedom {#adresses}

<Figures>
  <Figure src="/img/plugin/config-access.webp" alt="The addresses and ports in the plugin's configuration" width="700px" />
</Figures>

| Field | What to enter |
|---|---|
| **Adresse http externe** (External http address) | The address of Jeedom from outside your home |
| **Adresse http interne** (Internal http address) | The address of Jeedom on your local network |

The app uses the internal address at home, and the external one elsewhere. If left empty, they take the values of Jeedom's network configuration.

:::info After a change
When you save, the plugin updates the **QR codes** of all your equipment and restarts its daemon if needed. Then restart the app on your devices. An address typed by hand in the app must be corrected in the app.
:::

## The websocket {#websocket}

The app connects over **http**, with nothing to set up. The **websocket** is another way to connect, faster and more stable, but your network must be configured to use it away from home. The [HTTP/Websocket connection](/docs/tutorials/connection) tutorial explains it step by step.

| Field | Role | Default |
|---|---|---|
| **Connexion IPV6** (IPv6 connection) | To be checked if your network uses IPv6 | Unchecked |
| **Port Websocket JC** (JC websocket port) | The port the app connects to | `8090` |
| **Port Socket Démon** (Daemon socket port) | The port between the daemon and Jeedom | `58090` |
| **Adresse websocket externe** (External websocket address) | The address from outside, for example `ws://mydomain.com:8090` | |
| **Adresse websocket interne** (Internal websocket address) | The address on your local network, for example `ws://192.168.1.10:8090` | |

Only change a port if it is already used by another program.

The websocket is then turned on **device by device**, in the [settings of the equipment](./equipment/reglages.md#connexion). It doesn't work with the Jeedom DNS.

### The daemon {#démon}

The daemon is the program that holds the websocket connection. **If none of your devices uses the websocket, it is useless**: you can turn it off, at the top of the configuration page.

## The cameras {#cameras}

**Port go2rtc** (go2rtc port, `1984` by default) is about the cameras that use the optimized video stream. Only change it if another program already uses it on the same machine, such as Frigate or Home Assistant. The app takes the new port at its next connection.

## Customizing the plugin {#personnaliser-le-plugin}

<Figures>
  <Figure src="/img/plugin/config-custom.webp" alt="The customization and location options" width="700px" />
</Figures>

<Options>
<Option name="Path for your own pictures" plugin="Chemin pour les images perso" id="chemin-pour-les-images-perso">

The folder where to put your own pictures. Enter it **without** the beginning `/var/www/html/`, and with the final slash: for `/var/www/html/data/img/`, write `data/img/`.

If empty, the plugin uses `plugins/JeedomConnect/data/img/user_files/`.

</Option>
<Option name="Sorting of the widgets" plugin="Tri des widgets" id="tri-des-widgets">

The order of the widgets when the page of the plugin opens and in the assistant: by room, name or type.

</Option>
<Option name="QR code" plugin="Qr Code" id="qr-code">

- **Logo JC** (JC logo): adds the logo in the middle of the QR codes.
- **Afficher sur page principale** (Show on the main page): shows the QR code of a device when the mouse is over it.

</Option>
<Option name="Widget creation" plugin="Création de widget" id="création-de-widget">

- **Mode strict** (Strict mode): the automatic creation only offers a widget if all the expected generic types are there. Fewer suggestions, but fewer mistakes.
- **Mode Expert** (Expert mode): lets you write the commands of a widget yourself, instead of choosing them in a list.

</Option>
<Option name="Logs" id="logs">

- **Plugin Verbose**: writes many more details. To be checked only if a developer asks you to.
- **Démon** (Daemon): the level of detail of the daemon, when it must differ from that of the plugin.

</Option>
<Option name="Backup" plugin="Sauvegarde" id="sauvegardes">

**Nombre** (Number): how many [backups of the app's preferences](/docs/documentation/app/preferences/backup) to keep in Jeedom.

</Option>
</Options>

## The location {#localisation}

**Latitude** and **Longitude** are the reference point of your home. It is used to calculate the `Distance` command of each device and to center the maps.

If empty, the plugin takes the position saved in Jeedom; if there is none, the maps open on Paris.
