---
title: "Tarif Tempo"
sidebar_label: "Tarif Tempo"
sidebar_position: 56
description: "Couleur du jour et du lendemain du tarif Tempo d'EDF, heures creuses et jours restants"
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<img src={require('@site/static/img/widgets/tempo.webp').default} alt="Tarif Tempo" width="80" zoom="false" />

> Couleur du jour et du lendemain du tarif Tempo d'EDF, heures creuses et jours restants
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration

Options communes à tous les widgets (voir [Gestion des widgets](./index.md#gestionWidget)) : **Nom**, **Nom d'affichage**, **Sous-titre**, **Image**, **Images sous conditions**, **Affichage forcé**.

| Option | Type | Obligatoire | Description |
|---|---|:---:|---|
| **Couleur du jour** | Commande info | Oui | Couleur du jour, telle que la donne votre plugin (BLUE, TEMPO_BLEU, BLEU, 1...), ou la période tarifaire d'un Linky (HPJB) |
| **Couleur de demain** | Commande info |  | Couleur de demain. Tant qu'elle n'est pas connue, le widget affiche un point d'interrogation |
| **Période en cours** | Commande info |  | Période en cours, heures creuses ou pleines (HC, HP, HCJB...). Sans elle, le widget utilise l'heure : heures creuses de 22 h à 6 h |
| **Jours bleus restants** | Commande info |  | Nombre de jours bleus restants de la saison |
| **Jours blancs restants** | Commande info |  | Nombre de jours blancs restants de la saison |
| **Jours rouges restants** | Commande info |  | Nombre de jours rouges restants de la saison |
| **Widgets supplémentaires** | Liste de widgets |  | Widgets supplémentaires affichés dans la vue détails |
| **Masquer l'appareil** | Case à cocher |  | [Android 11+] Ne pas remonter ce widget dans les appareils contrôlés par Android |

## Variables pour textes dynamiques

Utilisables dans le nom, le sous-titre et les conditions (voir [Textes dynamiques](./index.md#textes-dynamiques)).

| Variable | Description |
|---|---|
| `#room#` | Pièce |
| `#value#` | Couleur du jour : bleu, blanc ou rouge |
| `#tomorrow#` | Couleur de demain, vide si elle n'est pas connue |
| `#period#` | Période en cours : HC ou HP |
| `#blueLeft#` | Jours bleus restants |
| `#whiteLeft#` | Jours blancs restants |
| `#redLeft#` | Jours rouges restants |

<!-- AUTO:CONFIG:END -->

## Choisir les commandes

Seule la **Couleur du jour** est obligatoire. Le widget comprend directement les valeurs de ces sources :

| Option | Plugin Rte Ecowatt Tempo | Plugin EDF Tempo | Linky |
|---|---|---|---|
| **Couleur du jour** | Aujourd'hui | Aujourd'hui | Période tarifaire (`PTEC` en mode historique, `LTARF` en mode standard) |
| **Couleur de demain** | Demain | Demain | `DEMAIN` (mode historique) |
| **Période en cours** | Maintenant (équipement Tempo RTE) | - | Inutile : elle est déjà dans la période tarifaire |
| **Jours bleus restants** | Jours Bleus non placés / non tirés | Bleu | - |
| **Jours blancs restants** | Jours Blancs non placés / non tirés | Blanc | - |
| **Jours rouges restants** | Jours Rouges non placés / non tirés | Rouge | - |

Avec une autre source, la couleur est reconnue si la valeur contient le mot bleu, blanc ou rouge (en français ou en anglais), ou si elle vaut 1 (bleu), 2 (blanc) ou 3 (rouge). Toute autre valeur est une couleur « pas encore connue ».

La **Création automatique** ne propose pas ce type : Jeedom n'a pas de type générique pour le tarif Tempo.

## Heures creuses et journée Tempo

- Les heures creuses du tarif Tempo vont de 22 h à 6 h. Sans commande **Période en cours**, le widget les déduit de l'heure de votre Jeedom
- Une journée Tempo commence à 6 h : entre minuit et 6 h, vous payez encore le prix de la veille. Si la **Période en cours** contient la couleur (`HCJB`), le widget affiche celle qui est réellement facturée pendant ces heures. Sinon, il indique seulement « HC »
- La couleur de demain est publiée dans la matinée. D'ici là, le widget affiche « ? »

## Utilisation

- **Vignette** : la couleur et la période en cours (« Bleu · HP »), puis la couleur de demain dès qu'elle est connue, sauf si vous avez choisi un autre sous-titre
- **Carte** : la période et son heure de fin (« HC jusqu'à 06:00 »), puis aujourd'hui et demain dans leur couleur
- **Grand widget** et page de détails : les deux jours avec leur date, et les jours restants de chaque couleur jusqu'au 31 août, sur les 300 jours bleus, 43 blancs et 22 rouges d'une saison
- Un jour rouge, tout le widget prend une teinte rouge (style Dynamique)

Le widget affiche seulement des informations. Pour couper un appareil ou recevoir une notification un jour rouge, utilisez un scénario Jeedom.

En style Dynamique, les jours restants peuvent être masqués dans la [personnalisation du widget](/docs/documentation/app/preferences/interface/widgetStyle#personnaliser). Les couleurs bleu, blanc et rouge sont celles du tarif : elles ne changent pas avec la palette choisie.
