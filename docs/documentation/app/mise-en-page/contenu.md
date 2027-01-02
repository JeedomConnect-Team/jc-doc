---
title: Le contenu d'une page
description: "Ajouter des widgets, des composants et des groupes à une page, les ranger et les déplacer."
keywords: ["ajouter un widget", "déplacer un widget", "supprimer un widget", "retirer", "groupe de widgets"]
---

Une page contient trois sortes d'éléments :

- des **[widgets](/docs/documentation/widgets)** : vos lampes, vos volets, vos capteurs... ;
- des **[composants](/docs/documentation/widgets/composants)** : un texte, une image, un bouton, un séparateur... ;
- des **[groupes](#groupes)** : des blocs dépliables, qui contiennent d'autres éléments.

## Ajouter des éléments {#ajouter}

<Steps>

1. Faites un **appui long sur le menu** de la page, puis choisissez **Gérer le contenu**.
2. Touchez **Widgets**, **Composants** ou **Groupe**. Pour les widgets et les composants, cochez ceux à ajouter ; vous pouvez aussi en créer un nouveau.
3. Validez avec ✓ : les éléments sont aussitôt ajoutés à la page.

</Steps>

<Figures>
  <Figure src="/img/app/grids/menuContent.webp" alt="Appui long sur le menu de la page" width="300px">L'appui long sur le menu</Figure>
  <Figure src="/img/app/grids/elements.webp" alt="La liste des éléments de la page" width="300px">Les éléments de la page</Figure>
</Figures>

D'autres chemins mènent au même écran :

- le bouton **Ajouter des éléments**, sur une page vide ;
- `Préférences` → `Menus et widgets` → **Gestion des menus** : ouvrez le menu, puis touchez **Eléments** ;
- en [grille avancée](./grille-avancee.md), l'appui long sur le fond de la page, puis **Gérer les éléments**.

Avec plusieurs Jeedom, une page peut aussi contenir des [widgets d'un autre Jeedom](../multiJeedom.md#ajouter-un-widget-dun-autre-jeedom).

## Utiliser la liste {#listes}

<Figures>
  <Figure src="/img/app/grids/elementMenu.webp" alt="Les actions possibles sur un élément de la page" width="300px">Le bouton ⋮ d'un élément</Figure>
</Figures>

| Geste | Effet |
|---|---|
| **Toucher** un élément | Ouvre ses réglages, communs à tous vos appareils |
| **Palette** | [Personnalise](/docs/documentation/widgets/apparence#personnaliser) le widget ou le composant, **sur cet appareil seulement**. Elle est pleine quand c'est déjà fait |
| **⋮**, ou appui long | **Editer**, **Personnaliser**, **Déplacer vers...** une autre page ou un groupe, **Retirer** |
| **Poignée**, à droite | Change l'ordre |
| **Glisser** sur le côté | Retire l'élément de la page. Un bandeau permet d'annuler pendant quelques secondes |

Au-delà de dix éléments, un champ permet d'en **rechercher** un par son nom, sa pièce ou son type.

Avec la [grille avancée](./grille-avancee.md), l'ordre ne compte pas : la poignée disparaît, et le verrou et la profondeur de chaque élément s'affichent sous son nom.

Après un changement d'ordre ou un retrait, touchez **Enregistrer**, en bas de l'écran.

Retirer un widget d'une page ne le supprime pas : il reste dans le plugin, et sur vos autres pages.

## Déplacer un élément {#deplacer}

Pour changer un widget de place sans ouvrir la liste :

<Steps>

1. Faites un **appui long** sur le widget, puis choisissez **Déplacer ce widget**.
2. Faites un **appui long sur sa destination** : un autre widget (il se place juste avant), un groupe, ou le menu d'une autre page.

</Steps>

## Les groupes {#groupes}

Un groupe rassemble des éléments sous un titre. Toucher ce titre ouvre ou ferme le groupe : la page reste courte, et tout reste à portée de main.

Dans une [grille avancée](./grille-avancee.md#groupes), un groupe ne se replie pas : il reste toujours ouvert.

<Figures>
  <Figure src="/img/app/grids/group.webp" alt="Une page avec un groupe ouvert et un groupe fermé" width="300px">Un groupe ouvert, un autre fermé</Figure>
</Figures>

Un groupe se crée avec le bouton **Groupe** de la liste des éléments. Un **appui long sur son titre** permet ensuite de le modifier, de le déplacer, de le supprimer ou d'y ajouter des éléments.

<Options>
<Option name="Actif">

Affiche ou masque le groupe, sans rien supprimer.

</Option>
<Option name="Nom">

Le titre du groupe.

</Option>
<Option name="Développé par défaut">

Le groupe est ouvert quand la page s'affiche. Sinon, il est fermé. Sans effet dans une grille avancée.

</Option>
<Option name="Couleur du titre">

La couleur du texte du titre.

</Option>
<Option name="Fond d'écran, transparence de l'arrière-plan">

Le [fond](../apparence/arriere-plans.md) du groupe, et son opacité.

</Option>
</Options>

:::warning
**Supprimer ce groupe** retire aussi de la page les widgets qu'il contient. Pour les garder, déplacez-les d'abord.
:::

:::tip Un groupe ou un widget de groupe ?
Le groupe range des éléments. Pour **commander** plusieurs lampes ou volets d'un seul geste, utilisez un widget comme [Groupe lumières](/docs/documentation/widgets/types/group-light).
:::
