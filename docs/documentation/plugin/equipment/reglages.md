---
title: Réglages de l'équipement
description: "Tous les réglages de l'onglet Équipement : connexion, utilisateur, accès aux pages, position, QR code."
keywords: ["QR code", "clé API", "droits", "utilisateur"]
---

Ouvrez un appareil depuis la page du plugin : ses réglages sont dans l'onglet **Équipement**. N'oubliez pas de **Sauvegarder** après un changement.

<Figures>
  <Figure src="/img/plugin/equipment.webp" alt="La page d'un équipement, avec ses réglages et son QR code" width="760px" />
</Figures>

## Général {#general}

Les réglages communs à tous les équipements de Jeedom : nom, objet parent, catégorie.

- **Activer** : décoché, l'application ne peut plus se connecter.
- **Visible** : affiche l'équipement sur le dashboard de Jeedom. Sans effet dans l'application.

## Connexion {#connexion}

| Réglage | Effet |
|---|---|
| **Activer la connexion par Websocket** | Utilise le [websocket](../configuration.md#websocket) au lieu du http. Demande de configurer votre réseau pour l'extérieur ; impossible avec les DNS Jeedom |
| **Activer le polling** | L'application demande elle-même les nouvelles valeurs, régulièrement. **À cocher avec les DNS Jeedom**, ou si les valeurs ne se mettent pas à jour |

Les deux cases s'excluent. **Dans le doute, laissez-les décochées** : c'est la connexion http ordinaire. Les différences sont expliquées dans [Connexion HTTP/Websocket](/docs/tutorials/connection).

## Utilisateur et sécurité {#utilisateur}

| Réglage | Effet |
|---|---|
| **Utilisateur** | L'utilisateur Jeedom de cet appareil. Il décide de ce que l'application a le droit de faire : un utilisateur limité ne peut lancer que les commandes qui lui sont permises. Son nom et son mot de passe servent aussi à se connecter sans QR code |
| **Mot de passe** | Le mot de passe demandé dans l'application avant les actions protégées par mot de passe |

Pour demander une confirmation, un code ou une empreinte dans l'application, voir [Sécurité](/docs/documentation/app/preferences/security).

## Mise en page {#mise-en-page}

| Réglage | Effet |
|---|---|
| **Sessions** | Les différentes [mises en page](/docs/documentation/app/multiJeedom#les-sessions) de l'appareil. Les boutons en ajoutent une, la renomment ou la suppriment ; **Afficher** la montre dans l'application |
| **Assistant** → **Configurer l'appareil** | Ouvre l'[assistant](./deviceConfig.md) pour la session choisie |
| **Configuration de l'équipement** | [Exporter, importer ou copier](./addEquipment.md#copier) la session choisie |
| **Appareil enregistré** | L'appareil attaché à cet équipement. **Détacher** le libère pour en [connecter un autre](./addEquipment.md#changer) |
| **Notifications** → **Configurer** | Les [canaux et les notifications](/docs/documentation/integration/notifications/configurer) |
| **Voiture** → **Configurer** | Les [favoris affichés dans la voiture](/docs/documentation/integration/car/configurer) |

## Accès aux pages {#acces}

Certaines pages de l'application n'apparaissent que si vous les autorisez ici :

| Case | Page |
|---|---|
| **Accès scénarios** | [Scénarios](/docs/documentation/app/pages/scenarios) |
| **Accès à la timeline** | [Timeline](/docs/documentation/app/pages/timeline) |
| **Accès Interface web** | [Interface web](/docs/documentation/app/pages/webInterface) |
| **Accès Programmations** | [Programmations](../../app/pages/programmation.md). **Voir** liste celles qui existent déjà |

## Batterie et volume {#divers}

| Réglage | Effet |
|---|---|
| **Masquer la batterie sur page Equipement Jeedom** | N'affiche plus cet appareil dans la page des batteries de Jeedom |
| **Commande info Volume** | *Android.* Le volume que donne la commande [`Volume actuel`](./commands.md#volume) : un seul au choix, ou tous à la suite |

## Position {#position}

Ces réglages servent avec la [géolocalisation](/docs/documentation/integration/geoloc).

| Réglage | Effet |
|---|---|
| **Ajouter données à la position** | La commande `Position` donne aussi l'altitude, l'activité et la batterie |
| **Afficher la position sur la carte globale** | Montre l'appareil sur la [carte Localisation](/docs/documentation/integration/geoloc/positions#localisation) |
| **Personnaliser le repère** | L'image de l'appareil sur cette carte |
| **Personnaliser les Geofencing** | Les [lieux](/docs/documentation/integration/geoloc/lieux#plugin) surveillés par l'appareil |

## QR code et clé API {#informations}

Le **QR code** sert à [connecter l'application](./addEquipment.md#connecter). Cliquez sur **Regénérer QR Code** après avoir changé l'**utilisateur** ou le **type de connexion** de l'équipement. Après un changement d'adresse dans la configuration du plugin, c'est fait pour vous.

La **clé API** identifie l'équipement auprès de Jeedom. Regénérez-la si vous pensez que quelqu'un d'autre a vu votre QR code : fermez d'abord l'application sur l'appareil, puis scannez le nouveau QR code.

## Partager pour le dépannage {#partager}

**Debug Configuration** → **Partager** enregistre un fichier `..._DEBUG.json`, à envoyer à un développeur **s'il vous le demande**. Ce n'est pas une sauvegarde : ne l'importez jamais dans un équipement.
