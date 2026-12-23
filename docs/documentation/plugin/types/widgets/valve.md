---
title: "Vanne / arrosage"
sidebar_label: "Vanne / arrosage"
sidebar_position: 60
description: "Gère une vanne d'eau, de gaz ou d'arrosage : ouverture, durée, débit et humidité du sol"
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<img src={require('@site/static/img/widgets/valve.webp').default} alt="Vanne / arrosage" width="80" zoom="false" />

> Gère une vanne d'eau, de gaz ou d'arrosage : ouverture, durée, débit et humidité du sol
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration

Options communes à tous les widgets (voir [Gestion des widgets](./index.md#gestionWidget)) : **Nom**, **Nom d'affichage**, **Sous-titre**, **Image**, **Images sous conditions**, **Affichage forcé**.

| Option | Type | Obligatoire | Description |
|---|---|:---:|---|
| **Type de vanne** | Liste de choix |  | Arrosage si vide<br/>Choix : Arrosage, Eau, Gaz |
| **Etat** | Commande info | Oui | Etat de la vanne (Ouverte=1, Fermée=0), ou son ouverture en % |
| **Ouvrir** | Commande action |  |  |
| **Fermer** | Commande action |  |  |
| **Arrêter** | Commande action |  | Arrête la vanne en cours de mouvement |
| **Régler l'ouverture** | Commande action curseur |  | Curseur d'ouverture, pour une vanne dont l'état donne l'ouverture en % |
| **Ouvrir pendant** | Commande action curseur |  | Curseur qui ouvre la vanne pour une durée, en minutes |
| **Temps restant** | Commande info |  | Temps restant avant la fermeture, en minutes (ou en secondes si c'est l'unité de la commande) |
| **Débit d'eau** | Commande info numérique |  |  |
| **Volume d'eau** | Commande info numérique |  | Volume d'eau du jour ou du dernier arrosage |
| **Humidité du sol** | Commande info numérique |  |  |
| **Batterie** | Commande info |  | Niveau de batterie en % |
| **Widgets supplémentaires** | Liste de widgets |  | Widgets supplémentaires affichés dans la vue détails |
| **Masquer l'appareil** | Case à cocher |  | [Android 11+] Ne pas remonter ce widget dans les appareils contrôlés par Android |
| **Contrôle depuis l'écran de verrouillage** | Case à cocher |  | [Android 13+] Autorise le contrôle de l'appareil depuis l'écran de verrouillage |

## Variables pour textes dynamiques

Utilisables dans le nom, le sous-titre et les conditions (voir [Textes dynamiques](./index.md#textes-dynamiques)).

| Variable | Description |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Etat affiché par le widget |
| `#remaining#` | Temps restant |
| `#flow#` | Débit d'eau |
| `#volume#` | Volume d'eau |
| `#moisture#` | Humidité du sol |
| `#battery#` | Niveau de batterie |
| `#power#` | Puissance |

<!-- AUTO:CONFIG:END -->

## Choisir les commandes

Ce widget est disponible à partir de la version 1.31.3. Choisissez d'abord le **Type de vanne** (arrosage, eau ou gaz) : il change l'icône et la couleur du widget.

| Votre vanne | Commandes à choisir |
|---|---|
| Ouverte ou fermée | **Etat**, **Ouvrir**, **Fermer** |
| Avec une ouverture réglable | **Etat** (l'ouverture en %), **Régler l'ouverture** |
| Programmateur d'arrosage | En plus : **Ouvrir pendant** et **Temps restant** |

- **Ouvrir pendant** est un curseur **en minutes**. Le widget propose alors plusieurs durées, choisies entre le minimum et le maximum de la commande
- **Temps restant** est lu en minutes, ou en secondes si c'est l'unité de la commande. Le widget décompte ensuite tout seul entre deux valeurs reçues

:::caution
Le widget ne referme pas la vanne lui-même : la durée est gérée par votre équipement ou par un scénario. Avant de compter dessus, vérifiez que l'eau s'arrête bien toute seule, même si Jeedom ou le réseau est coupé.
:::

La **Création automatique** ne propose pas ce type : Jeedom n'a pas de type générique pour les vannes.

## Utilisation

- Toucher l'icône ouvre ou ferme la vanne. Si vous voulez éviter une ouverture par erreur, demandez une confirmation ou un code dans les réglages de la commande
- **Carte** : l'état et les durées d'ouverture. Avec une ouverture réglable, glissez sur le widget en style Dynamique
- **Grand widget** et page de détails : l'eau qui circule dans la canalisation, l'ouverture, les durées, le débit, le volume, l'humidité du sol et la batterie

Dans la voiture et dans les contrôles d'appareils Android, le widget ouvre et ferme la vanne. Les durées restent dans l'application. Une commande avec confirmation la demande aussi à cet endroit.

En style Dynamique, plusieurs éléments peuvent être masqués (les boutons, les durées et les mesures) dans la [personnalisation du widget](/docs/documentation/app/preferences/interface/widgetStyle#personnaliser).
