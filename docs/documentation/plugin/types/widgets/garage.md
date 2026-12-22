---
title: "Porte de garage"
sidebar_label: "Porte de garage"
sidebar_position: 40
description: "Gère une porte de garage (une commande par sens, ou une seule commande à impulsion)"
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<img src={require('@site/static/img/widgets/garageOpen.webp').default} alt="Porte de garage" width="80" zoom="false" />

> Gère une porte de garage (une commande par sens, ou une seule commande à impulsion)
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration

Options communes à tous les widgets (voir [Gestion des widgets](./index.md#gestionWidget)) : **Nom**, **Nom d'affichage**, **Sous-titre**, **Image**, **Images sous conditions**, **Affichage forcé**.

| Option | Type | Obligatoire | Description |
|---|---|:---:|---|
| **Statut** | Commande info | Oui | Etat de la porte : Fermé=0, Ouvert=1. Aussi reconnus : 252 fermeture en cours, 253 arrêtée, 254 ouverture en cours, 255 ouverte, une position de 2 à 99 %, ou les textes open, closed, opening, closing<br/>Type générique : `GARAGE_STATE` |
| **Ouvrir** | Commande action |  | Ouverture de la porte<br/>Type générique : `GB_OPEN` |
| **Fermer** | Commande action |  | Fermeture de la porte<br/>Type générique : `GB_CLOSE` |
| **Arrêter** | Commande action |  | Arrêt de la porte en mouvement |
| **Impulsion** | Commande action |  | Commande unique qui ouvre, arrête ou ferme la porte. Utilisée lorsque Ouvrir ou Fermer n'est pas renseigné<br/>Type générique : `GB_TOGGLE` |
| **Widgets supplémentaires** | Liste de widgets |  | Widgets supplémentaires affichés dans la vue détails |
| **Masquer l'appareil** | Case à cocher |  | [Android 11+] Ne pas remonter ce widget dans les appareils contrôlés par Android |
| **Contrôle depuis l'écran de verrouillage** | Case à cocher |  | [Android 13+] Autorise le contrôle de l'appareil depuis l'écran de verrouillage |

## Variables pour textes dynamiques

Utilisables dans le nom, le sous-titre et les conditions (voir [Textes dynamiques](./index.md#textes-dynamiques)).

| Variable | Description |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Statut 'Ouvert', 'Fermé', 'Ouverture...', 'Fermeture...' ou 'Entrouvert' |

<!-- AUTO:CONFIG:END -->
