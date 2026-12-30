---
id: plugin-config
title: Configurer le plugin
description: "Les adresses de Jeedom, le websocket, les caméras, les images personnelles et la localisation."
---

import MovedAnchors from '@site/src/components/Widgets/MovedAnchors';

<MovedAnchors dir="plugin" to={{
  'logs-et-surveillance': 'outils#logs',
  'la-zone-des-dangers': 'outils#sauvegarder',
}} />

Dans Jeedom : `Plugins` → `Communication` → `Jeedom Connect` → **Configuration**.

Tout est déjà rempli à l'installation. **Si l'application se connecte, vous n'avez rien à changer ici.** Une valeur grisée est celle que le plugin utilise tant que le champ est vide.

## Les adresses de Jeedom {#adresses}

<Figures>
  <Figure src="/img/plugin/config-access.webp" alt="Les adresses et les ports dans la configuration du plugin" width="700px" />
</Figures>

| Champ | À indiquer |
|---|---|
| **Adresse http externe** | L'adresse de Jeedom depuis l'extérieur de votre domicile |
| **Adresse http interne** | L'adresse de Jeedom sur votre réseau local |

L'application se sert de l'adresse interne à la maison, et de l'externe ailleurs. Vides, elles prennent les valeurs de la configuration réseau de Jeedom.

:::info Après un changement
En sauvegardant, le plugin met à jour les **QR codes** de tous vos équipements et redémarre son démon si nécessaire. Redémarrez ensuite l'application sur vos appareils. Une adresse saisie à la main dans l'application est à corriger dans l'application.
:::

## Le websocket {#websocket}

L'application se connecte en **http**, sans rien à régler. Le **websocket** est une autre façon de se connecter, plus rapide et plus stable, mais qui demande de configurer votre réseau pour servir à l'extérieur. Le tutoriel [Connexion HTTP/Websocket](/docs/tutorials/connection) l'explique pas à pas.

| Champ | Rôle | À l'origine |
|---|---|---|
| **Connexion IPV6** | À cocher si votre réseau utilise IPv6 | Décoché |
| **Port Websocket JC** | Le port auquel l'application se connecte | `8090` |
| **Port Socket Démon** | Le port entre le démon et Jeedom | `58090` |
| **Adresse websocket externe** | L'adresse depuis l'extérieur, par exemple `ws://mondomaine.fr:8090` | |
| **Adresse websocket interne** | L'adresse sur votre réseau local, par exemple `ws://192.168.1.10:8090` | |

Ne changez un port que s'il est déjà pris par un autre programme.

Le websocket s'active ensuite **appareil par appareil**, dans les [réglages de l'équipement](./equipment/reglages.md#connexion). Il ne fonctionne pas avec les DNS Jeedom.

### Le démon {#démon}

Le démon est le programme qui tient la connexion websocket. **Si aucun de vos appareils n'utilise le websocket, il ne sert à rien** : vous pouvez le désactiver, en haut de la page de configuration.

## Les caméras {#cameras}

**Port go2rtc** (`1984` à l'origine) concerne les caméras qui utilisent le flux vidéo optimisé. Ne le changez que si un autre programme s'en sert déjà sur la même machine, comme Frigate ou Home Assistant. L'application prend le nouveau port à sa prochaine connexion.

## Personnaliser le plugin {#personnaliser-le-plugin}

<Figures>
  <Figure src="/img/plugin/config-custom.webp" alt="Les options de personnalisation et de localisation" width="700px" />
</Figures>

<Options>
<Option name="Chemin pour les images perso" id="chemin-pour-les-images-perso">

Le dossier où ranger vos propres images. Indiquez-le **sans** le début `/var/www/html/`, et avec la barre oblique de fin : pour `/var/www/html/data/img/`, écrivez `data/img/`.

Vide, le plugin utilise `plugins/JeedomConnect/data/img/user_files/`.

</Option>
<Option name="Tri des widgets" id="tri-des-widgets">

L'ordre des widgets à l'ouverture de la page du plugin et dans l'assistant : par pièce, par nom ou par type.

</Option>
<Option name="Qr Code" id="qr-code">

- **Logo JC** : ajoute le logo au milieu des QR codes.
- **Afficher sur page principale** : montre le QR code d'un appareil quand la souris passe dessus.

</Option>
<Option name="Création de widget" id="création-de-widget">

- **Mode strict** : la création automatique ne propose un widget que si tous les types génériques attendus sont là. Moins de propositions, mais moins d'erreurs.
- **Mode Expert** : permet d'écrire vous-même les commandes d'un widget, au lieu de les choisir dans une liste.

</Option>
<Option name="Logs" id="logs">

- **Plugin Verbose** : écrit beaucoup plus de détails. À cocher seulement si un développeur vous le demande.
- **Démon** : le niveau de détail du démon, quand il doit être différent de celui du plugin.

</Option>
<Option name="Sauvegarde" id="sauvegardes">

**Nombre** : combien de [sauvegardes des préférences de l'application](/docs/documentation/app/preferences/backup) garder dans Jeedom.

</Option>
</Options>

## La localisation {#localisation}

**Latitude** et **Longitude** sont le point de référence de votre maison. Il sert à calculer la commande `Distance` de chaque appareil et à centrer les cartes.

Vide, le plugin prend la position enregistrée dans Jeedom ; s'il n'y en a pas, les cartes s'ouvrent sur Paris.
