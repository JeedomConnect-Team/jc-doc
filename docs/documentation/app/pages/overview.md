---
title: Les pages toutes faites
sidebar_label: Vue d'ensemble
pagination_label: Les pages toutes faites
description: "Notifications, pièces, scénarios, batteries, santé... : les pages qui n'ont besoin d'aucun widget."
---

En plus de vos menus, l'application a des pages toutes faites, qui n'ont besoin d'aucun widget. Elles s'ouvrent depuis le [menu principal](/docs/documentation/app/interface#menu-principal).

<Figures>
  <Figure src="/img/app/mainMenu.png" alt="Le menu principal" width="300px" />
</Figures>

| Page | À quoi elle sert | Condition |
|---|---|---|
| [Notifications](/docs/documentation/app/pages/notifications) | Relire les notifications reçues et répondre aux questions de Jeedom | |
| [Pièces](/docs/documentation/app/pages/rooms) | Retrouver vos widgets pièce par pièce, tout éteindre ou tout fermer dans une pièce | |
| [Scénarios](/docs/documentation/app/pages/scenarios) | Lancer, arrêter ou désactiver les scénarios | **Accès scénarios** |
| [Programmations](/docs/documentation/integration/programmation) | Exécuter une action à une heure choisie, ou quand un équipement change | **Accès Programmations** |
| [Timeline](/docs/documentation/app/pages/timeline) | Voir ce qui s'est passé dans la maison | **Accès à la timeline** |
| [Batteries](/docs/documentation/app/pages/batteries) | Repérer les piles à changer | |
| [Santé](/docs/documentation/app/pages/health) | Vérifier que Jeedom et ses plugins fonctionnent | |
| [Plugins](/docs/documentation/app/pages/plugins) | Mettre à jour les plugins | |
| [Messages](/docs/documentation/app/pages/messages) | Lire le centre de messages de Jeedom | |
| [Interface web](/docs/documentation/app/pages/webInterface) | Ouvrir Jeedom dans l'application | **Accès Interface web** |
| [Lanceur d'applications](/docs/documentation/app/pages/appLauncher) | Ouvrir les applications de l'appareil | Bouton de la barre du haut seulement |

Les accès de la dernière colonne s'activent dans le plugin, dans les [paramètres de l'équipement](/docs/documentation/plugin/equipment/add-equipment#la-partie-paramètres). Sans eux, la page n'est pas dans le menu.

Trois autres pages s'ouvrent depuis les précédentes ou depuis un widget : la [page de détails](/docs/documentation/app/pages/details) d'un widget, son [historique](/docs/documentation/app/pages/history) et les [logs](/docs/documentation/app/pages/logs).

## Ouvrir une page plus vite

- **Barre du haut** : ajoutez un bouton pour les pages que vous utilisez souvent, dans `Préférences` → [Barre du haut](/docs/documentation/app/apparence/barre-du-haut#boutons-de-la-barre-du-haut).
- **Raccourcis** : certaines pages s'ouvrent aussi depuis un [raccourci](/docs/documentation/app/preferences/shortcuts) ou depuis une [notification](/docs/documentation/integration/notifications#les-options-disponibles).

## Les pastilles

Un nombre sur l'icône d'une page, dans le menu et dans la barre du haut, signale qu'il y a quelque chose à y voir :

| Page | Nombre affiché |
|---|---|
| **Notifications** | Notifications non lues |
| **Batteries** | Batteries critiques, ou à défaut batteries faibles (en orange) |
| **Santé** | Tests de Jeedom en échec |
| **Plugins** | Mises à jour disponibles |
| **Messages** | Messages présents dans Jeedom (en orange) |

## Ce que ces pages ont en commun

- **Actualiser** : tirez la page vers le bas. Sur ordinateur, utilisez le bouton de la barre du haut ou la touche `F5` (`⌘R` sur Mac).
- **Filtrer** : sur les pages qui commencent par une carte de résumé, touchez une pastille de cette carte pour n'afficher que ces éléments. Touchez-la à nouveau pour tout revoir.
- **Cartes ou vignettes** : dans Pièces, Scénarios et Batteries, le bouton d'affichage de la barre du haut passe des cartes, sur toute la largeur, à des vignettes plus petites.
- **Supprimer** : dans Notifications, Programmations et Messages, glissez une ligne vers la gauche ou vers la droite. Vous avez quelques secondes pour annuler.
- **Confirmer** : les actions importantes, comme tout supprimer ou mettre à jour un plugin, demandent de glisser un curseur jusqu'au bout.

:::info Profil administrateur
Supprimer un message, mettre à jour un plugin, redémarrer un démon, désactiver un scénario ou enregistrer un changement de pile est réservé aux utilisateurs Jeedom qui ont le profil administrateur. Pour les autres, les pages sont en lecture seule.
:::
