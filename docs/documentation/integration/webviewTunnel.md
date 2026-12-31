---
id: webviewTunnel
title: Pages web hors LAN
description: "Ouvrir loin de chez soi les pages web de son réseau local, sans rien configurer."
keywords: ["tunnel", "page web à l'extérieur", "webview en 4G"]
---

Le widget [Web View](../widgets/types/webview.md) affiche une page web, par exemple Zigbee2MQTT, Frigate ou l'interface d'une caméra. Quand cette page n'existe que sur votre réseau local, le plugin crée un **tunnel** pour qu'elle s'ouvre aussi loin de chez vous : pas de port à ouvrir sur la box, pas de nom de domaine, pas de compte à créer.

## Activer le tunnel {#activer}

Il n'y a rien à activer. Dans le widget Web View :

<Steps>

1. Remplissez **URL locale** avec l'adresse de la page sur votre réseau.
2. Laissez **URL** et **Commande URL** vides.
3. Enregistrez.

</Steps>

Le plugin installe et démarre ce qu'il faut. Le widget passe ensuite par l'adresse locale à la maison, et par le tunnel ailleurs.

:::tip La page est vide hors de chez vous ?
Vérifiez que l'adresse est dans **URL locale**, et non dans **URL**. Ce dernier champ sert à un design, au mot `dashboard` ou à une adresse déjà accessible depuis internet.
:::

:::warning Gardez l'adresse pour vous
Le tunnel donne à la page une adresse publique, longue et impossible à deviner. Mais une personne qui la connaît peut ouvrir la page : ne la diffusez pas, et gardez le mot de passe de la page si elle en a un.
:::

## Combien de pages ? {#quota}

| | Widgets avec un tunnel |
|---|---|
| **Sans abonnement** | 1 |
| **Avec l'[abonnement](./cameraTurn.md#abonnement) des caméras**, essai compris | 10 |

Ce nombre vaut pour tout votre Jeedom. Le volume affiché dans ces pages n'est pas compté dans les Go de l'abonnement.

| Situation | Ce qui se passe | Que faire |
|---|---|---|
| **Quota atteint** | L'enregistrement d'un nouveau widget affiche une erreur | Videz l'**URL locale** d'un autre widget, ou abonnez-vous |
| **Vous venez de vous abonner** | Le widget refusé n'a pas encore son tunnel | Enregistrez-le à nouveau |
| **Essai ou abonnement terminé** | Les tunnels en trop sont coupés, en commençant par les plus récents | Abonnez-vous, puis modifiez l'**URL locale** des widgets coupés et enregistrez |

:::note Relancer un tunnel coupé
Le plugin ne sait pas qu'il a été coupé : enregistrer sans rien changer ne suffit pas. Ajoutez un caractère à l'**URL locale**, enregistrez, retirez-le, puis enregistrez à nouveau.
:::

## Voir ses tunnels {#gestion}

Page de gestion du plugin → **Services de streaming**, partie **Webview - Accès hors LAN** :

<Figures>
  <Figure src="/img/plugin/streamingWebview.png" alt="Services de streaming, partie Webview" width="760px">Les tunnels en service</Figure>
</Figures>

- l'état du programme qui gère les tunnels (`cloudflared`), et un bouton pour le redémarrer ;
- le nombre de widgets utilisés sur le total permis ;
- la liste des widgets avec leur adresse publique.

## Comment ça marche ? {#fonctionnement}

Le plugin utilise un [tunnel Cloudflare](https://www.cloudflare.com/products/tunnel/). Votre Jeedom ouvre lui-même la liaison vers l'extérieur, c'est pourquoi la box n'a rien à autoriser. La page fonctionne comme à la maison, mises à jour en direct comprises.
