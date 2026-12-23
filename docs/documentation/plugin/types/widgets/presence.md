---
title: "Présence"
sidebar_label: "Présence"
sidebar_position: 47
description: "Montre qui est à la maison"
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<img src={require('@site/static/img/widgets/presence.webp').default} alt="Présence" width="80" zoom="false" />

> Montre qui est à la maison
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration

Options communes à tous les widgets (voir [Gestion des widgets](./index.md#gestionWidget)) : **Nom**, **Nom d'affichage**, **Sous-titre**, **Image**, **Images sous conditions**, **Affichage forcé**.

| Option | Type | Obligatoire | Description |
|---|---|:---:|---|
| **Personnes** | Liste de commandes | Oui | Une info par personne : 1 si elle est à la maison, 0 si elle est absente, ou le nom du lieu où elle se trouve. Donnez à chacune un nom et, si vous le voulez, une photo |
| **Widgets supplémentaires** | Liste de widgets |  | Widgets supplémentaires affichés dans la vue détails |
| **Masquer l'appareil** | Case à cocher |  | [Android 11+] Ne pas remonter ce widget dans les appareils contrôlés par Android |

## Variables pour textes dynamiques

Utilisables dans le nom, le sous-titre et les conditions (voir [Textes dynamiques](./index.md#textes-dynamiques)).

| Variable | Description |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Etat affiché par le widget |
| `#home#` | Noms des personnes présentes |
| `#away#` | Noms des personnes absentes |
| `#count#` | Nombre de personnes présentes |

<!-- AUTO:CONFIG:END -->

## Ajouter les personnes

Ce widget est disponible à partir de la version 1.31.3.

Ajoutez dans **Personnes** une commande info par personne (ou par animal), puis donnez à chacune :

- un **nom** : ses initiales sont affichées s'il n'y a pas de photo
- une **image** si vous voulez : une photo importée dans les images personnelles, ou une icône

L'ordre de la liste est celui du widget. Toutes les sources conviennent : téléphone (géolocalisation de Jeedom Connect, Wi-Fi), badge, plugin de présence...

## Valeurs reconnues

| Valeur de la commande | Affichage |
|---|---|
| 1, oui, home, maison, à la maison, présent | À la maison |
| 0, non, away, absent, parti, dehors | Absent |
| Un autre texte (« Travail », « École »...) | Absent, avec le nom du lieu |
| Vide, inconnu, unavailable | Inconnu, la personne n'est pas comptée |

Si votre commande vaut 1 quand la personne est **absente**, cochez **Inverser** dans les réglages de la commande, depuis l'application (**Editer ce widget**).

La **Création automatique** ne propose pas ce type : les commandes viennent en général de plusieurs équipements.

## Utilisation

- **Vignette** : le nombre de présents, « Tout le monde est là » ou « Maison vide »
- **Carte** : en plus, un portrait par personne, entouré de vert si elle est à la maison, avec un petit symbole pour le lieu
- **Grand widget** et page de détails : une ligne par personne, avec le lieu et depuis quand elle y est

Le widget affiche seulement des informations. Dans la voiture, il donne le nom des personnes présentes.
