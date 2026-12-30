---
id: connection
title: Connexion HTTP/Websocket
description: "Choisir entre http, polling et websocket, et mettre en place le websocket pas à pas."
---

L'application peut recevoir les changements de Jeedom de trois façons. **Celle d'origine, le http, convient dans la plupart des cas** : si tout fonctionne chez vous, vous n'avez rien à changer.

## Quelle connexion choisir ? {#choix}

| | Http | Polling | Websocket |
|---|---|---|---|
| **Principe** | Jeedom envoie les changements à l'application | L'application demande les changements à Jeedom, chaque seconde | Une seule liaison, dans les deux sens |
| **À régler** | Rien | Une case à cocher | Votre réseau, pour l'extérieur |
| **DNS Jeedom** | Selon les cas | ✅ | ❌ |
| **Démon du plugin** | Inutile | Inutile | Nécessaire |
| **À choisir** | Par défaut | Si les états ne se mettent pas à jour tout seuls, ou avec les DNS Jeedom | Pour la liaison la plus rapide et la plus stable |

Le polling et le websocket ne vont pas ensemble : activer l'un empêche d'activer l'autre.

### Activer le polling {#polling}

Dans l'application, `Préférences` → **Connexions et sessions** → votre Jeedom → **Connexion par polling**. La même option existe dans le plugin, sur la [page de l'équipement](/docs/documentation/plugin/equipment/reglages#connexion).

La suite de cette page ne concerne que le **websocket**.

## Avant de commencer {#prerequis}

Pour utiliser le websocket **à la maison seulement**, passez directement à l'[étape 3](#plugin). Pour l'utiliser aussi **à l'extérieur**, il vous faut :

- un **nom de domaine** qui mène à votre box ;
- l'accès à l'interface de votre box, pour y **ouvrir un port**.

:::warning Ouvrir un port n'est pas anodin
Un port ouvert est visible de tout Internet. Renseignez-vous sur les risques avant de continuer, et gardez Jeedom à jour.
:::

## 1. Obtenir un nom de domaine {#domaine}

Si votre Jeedom a déjà une adresse à lui (`mamaison.exemple.fr`), utilisez-la et passez à l'étape 2.

Sinon, vous pouvez en acheter une, pour quelques euros par an, ou passer par un service gratuit. Voici un exemple avec [No-IP](https://my.noip.com/) :

<Steps>

1. Créez un compte, puis ouvrez **No-IP Hostnames** → **Create Hostname**.
2. **Hostname** : le nom de votre choix, par exemple `mamaison`.
3. **Domain** : l'un des domaines gratuits, par exemple `ddns.net`.
4. **Record Type** : laissez `DNS Host (A)`.
5. **IPv4 Address** : l'adresse Internet de votre box. Elle est déjà remplie si vous êtes chez vous.
6. Validez : `mamaison.ddns.net` mène maintenant à votre box.

</Steps>

:::info À renouveler tous les 30 jours
Le nom gratuit de No-IP est supprimé si vous ne le confirmez pas une fois par mois, sur leur site.
:::

## 2. Rediriger un port de la box {#port}

La box doit savoir à qui transmettre ce qu'elle reçoit : ici, à Jeedom, sur le port du websocket (`8090` à l'origine). Dans l'interface de votre box, ajoutez une **redirection de port**.

<Figures>
  <Figure src="/img/tutorials/websocket_1.png" alt="Une redirection de port sur une Freebox" width="420px">Exemple sur une Freebox</Figure>
</Figures>

| Champ | Valeur | Dans l'exemple |
|---|---|---|
| **IP de destination** | L'adresse de Jeedom sur votre réseau local | `192.168.0.14` |
| **Protocole** | TCP | `TCP` |
| **Port de début** et **port de fin** | Le port ouvert sur Internet, au choix | `12365` |
| **Port de destination** | Le port websocket du plugin | `8090` |

Ce qui arrive sur le port `12365` de la box est maintenant transmis au port `8090` de Jeedom.

:::tip Vous avez déjà un proxy ?
Avec un serveur proxy, ou le serveur Apache de Jeedom, vous pouvez y faire passer le websocket sans ouvrir de port supplémentaire. Cette solution est réservée aux utilisateurs avancés.
:::

## 3. Indiquer les adresses au plugin {#plugin}

Dans Jeedom : `Plugins` → `Communication` → `Jeedom Connect` → **Configuration**.

<Figures>
  <Figure src="/img/plugin/config-access.webp" alt="Les adresses et les ports dans la configuration du plugin" width="700px" />
</Figures>

| Champ | À indiquer | Dans l'exemple |
|---|---|---|
| **Port Websocket JC** | Le port de destination de l'étape 2 | `8090` |
| **Adresse websocket externe** | `ws://`, votre nom de domaine et le port ouvert sur la box | `ws://mamaison.ddns.net:12365` |
| **Adresse websocket interne** | `ws://`, l'adresse locale de Jeedom et le port du plugin | `ws://192.168.0.14:8090` |

Cliquez sur **Sauvegarder**, puis fermez et rouvrez l'application pour qu'elle reçoive ces adresses.

## 4. Activer le websocket {#activer}

Le websocket s'active **appareil par appareil**.

<Steps>

1. Dans l'application, ouvrez `Préférences` → **Connexions et sessions**, puis touchez votre Jeedom.
2. Activez **Connexion par websocket**. Le démon du plugin démarre de lui-même.

</Steps>

<Figures>
  <Figure src="/img/app/connection2.png" alt="Les réglages de la connexion dans l'application" width="360px" />
</Figures>

Vous pouvez aussi cocher **Activer la connexion par Websocket** dans le plugin, sur la [page de l'équipement](/docs/documentation/plugin/equipment/reglages#connexion). Regénérez alors son QR code avant de l'utiliser pour un nouvel appareil.

## 5. Vérifier {#verifier}

Toujours dans **Connexions et sessions**, la page de votre Jeedom affiche le **type de connexion** `WebSocket` et l'**adresse** utilisée : l'adresse interne en Wi-Fi à la maison, l'externe ailleurs. Coupez le Wi-Fi de votre téléphone pour essayer la seconde.

| Problème | À vérifier |
|---|---|
| Aucune connexion, même à la maison | Le démon du plugin est démarré, en haut de sa page de configuration. Il ne peut l'être que si un équipement au moins utilise le websocket |
| Le démon indique « Address already in use » | [La réponse dans la FAQ](/docs/documentation/faq#qAddressUsed) |
| Connexion à la maison, pas à l'extérieur | L'adresse externe, le port de la redirection, et que le nom de domaine existe toujours |

Pour revenir en arrière, désactivez **Connexion par websocket** : l'application repasse en http.
