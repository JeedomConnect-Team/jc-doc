---
title: "Volet"
sidebar_label: "Volet"
sidebar_position: 64
description: "Gère un volet roulant ou un store à lamelles"
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetIcon type="shutter" name="Volet" size={80} />

> Gère un volet roulant ou un store à lamelles

<WidgetShots type="shutter" name="Volet" />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration

Options communes à tous les widgets (voir [Gestion des widgets](./index.md#gestionWidget)) : **Nom**, **Nom d'affichage**, **Sous-titre**, **Image**, **Images sous conditions**, **Affichage forcé**.

| Option | Type | Obligatoire | Description |
|---|---|:---:|---|
| **Statut** | Commande info |  | Etat du volet (numérique ou binaire)<br/>Type générique : `FLAP_STATE` |
| **Monter** | Commande action | Oui | Commande pour monter le volet<br/>Type générique : `FLAP_UP` |
| **Descendre** | Commande action | Oui | Commande pour déscendre le volet<br/>Type générique : `FLAP_DOWN` |
| **Stop** | Commande action |  | Commande pour arrêter le volet<br/>Type générique : `FLAP_STOP` |
| **Position** | Commande action curseur |  | Commande de positionnement du volet<br/>Type générique : `FLAP_SLIDER` |
| **Lamelles** | Commande info |  | Store à lamelles : inclinaison des lamelles (numérique : 0 = fermées, maximum = ouvertes, ou binaire)<br/>Type générique : `FLAP_BSO_STATE` |
| **Incliner les lamelles** | Commande action curseur |  | Store à lamelles : commande d'inclinaison (curseur). Nécessite l'état numérique des lamelles |
| **Ouvrir les lamelles** | Commande action |  | Store à lamelles : commande pour ouvrir les lamelles<br/>Type générique : `FLAP_BSO_UP` |
| **Fermer les lamelles** | Commande action |  | Store à lamelles : commande pour fermer les lamelles<br/>Type générique : `FLAP_BSO_DOWN` |
| **Puissance** | Commande info numérique |  | Puissance en watts<br/>Type générique : `POWER` |
| **Widgets supplémentaires** | Liste de widgets |  | Widgets supplémentaires affichés dans la vue détails |
| **Masquer l'appareil** | Case à cocher |  | [Android 11+] Ne pas remonter ce widget dans les appareils contrôlés par Android |
| **Contrôle depuis l'écran de verrouillage** | Case à cocher |  | [Android 13+] Autorise le contrôle de l'appareil depuis l'écran de verrouillage |

## Variables pour textes dynamiques

Utilisables dans le nom, le sous-titre et les conditions (voir [Textes dynamiques](./index.md#textes-dynamiques)).

| Variable | Description |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Statut 'Ouvert' ou 'Fermé' |
| `#value#` | Pourcentage d'ouverture |

<!-- AUTO:CONFIG:END -->

## Store à lamelles

<WidgetShots type="shutter" only="tilt" name="Store à lamelles" label="Grande vue d'un store à lamelles" />

À partir de la version 2.0.0, un volet peut aussi piloter les lamelles d'un store (brise-soleil orientable). Toutes ces commandes sont facultatives : renseignez celles que propose votre équipement.

- **Lamelles** donne l'inclinaison. Avec une commande numérique, la valeur minimale correspond aux lamelles fermées et la maximale aux lamelles ouvertes ; si c'est l'inverse chez vous, cochez l'option « Inverser » de la commande.
- **Incliner les lamelles** ajoute un curseur, **Ouvrir les lamelles** et **Fermer les lamelles** deux boutons.

Ces réglages se trouvent dans la vue détails du widget et, avec le style Dynamique, dans sa grande vue, où les lamelles dessinées suivent leur inclinaison. Sur la grille, glisser sur le widget règle toujours la position du store.
