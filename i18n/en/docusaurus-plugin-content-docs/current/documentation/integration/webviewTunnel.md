---
id: webviewTunnel
title: Web pages away from home
description: "Opening the web pages of your local network far from home, without configuring anything."
keywords: ["tunnel", "web page from outside", "webview on 4G"]
---

The [Web View](../widgets/types/webview.md) widget shows a web page, for example Zigbee2MQTT, Frigate or the interface of a camera. When this page only exists on your local network, the plugin creates a **tunnel** so that it also opens far from home: no port to open on the router, no domain name, no account to create.

## Turning the tunnel on {#activer}

There is nothing to turn on. In the Web View widget:

<Steps>

1. Fill in **URL locale** (Local URL) with the address of the page on your network.
2. Leave **URL** and **Commande URL** (URL command) empty.
3. Save.

</Steps>

The plugin installs and starts what is needed. The widget then uses the local address at home, and the tunnel elsewhere.

:::tip The page is empty away from home?
Check that the address is in **Local URL**, and not in **URL**. The latter is for a design, the word `dashboard` or an address already available from the Internet.
:::

:::warning Keep the address to yourself
The tunnel gives the page a public address, long and impossible to guess. But someone who knows it can open the page: don't spread it, and keep the password of the page if it has one.
:::

## How many pages? {#quota}

| | Widgets with a tunnel |
|---|---|
| **Without a subscription** | 1 |
| **With the [subscription](./cameraTurn.md#abonnement) for the cameras**, trial included | 10 |

This number applies to your whole Jeedom. The volume shown on these pages isn't counted in the GB of the subscription.

| Situation | What happens | What to do |
|---|---|---|
| **Quota reached** | Saving a new widget shows an error | Empty the **Local URL** of another widget, or subscribe |
| **You have just subscribed** | The refused widget doesn't have its tunnel yet | Save it again |
| **Trial or subscription over** | The extra tunnels are cut, starting with the most recent ones | Subscribe, then change the **Local URL** of the widgets that were cut and save |

:::note Restarting a tunnel that was cut
The plugin doesn't know it was cut: saving without changing anything isn't enough. Add a character to the **Local URL**, save, remove it, then save again.
:::

## Seeing your tunnels {#gestion}

Management page of the plugin → **Services de streaming** (Streaming services), **Webview - Accès hors LAN** (Webview - Access outside the LAN) part:

<Figures>
  <Figure src="/img/plugin/streamingWebview.png" alt="Streaming services, Webview part" width="760px">The tunnels in service</Figure>
</Figures>

- the state of the program that handles the tunnels (`cloudflared`), and a button to restart it;
- the number of widgets used out of the total allowed;
- the list of the widgets with their public address.

## How does it work? {#fonctionnement}

The plugin uses a [Cloudflare tunnel](https://www.cloudflare.com/products/tunnel/). Your Jeedom opens the link to the outside itself, which is why the router has nothing to allow. The page works as it does at home, live updates included.
