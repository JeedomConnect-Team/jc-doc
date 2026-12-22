---
title: "Sirène"
sidebar_label: "Sirène"
sidebar_position: 47
description: "Gère une sirène"
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<img src={require('@site/static/img/widgets/alarm_grey.webp').default} alt="Sirène" width="80" zoom="false" />

> Gère une sirène
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration

Options communes à tous les widgets (voir [Gestion des widgets](./index.md#gestionWidget)) : **Nom**, **Nom d'affichage**, **Sous-titre**, **Image**, **Images sous conditions**, **Affichage forcé**.

| Option | Type | Obligatoire | Description |
|---|---|:---:|---|
| **Statut** | Commande info | Oui | Etat de la sirène (En marche=1, Prête=0)<br/>Type générique : `SIREN_STATE` |
| **Déclencher** | Commande action |  | Déclenche la sirène. Uniquement depuis le grand widget ou la page de détails, jamais en touchant l'icône<br/>Type générique : `SIREN_ON` |
| **Arrêter** | Commande action | Oui | Arrête la sirène<br/>Type générique : `SIREN_OFF` |
| **Tester** | Commande action |  | Commande de test de la sirène, si elle en a une |
| **Batterie** | Commande info |  | Niveau de batterie en %<br/>Type générique : `BATTERY` |
| **Widgets supplémentaires** | Liste de widgets |  | Widgets supplémentaires affichés dans la vue détails |
| **Masquer l'appareil** | Case à cocher |  | [Android 11+] Ne pas remonter ce widget dans les appareils contrôlés par Android |
| **Contrôle depuis l'écran de verrouillage** | Case à cocher |  | [Android 13+] Autorise le contrôle de l'appareil depuis l'écran de verrouillage |

## Variables pour textes dynamiques

Utilisables dans le nom, le sous-titre et les conditions (voir [Textes dynamiques](./index.md#textes-dynamiques)).

| Variable | Description |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Statut 'Prête' ou 'En marche' |
| `#battery#` | Niveau de batterie |

<!-- AUTO:CONFIG:END -->

## Utilisation

Le widget Sirène est disponible à partir de la version 1.31.3.

- **Déclencher** : ce bouton n'est jamais directement sur la grille. Il se trouve dans la page de détails du widget et, avec le style Dynamique, dans sa grande vue. Pour éviter un déclenchement par erreur, vous pouvez aussi demander une confirmation ou un code dans les réglages de la commande.
- **Arrêter** : quand la sirène est en marche, un appui sur son icône l'arrête, et un bouton stop apparaît sur la carte.
- **Tester** : à renseigner seulement si votre sirène a sa propre commande de test. Jeedom Connect ne déclenche pas la sirène pour l'arrêter ensuite de lui-même.

Avec le style Dynamique, la page d'une pièce affiche une pastille rouge « Sirène » tant que l'une de ses sirènes est en marche.

Dans la voiture et dans les contrôles d'appareils Android, seul l'arrêt est proposé.
