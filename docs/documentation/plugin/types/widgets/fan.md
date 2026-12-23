---
title: "Ventilation"
sidebar_label: "Ventilation"
sidebar_position: 61
description: "Gère un ventilateur ou une VMC : marche, vitesses, oscillation et modes"
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<img src={require('@site/static/img/widgets/fan.webp').default} alt="Ventilation" width="80" zoom="false" />

> Gère un ventilateur ou une VMC : marche, vitesses, oscillation et modes
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration

Options communes à tous les widgets (voir [Gestion des widgets](./index.md#gestionWidget)) : **Nom**, **Nom d'affichage**, **Sous-titre**, **Image**, **Images sous conditions**, **Affichage forcé**.

| Option | Type | Obligatoire | Description |
|---|---|:---:|---|
| **Etat** | Commande info | Oui | Etat du ventilateur (Arrêt=0), ou sa vitesse<br/>Type générique : `FAN_SPEED_STATE` |
| **Vitesse** | Commande info numérique |  | Vitesse en cours, si elle n'est pas donnée par l'état |
| **Allumer** | Commande action |  |  |
| **Eteindre** | Commande action |  |  |
| **Régler la vitesse** | Commande action curseur |  | Curseur de vitesse. Avec une plage de 2 à 6 valeurs (1, 2, 3...), le widget propose une touche par vitesse<br/>Type générique : `FAN_SPEED` |
| **Oscillation** | Commande info |  |  |
| **Activer l'oscillation** | Commande action |  |  |
| **Arrêter l'oscillation** | Commande action |  |  |
| **Mode** | Commande info |  | Mode en cours : le nom de l'un des modes ci-dessous, tel que votre équipement le donne |
| **Modes** | Liste de commandes |  | Liste d'actions, une par mode ou par vitesse (Petite vitesse, Grande vitesse, Auto...) |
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
| `#speed#` | Vitesse |
| `#mode#` | Mode en cours |
| `#power#` | Puissance |

<!-- AUTO:CONFIG:END -->

## Choisir les commandes

Ce widget est disponible à partir de la version 1.31.3. Il convient à un ventilateur, une VMC, une hotte ou un purificateur.

| Votre appareil | Commandes à choisir |
|---|---|
| Marche et arrêt seulement | **Etat**, **Allumer**, **Eteindre** |
| Vitesse réglable avec un curseur | **Etat** (ou **Vitesse**), **Régler la vitesse** |
| VMC avec une commande par vitesse | **Etat**, et une action par vitesse dans **Modes** (Petite vitesse, Grande vitesse...) |

- **Etat** peut être un simple 0 / 1, ou directement la vitesse. S'il ne dit pas la vitesse, ajoutez la commande **Vitesse**
- Sans commande **Allumer** ou **Eteindre**, le widget utilise le curseur : vitesse maximale pour allumer, minimale pour éteindre
- Un curseur avec peu de positions (par exemple de 0 à 3) donne une touche par vitesse : « Vitesse 1 », « Vitesse 2 »... Sinon la vitesse est en %. Vérifiez le **minimum** et le **maximum** de la commande

Avec les types génériques « Ventilateur » de Jeedom, la **Création automatique** remplit l'état et le curseur de vitesse. Les autres commandes sont à choisir à la main.

## Modes

Ajoutez une action par mode dans **Modes**, avec un nom et si vous voulez une image. Pour que le mode en cours soit mis en avant, choisissez aussi l'info **Mode** : sa valeur doit être **le nom de l'un des modes** du widget (majuscules et accents ne comptent pas). Si votre équipement donne une autre valeur (`1`, `eco_plus`...), renommez les modes comme elle.

## Utilisation

En style Dynamique :

- Toucher l'icône allume ou éteint, glisser sur le widget règle la vitesse
- **Carte** : les modes, sous forme de boutons
- **Grande vue** : l'hélice tourne d'autant plus vite que l'appareil souffle fort (sauf si votre téléphone est réglé pour réduire les animations), avec la vitesse, l'oscillation, les modes et la puissance

Dans la voiture et dans les contrôles d'appareils Android, le widget allume et éteint. La vitesse et les modes se règlent dans l'application.

En style Dynamique, plusieurs éléments peuvent être masqués (les vitesses, les boutons, les modes et la puissance) dans la [personnalisation du widget](/docs/documentation/app/preferences/interface/widgetStyle#personnaliser).
