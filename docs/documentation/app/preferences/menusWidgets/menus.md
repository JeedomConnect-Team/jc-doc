---
title: Menus et pages
sidebar_position: 1
---

<img src="../../../../../img/app/prefMenusWidgets.png"  width="400" />

`Préférences` → `Menus et widgets` → **Gestion des menus** permet de créer les menus et de choisir le contenu des pages, directement depuis l'application. C'est l'équivalent de l'[assistant du plugin](/docs/documentation/plugin/equipment/deviceConfig) : les deux modifient la même configuration, celle de la session affichée.

:::tip Plus rapide : l'appui long
Un **appui long sur un menu** (du bas ou du haut) propose de l'éditer, de le supprimer, de gérer la liste des menus ou de gérer le contenu de sa page. Un **appui long sur un widget** permet de l'éditer, de le personnaliser, de le retirer ou de le déplacer. Ces gestes sont désactivés par [Verrouiller interface](/docs/documentation/app/preferences/security#verrouiller-interface).
:::

<img src="../../../../../img/app/menuPopover.png"  width="400" />

## Gérer les listes

<img src="../../../../../img/app/menuManager.png"  width="400" />

Les listes de menus et d'éléments fonctionnent toutes de la même façon :

- **+** : ajouter ;
- **appui** sur une ligne : ouvrir ses réglages ;
- **poignée** à droite : changer l'ordre ;
- **glissement** sur le côté : supprimer. Un bandeau permet d'annuler pendant quelques secondes ;
- **icône disquette** de la barre du haut : **enregistrer**. Sans elle, les changements sont perdus.

## Menus du bas

Les menus du bas sont les pages principales de l'application. Il en faut **au moins deux** pour que la barre apparaisse.

<img src="../../../../../img/app/menuEdit.png"  width="400" />

| Réglage | Effet |
|---|---|
| **Actif** | Affiche ou masque le menu |
| **Visible sous condition** | N'affiche le menu que si la condition est vraie (par exemple selon l'état d'une commande) |
| **Nom**, **Image** | Ce qui est affiché dans la barre. L'image est obligatoire |
| **Fond d'écran** | Fond propre à cette page, à la place du [fond général](/docs/documentation/app/preferences/interface/pref-background) |
| **Mode de grille** | Standard, Avancée, ou Automatique (suit le réglage général). Voir [Grille avancée](/docs/documentation/app/preferences/menusWidgets/advancedGrid) |
| **Pastille** | Condition qui affiche une pastille sur l'icône du menu : un simple point si elle est vraie, ou un nombre si son résultat est numérique. Les couleurs se choisissent |
| **Actions** | Commande ou scénario lancé quand vous glissez le doigt vers le haut ou vers le bas sur l'icône du menu, ou par un appui simple |

En haut de ses réglages, le bouton **Menus haut** ouvre les menus du haut de cette page. Si elle n'en a pas, le bouton **Eléments** ouvre son contenu.

## Menus du haut

Les menus du haut découpent une page en plusieurs onglets. Ils se créent depuis un menu du bas, ou seuls si vous n'utilisez pas de menu du bas. Là aussi, il en faut au moins deux pour les voir.

Leurs réglages : actif, visible sous condition, nom et mode de grille.

:::note
Une page contient soit des menus du haut, soit des éléments. En ajoutant un premier menu du haut à une page déjà remplie, l'application propose d'y déplacer ses widgets.
:::

## Contenu d'une page

L'écran **Eléments** liste ce qu'affiche la page. Trois boutons ajoutent :

- **Widgets** : des widgets existants, ou un nouveau. Vous pouvez aussi [ajouter un widget d'un autre Jeedom](/docs/documentation/app/multiJeedom#ajouter-un-widget-dun-autre-jeedom) ;
- **Composants** : textes, images, boutons, séparateurs... ;
- **Groupe** : un bloc dépliable qui contient d'autres éléments. Il a un nom, une couleur de titre, un fond, et peut être **développé par défaut**.

Retirer un élément de la page ne le supprime pas de Jeedom.
