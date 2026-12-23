---
title: "Télécommande"
sidebar_label: "Télécommande"
sidebar_position: 57
description: "Télécommande d'un téléviseur ou d'un boîtier : navigation, volume, chaînes, lecture et sources"
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<img src={require('@site/static/img/widgets/tvRemote.webp').default} alt="Télécommande" width="80" zoom="false" />

> Télécommande d'un téléviseur ou d'un boîtier : navigation, volume, chaînes, lecture et sources
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration

Options communes à tous les widgets (voir [Gestion des widgets](./index.md#gestionWidget)) : **Nom**, **Nom d'affichage**, **Sous-titre**, **Image**, **Images sous conditions**, **Affichage forcé**.

| Option | Type | Obligatoire | Description |
|---|---|:---:|---|
| **Etat** | Commande info |  | Etat de l'appareil (Allumé=1, Eteint=0) |
| **Allumer** | Commande action |  |  |
| **Eteindre** | Commande action |  |  |
| **Marche / arrêt** | Commande action |  | Une seule touche pour allumer et éteindre |
| **Haut** | Commande action |  |  |
| **Bas** | Commande action |  |  |
| **Gauche** | Commande action |  |  |
| **Droite** | Commande action |  |  |
| **OK** | Commande action |  |  |
| **Retour** | Commande action |  |  |
| **Accueil** | Commande action |  |  |
| **Menu** | Commande action |  |  |
| **Volume +** | Commande action |  |  |
| **Volume -** | Commande action |  |  |
| **Muet** | Commande action |  |  |
| **Info Muet** | Commande info |  |  |
| **Chaîne suivante** | Commande action |  |  |
| **Chaîne précédente** | Commande action |  |  |
| **Numéro de chaîne** | Commande action curseur |  | Curseur qui change de chaîne : le widget affiche un clavier numérique |
| **Info Chaîne** | Commande info |  | Chaîne en cours |
| **Retour rapide** | Commande action |  |  |
| **Lecture** | Commande action |  |  |
| **Pause** | Commande action |  |  |
| **Stop** | Commande action |  |  |
| **Avance rapide** | Commande action |  |  |
| **Application ou source** | Commande info |  | Application ou source en cours |
| **Sources et raccourcis** | Liste de commandes |  | Liste d'actions : applications, sources HDMI, chaînes favorites... |
| **Widgets supplémentaires** | Liste de widgets |  | Widgets supplémentaires affichés dans la vue détails |
| **Masquer l'appareil** | Case à cocher |  | [Android 11+] Ne pas remonter ce widget dans les appareils contrôlés par Android |
| **Contrôle depuis l'écran de verrouillage** | Case à cocher |  | [Android 13+] Autorise le contrôle de l'appareil depuis l'écran de verrouillage |

## Variables pour textes dynamiques

Utilisables dans le nom, le sous-titre et les conditions (voir [Textes dynamiques](./index.md#textes-dynamiques)).

| Variable | Description |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Etat affiché par le widget |
| `#app#` | Application ou source en cours |
| `#channel#` | Chaîne |

<!-- AUTO:CONFIG:END -->

## Choisir les commandes

Ce widget est disponible à partir de la version 1.31.3. Il convient à un téléviseur, une box, un ampli ou tout appareil commandé par infrarouge.

Aucune commande n'est obligatoire : choisissez celles que vous avez, **les touches sans commande ne sont pas affichées**.

- **Allumer / éteindre** : choisissez les deux commandes, ou une seule dans **Marche / arrêt** si votre télécommande n'a qu'une touche
- **Numéro de chaîne** : avec cette commande de type curseur, le widget affiche un clavier numérique
- **Sources et raccourcis** : une action par application, entrée HDMI ou chaîne favorite, avec un nom et une image

Pour afficher ce qui est écouté ou regardé (titre, pochette), utilisez plutôt le widget [Lecteur multimédia](./media-player.md).

La **Création automatique** ne propose pas ce type.

## Utilisation

- **Vignette** : la source ou la chaîne en cours. Toucher l'icône allume ou éteint
- **Carte** : les touches les plus utiles (volume, chaînes, lecture), autant que la largeur le permet
- **Grand widget** et page de détails : la télécommande complète, avec la croix de navigation

Dans la voiture et dans les contrôles d'appareils Android, le widget allume et éteint seulement.

En style Dynamique, plusieurs éléments peuvent être masqués (la croix de navigation, les touches et les raccourcis) dans la [personnalisation du widget](/docs/documentation/app/preferences/interface/widgetStyle#personnaliser).
