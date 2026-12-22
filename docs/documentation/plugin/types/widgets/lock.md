---
title: "Serrure"
sidebar_label: "Serrure"
sidebar_position: 47
description: "Gère une serrure connectée"
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<img src={require('@site/static/img/widgets/lockOn.webp').default} alt="Serrure" width="80" zoom="false" />

> Gère une serrure connectée
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration

Options communes à tous les widgets (voir [Gestion des widgets](./index.md#gestionWidget)) : **Nom**, **Nom d'affichage**, **Sous-titre**, **Image**, **Images sous conditions**, **Affichage forcé**.

| Option | Type | Obligatoire | Description |
|---|---|:---:|---|
| **Statut** | Commande info | Oui | Etat de la serrure (Verrouillée=1, Déverrouillée=0)<br/>Type générique : `LOCK_STATE` |
| **Verrouiller** | Commande action | Oui | Verrouillage de la serrure<br/>Type générique : `LOCK_CLOSE` |
| **Déverrouiller** | Commande action | Oui | Déverrouillage de la serrure<br/>Type générique : `LOCK_OPEN` |
| **Ouvrir la porte** | Commande action |  | Serrure capable de tirer le pêne : la porte s'ouvre |
| **Porte** | Commande info |  | Contact de la porte (Fermée=0, Ouverte=1)<br/>Type générique : `OPENING` |
| **Batterie** | Commande info |  | Niveau de batterie en %<br/>Type générique : `BATTERY` |
| **Dernier utilisateur** | Commande info |  | Nom de la dernière personne ayant utilisé la serrure |
| **Widgets supplémentaires** | Liste de widgets |  | Widgets supplémentaires affichés dans la vue détails |
| **Masquer l'appareil** | Case à cocher |  | [Android 11+] Ne pas remonter ce widget dans les appareils contrôlés par Android |
| **Contrôle depuis l'écran de verrouillage** | Case à cocher |  | [Android 13+] Autorise le contrôle de l'appareil depuis l'écran de verrouillage |

## Variables pour textes dynamiques

Utilisables dans le nom, le sous-titre et les conditions (voir [Textes dynamiques](./index.md#textes-dynamiques)).

| Variable | Description |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Statut 'Verrouillée' ou 'Déverrouillée' |
| `#battery#` | Niveau de batterie |
| `#user#` | Dernier utilisateur |

<!-- AUTO:CONFIG:END -->
