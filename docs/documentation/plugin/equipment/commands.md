---
title: Commandes infos
description: "Ce que chaque appareil envoie à Jeedom : batterie, position, écran, réseau, alarme, volume..."
keywords: ["commande info", "dernière connexion"]
---

import MovedAnchors from '@site/src/components/Widgets/MovedAnchors';

<MovedAnchors dir="plugin/equipment" to={{
  'commandes-infos': 'commands',
  'commandes-actions': 'actions',
  shellexample: 'actions#shellexample',
  scheme: 'actions#scheme',
}} />

L'équipement d'un appareil contient des commandes, créées par le plugin selon le type d'appareil. Cette page décrit celles qui **donnent une information** ; les autres sont dans [Commandes actions](./actions.md).

Elles s'utilisent comme n'importe quelle commande de Jeedom : dans un scénario, un widget, un historique.

:::info Pour les recevoir tout le temps
- **Android** : activez le [service](/docs/documentation/integration/service/android). La plupart de ces informations en dépendent.
- **Ordinateur** : gardez l'application [près de l'horloge](/docs/documentation/integration/service/ordinateur).
- **iPhone, iPad** : la batterie arrive quand l'application est ouverte, la position selon la [géolocalisation](/docs/documentation/integration/geoloc).
:::

## Position et déplacement {#position}

| Commande | Valeur | Android | iPhone | Ordinateur |
|---|---|:-:|:-:|:-:|
| **Position** | `latitude,longitude`, et avec l'option [Ajouter données à la position](./reglages.md#position), à la suite : altitude, activité et batterie | ✅ | ✅ | ✅ |
| **Distance** | En mètres, jusqu'au [point de référence](../configuration.md#localisation) du plugin | ✅ | ✅ | ✅ |
| **Activité** | `still` (immobile), `on_foot` (à pied), `running`, `on_bicycle`, `in_vehicle` | ✅ | ✅ | |
| **Zone Actuelle** | Le nom du [lieu](/docs/documentation/integration/geoloc/lieux) où se trouve l'appareil, ou `Hors zone` | ✅ | ✅ | ✅ |
| *Une commande par lieu* | `1` si l'appareil est dans ce lieu, `0` sinon | ✅ | ✅ | ✅ |

## Batterie et écran {#etat}

| Commande | Valeur | Android | iPhone | Ordinateur |
|---|---|:-:|:-:|:-:|
| **Batterie** | Le niveau, en % | ✅ | ✅ | Portable |
| **En charge**, **Sur secteur** (ordinateur) | `1` si le chargeur est branché | ✅ | | ✅ |
| **Etat écran** | `1` si l'écran est allumé | ✅ | | ✅ |
| **Session verrouillée** | `1` si la session de l'ordinateur est verrouillée | | | ✅ |
| **Visage présent** | `1` si quelqu'un est [devant l'écran](/docs/documentation/integration/service/camera-tablette) | APK | | |
| **Session affichée** | Le nom de la [session](/docs/documentation/app/multiJeedom#les-sessions) que montre l'application | ✅ | ✅ | ✅ |

## Réseau {#reseau}

| Commande | Valeur | Android | iPhone | Ordinateur |
|---|---|:-:|:-:|:-:|
| **Etat Wifi** | `1` si l'appareil est connecté à un réseau Wi-Fi | ✅ | | ✅ |
| **Réseau wifi (SSID)** | Le nom de ce réseau | ✅ | | ✅ |
| **Adresse IP** | L'adresse sur le réseau local | ✅ | | ✅ |
| **Type de réseau** | `wifi`, `ethernet`, `cellular` ou `none` | | | ✅ |
| **Etat Bluetooth** | `1` si un périphérique Bluetooth est connecté | ✅ | | |

Sur Android, le Wi-Fi et son nom demandent que la **localisation** soit autorisée et activée : c'est une règle du système.

## Alarme, volume, SMS {#divers}

| Commande | Valeur | Android | iPhone | Ordinateur |
|---|---|:-:|:-:|:-:|
| **Prochaine Alarme** | L'heure de la prochaine alarme, en timestamp | ✅ | | |
| **Package Prochaine Alarme** | L'application qui la fera sonner | ✅ | | |
| **Volume actuel** | Voir [ci-dessous](#volume) | ✅ | | ✅ |
| **Nombre de pas** | Les pas depuis minuit, lus dans [Health Connect](/docs/documentation/integration/service/android#steps) | APK | | |
| **Dernier message SMS**, **Dernier numéro SMS** | Le texte et l'expéditeur du [dernier SMS reçu](/docs/documentation/integration/service/actions#sms) | APK | | |
| **Dernier évènement** | Le [déclencheur](/docs/documentation/integration/service/ordinateur#infos) qui a provoqué le dernier envoi, par exemple `sessionLocked`, `screenOff` ou `sleep` | | | ✅ |
| **Disque libre**, **Taille du disque** | En Go | | | ✅ |

*APK : seulement avec la [version APK](/docs/documentation/faq#qOU) d'Android.*

### Lire le volume {#volume}

Sur un **ordinateur**, `Volume actuel` est un simple pourcentage.

Un appareil **Android** a six volumes. La commande les donne tous à la suite, dans cet ordre : `Alarme;Appel;Musique;Notification;Sonnerie;Système;`. Pour n'en garder qu'un, choisissez-le dans **Commande info Volume**, dans les [réglages de l'équipement](./reglages.md#divers).
