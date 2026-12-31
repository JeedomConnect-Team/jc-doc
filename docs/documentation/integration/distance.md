---
title: Hors de la maison
sidebar_label: Vue d'ensemble
pagination_label: Hors de la maison
description: "Utiliser JeeConnect loin de chez soi : adresse externe de Jeedom, caméras et pages web du réseau local."
keywords: ["accès externe", "extérieur", "4G", "5G", "à distance", "VPN", "reverse proxy"]
---

Loin de chez vous, l'application passe d'elle-même par l'**adresse externe** de votre Jeedom, puis revient à l'adresse locale en rentrant. Les commandes, les états et les historiques fonctionnent alors partout.

Il reste deux cas particuliers : les **caméras** et les **pages web** qui n'existent que sur votre réseau local.

| | Depuis l'extérieur | À faire |
|---|---|---|
| **Jeedom** : commandes, états, historiques | ✅ avec l'adresse externe | [La renseigner](#jeedom) dans le plugin |
| **Caméra** avec l'option *Flux vidéo optimisé (go2rtc)* | ✅ avec un léger retard, sans micro | Rien. Pour le temps réel et le micro, [activez un relais](./cameraTurn.md) |
| **Caméra** sans cette option | Selon la caméra, souvent une image rafraîchie | [Cocher l'option](../widgets/types/camera.md) dans le widget |
| **Page web du réseau local** | ✅ avec un tunnel | Rien, [le tunnel est automatique](./webviewTunnel.md) |

<LinkCards>
  <LinkCard to="/docs/documentation/integration/cameraTurn" icon="cctv" title="Caméras hors LAN">Le direct en temps réel, avec le micro</LinkCard>
  <LinkCard to="/docs/documentation/integration/webviewTunnel" icon="earth" title="Pages web hors LAN">Les pages de votre réseau local, partout</LinkCard>
</LinkCards>

## L'adresse externe de Jeedom {#jeedom}

L'application prend les adresses **interne** et **externe** du plugin, dans sa [configuration](../plugin/configuration.md). Sans elles, elle utilise celles de Jeedom (`Réglages` → `Système` → `Configuration` → `Réseaux`).

Pour la vérifier, coupez le Wi-Fi de votre téléphone et ouvrez cette adresse dans son navigateur : la page de Jeedom doit s'afficher.

:::tip Pas d'adresse externe ?
Jeedom peut en fournir une avec ses services de DNS (*Market*). Vous pouvez aussi utiliser votre propre nom de domaine, en **https**.
:::

L'adresse externe sert aussi à la [géolocalisation](./geoloc/index.md), au [service](./service/index.md) et à la [voiture](./car/index.md).
