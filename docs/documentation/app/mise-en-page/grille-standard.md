---
title: Grille standard
description: "Comment l'application range les éléments : cartes, vignettes, nombre par ligne, pleine largeur."
keywords: ["nombre de colonnes", "vignette", "carte", "taille des widgets"]
---

Avec la grille standard, l'application range les éléments **ligne par ligne, dans l'ordre de la liste**. Vous choisissez l'ordre et la taille générale, elle s'occupe du reste et s'adapte à l'écran.

## Cartes ou vignettes {#cartes-ou-vignettes}

Le bouton **Affichage** de la barre du haut passe toutes les pages des cartes aux vignettes, et inversement.

<Figures>
  <Figure src="/img/app/grids/standard-phone.webp" alt="Une page en cartes" width="290px">**Cartes** : plus de détails et de commandes</Figure>
  <Figure src="/img/app/grids/standard-tiles.webp" alt="La même page en vignettes" width="290px">**Vignettes** : plus d'éléments à l'écran</Figure>
</Figures>

Vous ne voyez pas ce bouton ? Ajoutez-le dans `Préférences` → [Barre du haut](../apparence/barre-du-haut.md#boutons-de-la-barre-du-haut).

## Combien par ligne ? {#nombre-par-ligne}

- **Vignettes** : autant que la largeur le permet. Trois sur un téléphone, bien plus sur une tablette.
- **Cartes** : une sur un téléphone, deux sur une tablette ou en paysage, jusqu'à quatre dans une grande fenêtre d'ordinateur.

<Figures>
  <Figure src="/img/app/grids/standard-tablet.webp" alt="Une page en cartes sur une tablette" width="760px">Sur une tablette, deux cartes par ligne</Figure>
</Figures>

Pour imposer un nombre de cartes, de 1 à 4, utilisez `Préférences` → `Options des widgets` → [Cartes par ligne](../apparence/widgets.md#cartes-par-ligne). Il se règle séparément en portrait et en paysage.

## Changer l'ordre {#ordre}

- **Dans la liste** : appui long sur le menu de la page → **Gérer le contenu**, puis faites glisser les lignes par leur poignée et enregistrez.
- **Sur la page** : appui long sur un widget → **Déplacer ce widget**, puis appui long sur le widget devant lequel le mettre.

## Donner une autre taille à un widget {#taille}

L'option **[Affichage forcé](/docs/documentation/widgets/reglages#affichage-force)** d'un widget lui donne toujours la même forme, quel que soit l'affichage de la page :

| Affichage forcé | Résultat dans la grille |
|---|---|
| **Vignette** ou **Carte** | Toujours une vignette, ou toujours une carte |
| **Pleine largeur** | Une carte sur toute la ligne |
| **Grand widget** | Toutes les commandes du widget, sur la page |
| **Détail** | Le widget seul sur sa page, en entier |

<Figures>
  <Figure src="/img/app/grids/standard-wide.webp" alt="Un widget Énergie en pleine largeur au-dessus de cartes" width="760px">Un widget en **Pleine largeur** au milieu des cartes</Figure>
</Figures>

## Mettre la page en forme {#mise-en-forme}

- Un **[groupe](./contenu.md#groupes)** rassemble des éléments sous un titre et peut être fermé. À l'intérieur, les vignettes restent à trois par ligne au moins et les cartes à une par ligne.
- Un composant **[Séparateur](/docs/documentation/widgets/composants)** ou **Texte** découpe la page en parties. Le séparateur occupe toujours une ligne entière.
- **[Centrer widgets](../apparence/widgets.md#centrer-widgets)** place au milieu les widgets d'une ligne incomplète.

Il vous faut plus de liberté ? Passez cette page en [grille avancée](./grille-avancee.md).
