---
title: Away from home
sidebar_label: Overview
pagination_label: Away from home
description: "Using JeeConnect far from home: external address of Jeedom, cameras and web pages of the local network."
keywords: ["external access", "outside", "4G", "5G", "remote access", "VPN", "reverse proxy"]
---

Away from home, the app uses the **external address** of your Jeedom by itself, then goes back to the local address when you come home. The commands, the states and the histories then work everywhere.

Two particular cases remain: the **cameras** and the **web pages** that only exist on your local network.

| | From outside | What to do |
|---|---|---|
| **Jeedom**: commands, states, histories | ✅ with the external address | [Fill it in](#jeedom) in the plugin |
| **Camera** with the *Optimized video stream (go2rtc)* option | ✅ with a slight delay, without the microphone | Nothing. For real time and the microphone, [turn on a relay](./cameraTurn.md) |
| **Camera** without this option | Depends on the camera, often a refreshed picture | [Check the option](../widgets/types/camera.md) in the widget |
| **Web page of the local network** | ✅ with a tunnel | Nothing, [the tunnel is automatic](./webviewTunnel.md) |

<LinkCards>
  <LinkCard to="/docs/documentation/integration/cameraTurn" icon="cctv" title="Cameras away from home">The live view in real time, with the microphone</LinkCard>
  <LinkCard to="/docs/documentation/integration/webviewTunnel" icon="earth" title="Web pages away from home">The pages of your local network, everywhere</LinkCard>
</LinkCards>

## The external address of Jeedom {#jeedom}

The app takes the **internal** and **external** addresses from the plugin, in its [configuration](../plugin/configuration.md). Without them, it uses those of Jeedom (`Réglages` → `Système` → `Configuration` → `Réseaux`, that is Settings → System → Configuration → Networks).

To check it, turn off the Wi-Fi of your phone and open this address in its browser: Jeedom's page must appear.

:::tip No external address?
Jeedom can provide one with its DNS services (*Market*). You can also use your own domain name, in **https**.
:::

The external address is also used by the [geolocation](./geoloc/index.md), the [service](./service/index.md) and the [car](./car/index.md).
