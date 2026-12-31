---
title: "Minuteur"
hide_title: true
description: "Un minuteur de Jeedom ou d'un appareil : temps restant, pause, reprise et durées toutes prêtes."
keywords: ["compte à rebours", "cuisson"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="timer" name="Minuteur" summary="Un minuteur de Jeedom ou d'un appareil : temps restant, pause, reprise et durées toutes prêtes." family="Au quotidien" familyId="quotidien" since="2.0.0" />

<WidgetShots type="timer" name="Minuteur" />

<AtGlance tap="Met le minuteur en pause, ou le fait repartir." view="Un cadran qui se vide. À l'arrêt, le choix de la durée." />
<!-- AUTO:HEADER:END -->

## Choisir les commandes

Ce widget affiche un minuteur **géré par Jeedom ou par votre équipement** : plugin de minuterie, four, lave-linge, enceinte connectée... Il ne crée pas de minuteur dans l'application et ne fait pas sonner le téléphone.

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

En style Dynamique, plusieurs éléments peuvent être masqués (les boutons et les durées proposées) dans la [personnalisation du widget](/docs/documentation/widgets/apparence#personnaliser).

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Temps restant" type="Commande info" required generic="TIMER">

Temps restant, en secondes ou en minutes (voir Unité), ou au format hh:mm:ss

</Option>

<Option name="Etat" type="Commande info" generic="TIMER_STATE">

Etat du minuteur (En cours=1, En pause=0). Sans lui, un minuteur auquel il reste du temps est en cours

</Option>

<Option name="Durée totale" type="Commande info">

Durée programmée, dans la même unité que le temps restant

</Option>

<Option name="Démarrer" type="Commande action curseur" generic="SET_TIMER">

Curseur qui lance le minuteur pour la durée choisie

</Option>

<Option name="Mettre en pause" type="Commande action" generic="TIMER_PAUSE">

Commande pour mettre en pause

</Option>

<Option name="Reprendre" type="Commande action" generic="TIMER_RESUME">

Commande pour reprendre après une pause

</Option>

<Option name="Annuler" type="Commande action">

Arrête le minuteur et le remet à zéro

</Option>

</Options>

### Réglages

<Options>

<Option name="Unité" type="Liste de choix">

Unité des durées. Si vide, c'est celle des commandes, ou les secondes

Choix : Secondes, Minutes

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil, Contrôle depuis l'écran de verrouillage. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Etat affiché par le widget |
| `#remaining#` | Temps restant |
| `#duration#` | Durée totale |

<!-- AUTO:CONFIG:END -->
