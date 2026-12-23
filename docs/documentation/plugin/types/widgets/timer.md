---
title: "Minuteur"
sidebar_label: "Minuteur"
sidebar_position: 41
description: "Affiche et commande un minuteur ou un compte à rebours"
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<img src={require('@site/static/img/widgets/timer.webp').default} alt="Minuteur" width="80" zoom="false" />

> Affiche et commande un minuteur ou un compte à rebours
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration

Options communes à tous les widgets (voir [Gestion des widgets](./index.md#gestionWidget)) : **Nom**, **Nom d'affichage**, **Sous-titre**, **Image**, **Images sous conditions**, **Affichage forcé**.

| Option | Type | Obligatoire | Description |
|---|---|:---:|---|
| **Temps restant** | Commande info | Oui | Temps restant, en secondes ou en minutes (voir Unité), ou au format hh:mm:ss<br/>Type générique : `TIMER` |
| **Etat** | Commande info |  | Etat du minuteur (En cours=1, En pause=0). Sans lui, un minuteur auquel il reste du temps est en cours<br/>Type générique : `TIMER_STATE` |
| **Durée totale** | Commande info |  | Durée programmée, dans la même unité que le temps restant |
| **Démarrer** | Commande action curseur |  | Curseur qui lance le minuteur pour la durée choisie<br/>Type générique : `SET_TIMER` |
| **Mettre en pause** | Commande action |  | Type générique : `TIMER_PAUSE` |
| **Reprendre** | Commande action |  | Type générique : `TIMER_RESUME` |
| **Annuler** | Commande action |  | Arrête le minuteur et le remet à zéro |
| **Unité** | Liste de choix |  | Unité des durées. Si vide, c'est celle des commandes, ou les secondes<br/>Choix : Secondes, Minutes |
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
| `#duration#` | Durée totale |

<!-- AUTO:CONFIG:END -->

## Choisir les commandes

Ce widget est disponible à partir de la version 1.31.3. Il affiche un minuteur **géré par Jeedom ou par votre équipement** : plugin de minuterie, four, lave-linge, enceinte connectée... Il ne crée pas de minuteur dans l'application et ne fait pas sonner le téléphone.

- **Temps restant** est la seule commande obligatoire : un nombre, ou un texte comme `12:30` ou `1:05:00`
- **Unité** : pour un nombre, le widget utilise l'unité de la commande, sinon les secondes. Si le temps affiché est 60 fois trop grand ou trop petit, choisissez l'unité dans cette option
- **Durée totale** sert à dessiner la progression
- **Démarrer** est un curseur : le widget propose des durées entre son minimum et son maximum

Entre deux valeurs envoyées par Jeedom, le widget décompte tout seul. Il n'est pas nécessaire que votre commande change toutes les secondes : une mise à jour au départ, à la pause et à l'arrêt suffit.

## Etat du minuteur

L'**Etat** est utile si votre minuteur peut être mis en pause. Le widget comprend 1 comme « en cours » et 0 comme « en pause », ou un texte qui contient « pause ». Si le minuteur avance alors que le widget affiche « En pause », cochez **Inverser** dans les réglages de cette commande.

Sans cette commande, un minuteur auquel il reste du temps est considéré comme en cours.

Avec les types génériques « Minuterie » de Jeedom, la **Création automatique** remplit le widget. La commande **Annuler** est à choisir à la main.

## Utilisation

- **Carte** : le temps restant et une barre de progression. À l'arrêt, des durées à toucher pour démarrer
- **Grand widget** et page de détails : un cadran qui se vide, avec pause, reprise et annulation. À l'arrêt, choisissez une durée proposée ou réglez la vôtre avec - et +

Dans la voiture et dans les contrôles d'appareils Android, le widget affiche seulement l'état et les minutes restantes.

En style Dynamique, plusieurs éléments peuvent être masqués (les boutons et les durées proposées) dans la [personnalisation du widget](/docs/documentation/app/preferences/interface/widgetStyle#personnaliser).
