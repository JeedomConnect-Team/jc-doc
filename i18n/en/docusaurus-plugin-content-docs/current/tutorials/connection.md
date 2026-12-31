---
id: connection
title: HTTP/Websocket connection
description: "Choosing between http, polling and websocket, and setting up the websocket step by step."
---

The app can receive Jeedom's changes in three ways. **The original one, http, is fine in most cases**: if everything works in your home, you have nothing to change.

## Which connection should I choose? {#choix}

| | Http | Polling | Websocket |
|---|---|---|---|
| **Principle** | Jeedom sends the changes to the app | The app asks Jeedom for the changes, every second | A single link, in both directions |
| **To set up** | Nothing | A box to check | Your network, for the outside |
| **Jeedom DNS** | Depends | ✅ | ❌ |
| **Plugin's daemon** | Not needed | Not needed | Required |
| **To be chosen** | By default | If the states don't update by themselves, or with the Jeedom DNS | For the fastest and most stable link |

Polling and websocket don't go together: turning one on prevents turning on the other.

### Turning on polling {#polling}

In the app, `Preferences` → **Connections and sessions** → your Jeedom → **Polling connection**. The same option exists in the plugin, on the [page of the equipment](/docs/documentation/plugin/equipment/reglages#connexion).

The rest of this page is only about the **websocket**.

## Before you start {#prerequis}

To use the websocket **only at home**, go straight to [step 3](#plugin). To use it **outside** too, you need:

- a **domain name** that leads to your router;
- access to the interface of your router, to **open a port** on it.

:::warning Opening a port isn't trivial
An open port is visible from the whole Internet. Find out about the risks before going on, and keep Jeedom up to date.
:::

## 1. Getting a domain name {#domaine}

If your Jeedom already has its own address (`myhome.example.com`), use it and go to step 2.

Otherwise, you can buy one, for a few euros a year, or use a free service. Here is an example with [No-IP](https://my.noip.com/):

<Steps>

1. Create an account, then open **No-IP Hostnames** → **Create Hostname**.
2. **Hostname**: the name of your choice, for example `myhome`.
3. **Domain**: one of the free domains, for example `ddns.net`.
4. **Record Type**: leave `DNS Host (A)`.
5. **IPv4 Address**: the Internet address of your router. It is already filled in if you are at home.
6. Confirm: `myhome.ddns.net` now leads to your router.

</Steps>

:::info To be renewed every 30 days
No-IP's free name is deleted if you don't confirm it once a month, on their site.
:::

## 2. Forwarding a port of the router {#port}

The router must know who to pass on what it receives to: here, to Jeedom, on the port of the websocket (`8090` originally). In the interface of your router, add a **port forwarding** rule.

<Figures>
  <Figure src="/img/tutorials/websocket_1.png" alt="A port forwarding rule on a Freebox" width="420px">Example on a Freebox, a French router</Figure>
</Figures>

| Field | Value | In the example |
|---|---|---|
| **Destination IP** | The address of Jeedom on your local network | `192.168.0.14` |
| **Protocol** | TCP | `TCP` |
| **Start port** and **end port** | The port open on the Internet, of your choice | `12365` |
| **Destination port** | The websocket port of the plugin | `8090` |

What arrives on port `12365` of the router is now passed on to port `8090` of Jeedom.

:::tip You already have a proxy?
With a proxy server, or Jeedom's Apache server, you can make the websocket go through it without opening another port. This solution is for advanced users.
:::

## 3. Giving the addresses to the plugin {#plugin}

In Jeedom: `Plugins` → `Communication` → `JeeConnect` → **Configuration**.

<Figures>
  <Figure src="/img/plugin/config-access.webp" alt="The addresses and ports in the plugin's configuration" width="700px" />
</Figures>

| Field | What to enter | In the example |
|---|---|---|
| **Port Websocket JC** (JC websocket port) | The destination port of step 2 | `8090` |
| **Adresse websocket externe** (External websocket address) | `ws://`, your domain name and the port open on the router | `ws://myhome.ddns.net:12365` |
| **Adresse websocket interne** (Internal websocket address) | `ws://`, the local address of Jeedom and the port of the plugin | `ws://192.168.0.14:8090` |

Click **Sauvegarder** (Save), then close and reopen the app so that it receives these addresses.

## 4. Turning on the websocket {#activer}

The websocket is turned on **device by device**.

<Steps>

1. In the app, open `Preferences` → **Connections and sessions**, then tap your Jeedom.
2. Turn on **Connect with websocket**. The plugin's daemon starts by itself.

</Steps>

<Figures>
  <Figure src="/img/app/connection2.png" alt="The connection settings in the app" width="360px" />
</Figures>

You can also check **Activer la connexion par Websocket** (Enable the websocket connection) in the plugin, on the [page of the equipment](/docs/documentation/plugin/equipment/reglages#connexion). Then regenerate its QR code before using it for a new device.

## 5. Checking {#verifier}

Still in **Connections and sessions**, the page of your Jeedom shows the `WebSocket` **connection type** and the **address** used: the internal address on Wi-Fi at home, the external one elsewhere. Turn off the Wi-Fi of your phone to try the second one.

| Problem | What to check |
|---|---|
| No connection, even at home | The plugin's daemon is running, at the top of its configuration page. It can only be started if at least one equipment uses the websocket |
| The daemon says “Address already in use” | [The answer in the FAQ](/docs/documentation/faq#qAddressUsed) |
| Connection at home, not outside | The external address, the forwarded port, and that the domain name still exists |

To go back, turn off **Connect with websocket**: the app goes back to http.
