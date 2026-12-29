---
title: "Agenda"
sidebar_label: "Agenda"
sidebar_position: 1
description: "Montre les événements d'un ou plusieurs agendas du plugin Agenda"
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetIcon type="calendar" name="Agenda" size={80} />

> Montre les événements d'un ou plusieurs agendas du plugin Agenda

<WidgetShots type="calendar" name="Agenda" />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration

Options communes à tous les widgets (voir [Gestion des widgets](./index.md#gestionWidget)) : **Nom**, **Nom d'affichage**, **Sous-titre**, **Image**, **Images sous conditions**, **Affichage forcé**.

| Option | Type | Obligatoire | Description |
|---|---|:---:|---|
| **Agendas** | Liste d'agendas | Oui | Un ou plusieurs agendas du plugin Agenda. La couleur est facultative : sans elle, chaque événement garde celle qu'il a dans Jeedom |
| **Masquer l'appareil** | Case à cocher |  | [Android 11+] Ne pas remonter ce widget dans les appareils contrôlés par Android |

## Variables pour textes dynamiques

Utilisables dans le nom, le sous-titre et les conditions (voir [Textes dynamiques](./index.md#textes-dynamiques)).

| Variable | Description |
|---|---|
| `#room#` | Pièce |
| `#inProgress#` | Événements en cours |

<!-- AUTO:CONFIG:END -->

## Choisir les agendas

Ce widget est disponible à partir de la version 2.0.0. Il lit les agendas du plugin **Agenda** de Jeedom, qui doit être installé et actif.

Dans **Agendas**, touchez **+** et cochez un ou plusieurs agendas. Vous pouvez ensuite donner à chacun :

- un **nom**, si celui de Jeedom ne vous convient pas
- une **couleur** : tous ses événements la prennent. Sans couleur, chaque événement garde celle que vous lui avez donnée dans le plugin Agenda

L'ordre de la liste est celui du menu de l'agenda.

## Sur une page de widgets

- **Vignette** : le jour, et le prochain événement
- **Carte** : le nombre d'événements du jour et les prochains événements. Celui qui est en cours est surligné, avec son heure de fin
- **Grand widget** : le mois, avec un point de couleur par événement, et la liste du jour choisi

Toucher la vignette ou le haut de la carte ouvre l'agenda en pleine page. Toucher un événement ouvre son détail. En style Classique, la carte montre aussi les prochains événements, et la page est la même.

## L'agenda en pleine page

<img src="../../../../../img/app/calendarPlanning.png"  width="240" /> <img src="../../../../../img/app/calendarWeek.png"  width="240" /> <img src="../../../../../img/app/calendarMonth.png"  width="240" />

- Le bouton en haut à droite change de vue : **Planning**, **Jour**, **3 jours**, **Semaine** ou **Mois**. Si le widget a plusieurs agendas, vous pouvez y décocher ceux que vous ne voulez pas voir. Vos choix sont gardés sur ce téléphone, pour chaque widget
- Glissez vers la gauche ou la droite pour changer de jour, de semaine ou de mois. Le planning défile de haut en bas
- Touchez le nom du mois pour ouvrir un petit calendrier et aller à une date
- Touchez le bouton avec la date du jour pour revenir à aujourd'hui
- Le trait rouge marque l'heure de votre Jeedom

Toucher un événement montre son horaire, son lieu, ses notes, sa répétition (« Toutes les semaines : mardi ») et ce que Jeedom fait **au début** et **à la fin** : commandes et scénarios.

## Ajouter, modifier ou supprimer un événement {#edit}

<img src="../../../../../img/app/calendarEdit.png"  width="240" />

Ces boutons n'apparaissent que si l'utilisateur Jeedom connecté dans l'application est **administrateur**.

- **Ajouter** : touchez **+** en bas de l'agenda. Dans les vues Jour, 3 jours et Semaine, vous pouvez aussi toucher une heure libre, puis le créneau qui s'affiche
- **Modifier** : touchez l'événement, puis **Modifier**
- **Supprimer** : touchez l'événement, puis **Supprimer**, et glissez pour confirmer

Vous pouvez régler le titre, l'agenda, les dates et les heures, la répétition et sa date de fin, le lieu, les notes et la couleur.

Pour un événement qui se répète, l'application demande ce que vous voulez changer :

- **Cet événement** : seulement celui du jour choisi
- **Celui-ci et les suivants** : les précédents ne changent pas
- **Tous les événements**

### Les actions de Jeedom

Les commandes et scénarios lancés au début et à la fin d'un événement se règlent dans le plugin Agenda. L'application les montre et les conserve quand vous modifiez l'événement. Un événement créé dans l'application n'en a pas : ajoutez-les ensuite dans Jeedom.

Si vous supprimez entièrement un événement en cours, ses actions de fin ne sont pas lancées.

### Limites

- Un événement qui se répète plusieurs fois par jour (toutes les heures par exemple) ne peut pas être changé pour une seule fois
- « Le premier lundi du mois » n'est pas possible pour un événement qui se termine le lendemain
- « Tous les mois » à une date fixe est proposé jusqu'au 28
- Les dates qu'un événement reprend d'un autre agenda ne se changent que dans le plugin Agenda

## Bon à savoir

- Un événement qui va de 00:00 à 23:59 est affiché comme un événement sur toute la journée
- Une modification faite dans Jeedom apparaît à l'ouverture de la page ou, sur une page de widgets, au bout de 15 minutes au plus
- Sans connexion, le widget montre les derniers événements reçus
- Dans la voiture et dans les contrôles d'appareils Android, le widget donne l'événement en cours, ou le prochain
- La **Création automatique** ne propose pas ce type
