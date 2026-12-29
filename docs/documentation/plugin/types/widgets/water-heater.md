---
title: "Chauffe-eau"
sidebar_label: "Chauffe-eau"
sidebar_position: 5
description: "Gère un chauffe-eau ou un ballon d'eau chaude : température, chauffe, modes et consommation"
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetIcon type="water-heater" name="Chauffe-eau" size={80} />

> Gère un chauffe-eau ou un ballon d'eau chaude : température, chauffe, modes et consommation

<WidgetShots type="water-heater" name="Chauffe-eau" />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration

Options communes à tous les widgets (voir [Gestion des widgets](./index.md#gestionWidget)) : **Nom**, **Nom d'affichage**, **Sous-titre**, **Image**, **Images sous conditions**, **Affichage forcé**.

| Option | Type | Obligatoire | Description |
|---|---|:---:|---|
| **Etat** | Commande info | Oui | Etat du chauffe-eau (Chauffe=1, Arrêt=0), ou un texte (Chauffe, Veille, Arrêt...) |
| **Température de l'eau** | Commande info numérique |  |  |
| **Info Consigne** | Commande info numérique |  |  |
| **Consigne** | Commande action curseur |  |  |
| **Allumer** | Commande action |  |  |
| **Eteindre** | Commande action |  |  |
| **Eau chaude disponible** | Commande info numérique |  | Quantité d'eau chaude restante, en % ou en litres (indiquez alors le maximum de la commande) |
| **Mode** | Commande info |  | Mode en cours : le nom de l'un des modes ci-dessous, tel que votre équipement le donne |
| **Modes** | Liste de commandes |  | Liste d'actions, une par mode (Auto, Forcé, Absence...) |
| **Puissance** | Commande info numérique |  | Puissance consommée |
| **Consommation du jour** | Commande info numérique |  | Énergie consommée aujourd'hui |
| **Widgets supplémentaires** | Liste de widgets |  | Widgets supplémentaires affichés dans la vue détails |
| **Masquer l'appareil** | Case à cocher |  | [Android 11+] Ne pas remonter ce widget dans les appareils contrôlés par Android |
| **Contrôle depuis l'écran de verrouillage** | Case à cocher |  | [Android 13+] Autorise le contrôle de l'appareil depuis l'écran de verrouillage |

## Variables pour textes dynamiques

Utilisables dans le nom, le sous-titre et les conditions (voir [Textes dynamiques](./index.md#textes-dynamiques)).

| Variable | Description |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Etat affiché par le widget |
| `#value#` | Température de l'eau |
| `#setpoint#` | Consigne |
| `#level#` | Eau chaude disponible |
| `#mode#` | Mode en cours |
| `#power#` | Puissance |
| `#energy#` | Consommation du jour |

<!-- AUTO:CONFIG:END -->

## Choisir les commandes

Ce widget est disponible à partir de la version 2.0.0.

Seul l'**Etat** est obligatoire. Il peut être :

- un nombre : 1 quand le chauffe-eau chauffe, 0 à l'arrêt (l'état d'un contacteur, par exemple)
- un texte : « Chauffe », « Arrêt », ou tout autre mot (« Veille », « Attente »...), affiché comme « En veille »

**Eau chaude disponible** peut être en % ou en litres. En litres, indiquez la capacité du ballon dans le **maximum** de la commande : sans lui, le widget compte sur 100.

La **Création automatique** ne propose pas ce type : Jeedom n'a pas de type générique pour les chauffe-eau.

## Modes

Ajoutez une action par mode dans **Modes**, avec un nom et si vous voulez une image. Pour que le mode en cours soit mis en avant, choisissez aussi l'info **Mode** : sa valeur doit être **le nom de l'un des modes** du widget (majuscules et accents ne comptent pas). Si votre équipement donne une autre valeur (`1`, `eco_plus`...), renommez les modes comme elle.

## Utilisation

- **Vignette** : la température de l'eau
- **Carte** : l'état, la consigne avec les touches - et +, et les modes
- **Grand widget** et page de détails : un ballon dont la partie chaude suit l'eau disponible, la température, la consigne, la consommation, les modes et l'historique

Dans la voiture et dans les contrôles d'appareils Android, le widget allume et éteint. La consigne et les modes se règlent dans l'application.

:::note
Baisser la température d'un ballon favorise les légionelles. Suivez les réglages conseillés par votre fabricant.
:::

En style Dynamique, plusieurs éléments peuvent être masqués (la température, la consigne, les modes, la consommation et l'historique) dans la [personnalisation du widget](/docs/documentation/app/preferences/interface/widgetStyle#personnaliser).
