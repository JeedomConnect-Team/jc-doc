---
title: Options des widgets
sidebar_position: 5
---

<img src="../../../../../img/app/widgetOptions1.png"  width="400" />

Ces paramètres se trouvent dans **Préférences → Options des widgets**. Ils sont propres au téléphone (ou à la tablette) et s'appliquent à tous les widgets affichés.

## Apparence

### Centrer widgets

Place au milieu de l'écran les widgets d'une ligne incomplète, au lieu de les aligner à gauche. Par exemple, avec trois vignettes par ligne, deux vignettes seules sur la dernière ligne sont centrées. Option désactivée par défaut.

- **Pages de menu, pages des pièces, page Batteries et page Scénarios (style Dynamique)** : chaque ligne incomplète est centrée.
- **Groupes, et widgets Favoris et Résumé en « Affichage bloc »** : les éléments sont répartis à intervalles réguliers sur la largeur.

Les lignes déjà pleines ne changent pas, notamment en liste avec une seule carte par ligne. L'option n'a pas d'effet avec la grille avancée, où vous placez vous-même les widgets, et elle ne centre pas le contenu des widgets (titre, icône, état). En style Dynamique, l'option [Centrer le contenu](/docs/documentation/app/preferences/interface/widgetStyle#personnaliser) d'un widget centre ce qui est affiché sous son titre.

### Cartes par ligne (portrait) / Cartes par ligne (paysage)

Nombre de widgets affichés en **carte** (vue « widget ») côte à côte sur une ligne, réglé séparément pour l'écran en portrait et en paysage. Les vignettes ne sont pas concernées : il y en a toujours autant que la largeur de l'écran le permet.

<img src="../../../../../img/app/widgetOptions3.png"  width="400" />

- **Automatique** (par défaut) : jusqu'à 2 cartes par ligne, seulement si chaque carte garde une largeur suffisante. Sur un téléphone en portrait, cela donne une carte par ligne ; en paysage ou sur une tablette, deux.
- **1 à 4 cartes** : ce nombre de cartes par ligne, quelle que soit la largeur de l'écran. Par exemple, 2 cartes en portrait sur un téléphone donne une page plus dense, mais des cartes plus étroites : les titres longs et les valeurs des capteurs peuvent être raccourcis.

Le même téléphone en portrait, affichage en liste, avec « Automatique » (à gauche) et « 2 cartes » (à droite) :

<img src="../../../../../img/app/cardsPerRowAuto.png"  width="300" /> <img src="../../../../../img/app/cardsPerRow2.png"  width="300" />

Le réglage s'applique aux pages, aux pages des pièces et aux groupes. Avec la grille avancée, il ne donne que la largeur d'une carte au moment où elle est placée (ou après une réinitialisation de la grille) : une carte déjà placée garde la taille que vous lui avez donnée.

:::note
Ces deux réglages remplacent « Nombre max vignettes par colonne » depuis la version 1.31.3. Si vous l'aviez réglé sur 1, les deux nouveaux réglages sont à 1 carte. Sur 3, le paysage est à 3 cartes et le portrait en automatique.
:::

### Transparence des widgets

Opacité du fond des widgets, de 0 % (fond invisible) à 100 %.

### Elevation des widgets

Hauteur de l'ombre portée sous les widgets, de 0 (pas d'ombre) à 13.

### Couleur des titres / des sous-titres / des statuts

Couleur par défaut des titres, sous-titres et statuts des widgets. Une couleur différente peut être choisie pour le mode clair et le mode sombre : le réglage modifié est celui du mode actuellement affiché.

## Contenu

<img src="../../../../../img/app/widgetOptions2.png"  width="400" />

### Style des widgets

Style des widgets en mode vignette (Style 1 ou Style 2). Cette option n'est affichée qu'avec le style Classique ([Apparence des widgets](/docs/documentation/app/preferences/interface/widgetStyle)).

### Taille des boutons

Taille des boutons affichés dans les widgets (petit, moyen ou grand).

### Arrondis des boutons

Arrondi des angles des boutons des widgets, de 0 (angles droits) à 20.

## Pastilles

### Couleur par défaut

Couleur par défaut des pastilles affichées sur les widgets.
