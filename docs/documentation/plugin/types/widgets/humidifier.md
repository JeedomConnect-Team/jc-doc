---
title: "Humidificateur"
sidebar_label: "Humidificateur"
sidebar_position: 31
description: "Gère un humidificateur ou un déshumidificateur : humidité, consigne, réservoir et modes"
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetIcon type="humidifier" name="Humidificateur" size={80} />

> Gère un humidificateur ou un déshumidificateur : humidité, consigne, réservoir et modes

<WidgetShots type="humidifier" name="Humidificateur" />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration

Options communes à tous les widgets (voir [Gestion des widgets](./index.md#gestionWidget)) : **Nom**, **Nom d'affichage**, **Sous-titre**, **Image**, **Images sous conditions**, **Affichage forcé**.

| Option | Type | Obligatoire | Description |
|---|---|:---:|---|
| **Type d'appareil** | Liste de choix |  | Humidificateur si vide<br/>Choix : Humidificateur, Déshumidificateur |
| **Etat** | Commande info |  | Etat de l'appareil (En marche=1, Arrêt=0) |
| **Humidité mesurée** | Commande info numérique |  | Humidité de la pièce en % |
| **Info Consigne** | Commande info numérique |  | Humidité demandée en %<br/>Type générique : `HUMIDITY_SETPOINT` |
| **Consigne** | Commande action curseur |  | Type générique : `HUMIDITY_SET_SETPOINT` |
| **Allumer** | Commande action |  |  |
| **Eteindre** | Commande action |  |  |
| **Réservoir** | Commande info |  | Niveau d'eau en %, ou alerte (1 = réservoir vide pour un humidificateur, plein pour un déshumidificateur) |
| **Mode** | Commande info |  | Mode en cours : le nom de l'un des modes ci-dessous, tel que votre équipement le donne |
| **Modes** | Liste de commandes |  | Liste d'actions, une par mode (Auto, Nuit, Turbo...) |
| **Puissance** | Commande info numérique |  | Puissance consommée |
| **Widgets supplémentaires** | Liste de widgets |  | Widgets supplémentaires affichés dans la vue détails |
| **Masquer l'appareil** | Case à cocher |  | [Android 11+] Ne pas remonter ce widget dans les appareils contrôlés par Android |
| **Contrôle depuis l'écran de verrouillage** | Case à cocher |  | [Android 13+] Autorise le contrôle de l'appareil depuis l'écran de verrouillage |

## Variables pour textes dynamiques

Utilisables dans le nom, le sous-titre et les conditions (voir [Textes dynamiques](./index.md#textes-dynamiques)).

| Variable | Description |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Etat affiché par le widget |
| `#value#` | Humidité mesurée |
| `#setpoint#` | Consigne |
| `#level#` | Niveau du réservoir |
| `#mode#` | Mode en cours |
| `#power#` | Puissance |

<!-- AUTO:CONFIG:END -->

## Choisir les commandes

Ce widget est disponible à partir de la version 2.0.0. Le même widget sert pour un **humidificateur** et un **déshumidificateur** : choisissez le vôtre dans **Type d'appareil**.

Aucune commande n'est obligatoire, mais le widget est surtout utile avec **Etat** et **Humidité mesurée**. Si votre appareil ne mesure pas l'humidité, vous pouvez choisir la commande d'un autre capteur de la pièce.

Sans **Consigne**, le widget montre l'humidité mesurée sur un cadran. Avec une consigne, le cadran sert à la régler.

La **Création automatique** ne remplit que la consigne : Jeedom n'a pas de type générique pour le reste de l'appareil.

## Réservoir

La commande **Réservoir** peut être :

- un niveau d'eau en % : le widget prévient sous 5 % pour un humidificateur, au-dessus de 95 % pour un déshumidificateur
- une alerte : 1 quand le réservoir est vide (humidificateur) ou plein (déshumidificateur). Si votre appareil fait l'inverse, cochez **Inverser** dans les réglages de la commande

## Modes

Ajoutez une action par mode dans **Modes**, avec un nom et si vous voulez une image. Pour que le mode en cours soit mis en avant, choisissez aussi l'info **Mode** : sa valeur doit être **le nom de l'un des modes** du widget (majuscules et accents ne comptent pas). Si votre équipement donne une autre valeur (`1`, `eco_plus`...), renommez les modes comme elle.

## Utilisation

- Toucher l'icône allume ou éteint l'appareil
- **Carte** : l'humidité, l'état, la consigne avec les touches - et +, et les modes. « Réservoir vide » ou « Réservoir plein » remplace l'état quand il faut intervenir
- **Grand widget** et page de détails : le cadran, le niveau du réservoir, la puissance, les modes et l'historique de l'humidité

Dans la voiture et dans les contrôles d'appareils Android, le widget allume et éteint. La consigne et les modes se règlent dans l'application.

En style Dynamique, plusieurs éléments peuvent être masqués (l'humidité, la consigne, le réservoir, les modes et l'historique) dans la [personnalisation du widget](/docs/documentation/app/preferences/interface/widgetStyle#personnaliser).
