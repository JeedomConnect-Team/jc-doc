---
title: "Compteur"
sidebar_label: "Compteur"
sidebar_position: 6
description: "Affiche un compteur, avec un objectif et des boutons pour ajouter, enlever ou remettre à zéro"
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<img src={require('@site/static/img/widgets/counter.webp').default} alt="Compteur" width="80" zoom="false" />

> Affiche un compteur, avec un objectif et des boutons pour ajouter, enlever ou remettre à zéro
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration

Options communes à tous les widgets (voir [Gestion des widgets](./index.md#gestionWidget)) : **Nom**, **Nom d'affichage**, **Sous-titre**, **Image**, **Images sous conditions**, **Affichage forcé**.

| Option | Type | Obligatoire | Description |
|---|---|:---:|---|
| **Valeur** | Commande info numérique | Oui | Valeur du compteur |
| **Ajouter** | Commande action |  |  |
| **Enlever** | Commande action |  |  |
| **Remettre à zéro** | Commande action |  |  |
| **Objectif** | Texte |  | Valeur à atteindre (un nombre) : le widget montre alors la progression |
| **Widgets supplémentaires** | Liste de widgets |  | Widgets supplémentaires affichés dans la vue détails |
| **Masquer l'appareil** | Case à cocher |  | [Android 11+] Ne pas remonter ce widget dans les appareils contrôlés par Android |
| **Contrôle depuis l'écran de verrouillage** | Case à cocher |  | [Android 13+] Autorise le contrôle de l'appareil depuis l'écran de verrouillage |

## Variables pour textes dynamiques

Utilisables dans le nom, le sous-titre et les conditions (voir [Textes dynamiques](./index.md#textes-dynamiques)).

| Variable | Description |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Etat affiché par le widget |
| `#value#` | Valeur |
| `#goal#` | Objectif |

<!-- AUTO:CONFIG:END -->

## Choisir les commandes

Ce widget est disponible à partir de la version 1.31.3. Il convient à tout ce qui se compte : verres d'eau, cafés, passages, cycles de lave-linge...

- **Valeur** est la seule commande obligatoire
- **Ajouter**, **Enlever** et **Remettre à zéro** sont des actions de votre équipement. Le widget ne calcule rien lui-même : il les envoie, puis affiche la nouvelle valeur
- **Objectif** est un nombre que vous écrivez. Le widget montre alors la progression, ce qui reste, puis « Objectif atteint »

:::tip Créer un compteur avec un virtuel
Dans un équipement virtuel, créez une info numérique « Nombre », puis des actions qui la modifient, avec comme valeur `#[Pièce][Compteur][Nombre]# + 1`, `#[Pièce][Compteur][Nombre]# - 1` et `0`. Pour repartir de zéro chaque nuit, lancez la dernière depuis un scénario.
:::

La **Création automatique** ne propose pas ce type.

## Utilisation

- **Carte** : la valeur, les touches - et +, et la progression s'il y a un objectif
- **Grand widget** et page de détails : un anneau qui se remplit jusqu'à l'objectif, les trois boutons, et l'historique si la commande est historisée

Dans la voiture et dans les contrôles d'appareils Android, le widget affiche seulement la valeur.

En style Dynamique, plusieurs éléments peuvent être masqués (les boutons et l'historique) dans la [personnalisation du widget](/docs/documentation/app/preferences/interface/widgetStyle#personnaliser).
