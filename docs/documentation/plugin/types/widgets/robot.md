---
title: "Robot"
sidebar_label: "Robot"
sidebar_position: 54
description: "Gère un robot aspirateur ou un robot tondeuse : état, batterie, démarrage, retour à la base, pièces et programmes"
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetIcon type="robot" name="Robot" size={80} />

> Gère un robot aspirateur ou un robot tondeuse : état, batterie, démarrage, retour à la base, pièces et programmes

<WidgetShots type="robot" name="Robot" />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration

Options communes à tous les widgets (voir [Gestion des widgets](./index.md#gestionWidget)) : **Nom**, **Nom d'affichage**, **Sous-titre**, **Image**, **Images sous conditions**, **Affichage forcé**.

| Option | Type | Obligatoire | Description |
|---|---|:---:|---|
| **Type d'appareil** | Liste de choix |  | Robot aspirateur si vide<br/>Choix : Robot aspirateur, Robot tondeuse |
| **Etat** | Commande info |  | Ce que fait le robot : un texte (Nettoyage, En charge, docked...), le code d'un Roborock, d'un Xiaomi ou d'un Landroid, ou En marche=1 |
| **Sur sa base** | Commande info |  | Sur sa base=1. Utile si l'état ne le dit pas<br/>Type générique : `DOCK_STATE` |
| **Batterie** | Commande info numérique |  | Niveau de batterie en %<br/>Type générique : `BATTERY` |
| **En charge** | Commande info |  | En charge=1<br/>Type générique : `BATTERY_CHARGING` |
| **Démarrer** | Commande action | Oui |  |
| **Reprendre** | Commande action |  | Reprendre après une pause, si ce n'est pas la même commande que Démarrer |
| **Mettre en pause** | Commande action |  |  |
| **Arrêter** | Commande action |  |  |
| **Retour à la base** | Commande action |  | Type générique : `DOCK` |
| **Localiser** | Commande action |  | Fait sonner ou parler le robot |
| **Pièces et programmes** | Liste de commandes |  | Liste d'actions : nettoyer la cuisine, tout l'étage, tondre les bordures... |
| **Mode** | Commande info |  | Mode en cours : le nom de l'un des modes ci-dessous, tel que votre équipement le donne |
| **Modes** | Liste de commandes |  | Liste d'actions, une par mode ou par puissance d'aspiration (Silencieux, Standard, Turbo...) |
| **Erreur** | Commande info |  | Texte de l'erreur, ou son code. Vide ou 0 sans erreur |
| **Bac à poussière plein** | Commande info |  | Plein=1 |
| **Pièce en cours** | Commande info |  | Nom de la pièce où se trouve le robot |
| **Surface** | Commande info numérique |  | Surface nettoyée ou tondue |
| **Durée** | Commande info |  | Durée du nettoyage ou de la tonte, en minutes sauf si l'unité de la commande est s ou h |
| **Widgets supplémentaires** | Liste de widgets |  | Widgets supplémentaires affichés dans la vue détails |
| **Masquer l'appareil** | Case à cocher |  | [Android 11+] Ne pas remonter ce widget dans les appareils contrôlés par Android |
| **Contrôle depuis l'écran de verrouillage** | Case à cocher |  | [Android 13+] Autorise le contrôle de l'appareil depuis l'écran de verrouillage |

## Variables pour textes dynamiques

Utilisables dans le nom, le sous-titre et les conditions (voir [Textes dynamiques](./index.md#textes-dynamiques)).

| Variable | Description |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Etat affiché par le widget |
| `#battery#` | Niveau de batterie |
| `#place#` | Pièce en cours de nettoyage |
| `#error#` | Erreur en cours |
| `#mode#` | Mode en cours |
| `#area#` | Surface nettoyée ou tondue |
| `#duration#` | Durée |

<!-- AUTO:CONFIG:END -->

## Choisir les commandes

Ce widget est disponible à partir de la version 2.0.0. Il convient à un robot aspirateur ou laveur et, avec **Type d'appareil** sur « Robot tondeuse », à un robot tondeuse.

Seule la commande **Démarrer** est obligatoire. Les autres dépendent de votre robot :

| Votre robot | Commandes à choisir |
|---|---|
| Marche et arrêt seulement | **Démarrer**, **Retour à la base**, et si possible **Etat** et **Sur sa base** |
| Aspirateur connecté | **Etat**, **Batterie**, **Démarrer**, **Mettre en pause**, **Arrêter**, **Retour à la base** |
| Nettoyage par pièce | les mêmes, avec une action par pièce dans **Pièces et programmes** et l'info **Pièce en cours** |
| Tondeuse | **Etat**, **Batterie**, **Démarrer**, **Mettre en pause**, **Retour à la base** |

Jeedom n'a de type générique que pour la base et la batterie : les autres commandes sont à choisir à la main.

- **Reprendre** n'est utile que si votre robot a une commande différente de **Démarrer** pour repartir après une pause
- **Bac à poussière plein** et **Erreur** s'affichent en rouge dans la grande vue
- Pour l'usure des brosses, du filtre ou des lames, utilisez les **Widgets supplémentaires** : ils s'affichent dans la page de détails

## Etat du robot {#etat}

Chaque marque donne l'état à sa façon. Le widget reconnaît :

- un **texte** en français ou en anglais : `Nettoyage`, `En charge`, `Retour à la base`, `cleaning`, `docked`, `paused`...
- le **code** d'un aspirateur Roborock ou Xiaomi, ou celui d'une tondeuse Landroid (choisissez alors « Robot tondeuse » dans **Type d'appareil**)
- une commande **binaire** : 1 = en marche

Il en déduit l'un de ces états : nettoie (ou tond la pelouse), en pause, retourne à sa base, sur sa base, en charge, à l'arrêt, en erreur. Pour un aspirateur avec une station, il indique aussi quand elle vide le bac, lave ou sèche la serpillière.

Un texte qui n'est pas reconnu est affiché tel quel, et toutes les commandes restent proposées.

:::tip Un code d'une autre marque
Les codes d'une autre marque peuvent être mal interprétés. Créez une commande info **Autre** dans un équipement du plugin Virtuel, qui traduit le code en texte, et choisissez-la comme **Etat**. Par exemple, avec la commande qui donne le code à la place de `#1234#` :

`(#1234# == 3) ? "nettoyage" : ((#1234# == 5) ? "en charge" : "arret")`
:::

Si l'état ne dit pas que le robot est sur sa base ou en charge, ajoutez les commandes **Sur sa base** et **En charge**.

## Modes

Ajoutez une action par mode ou par puissance d'aspiration dans **Modes**. Pour que le mode en cours soit mis en avant, choisissez aussi l'info **Mode** : sa valeur doit être **le nom de l'un des modes** du widget (majuscules et accents ne comptent pas).

## Utilisation

En style Dynamique :

- **Vignette et carte** : l'état et la batterie. Toucher l'icône démarre le robot, le met en pause s'il travaille (ou l'arrête, s'il n'a pas de commande de pause), ou le fait repartir s'il est en pause
- **Carte** : les boutons démarrer / pause et retour à la base, puis les pièces et programmes
- **Grande vue** : le robot se déplace sur le sol ou la pelouse quand il travaille, et rejoint sa base quand il rentre (sauf si votre téléphone est réglé pour réduire les animations). Le dessin illustre son état, ce n'est pas sa position réelle. En dessous : les commandes, la batterie, la surface, la durée, les pièces et programmes, les modes

Le widget devient rouge quand le robot est en erreur, avec le texte ou le code de l'erreur.

Dans la voiture et dans les contrôles d'appareils Android, le widget démarre le robot ou le renvoie à sa base. Sans commande **Retour à la base**, il l'arrête ou le met en pause.

En style Dynamique, plusieurs éléments peuvent être masqués (les commandes, la batterie et les mesures, les pièces, programmes et modes) dans la [personnalisation du widget](/docs/documentation/app/preferences/interface/widgetStyle#personnaliser).
