---
title: Choisir un arrière-plan
description: "L'outil qui règle le fond de l'application, d'un menu, d'un groupe ou d'un widget."
---

Le même outil sert partout où l'on choisit un fond : [fond d'écran](./fond-ecran.md), [menus](../mise-en-page/menus.md), [groupes](../mise-en-page/contenu.md#groupes) et [widgets](/docs/documentation/widgets/apparence#personnaliser).

Choisissez d'abord le **type** : aucun, image ou couleurs. L'aperçu, aux proportions de l'élément, montre le résultat et reste visible pendant que vous réglez la suite. Vous pouvez essayer un autre type sans perdre vos réglages tant que la page est ouverte. Validez avec le **✓** de la barre du haut.

Sur un écran large, comme un ordinateur ou une tablette, l'aperçu et les [favoris](#favoris) sont à gauche, les réglages à droite.

<Figures>
  <Figure src="/img/app/backgroundPicker6.png" alt="La page sur un écran large, en deux colonnes" width="720px" />
</Figures>

## Aucun {#aucun}

L'élément garde le fond prévu par l'application : couleur du thème, fond de la page ou couleur du widget, selon l'endroit.

## Image {#image}

<Figures>
  <Figure src="/img/app/backgroundPicker1.png" alt="Choix d'une image" width="380px" />
</Figures>

<Options>
<Option name="Image">

Touchez **Choisir une image** : une image de la bibliothèque, ou l'une des vôtres.

</Option>
<Option name="Mode de redimensionnement" id="mode-de-redimensionnement">

Ce qu'il faut faire quand l'image n'a pas la forme de l'élément :

| Mode | Résultat |
|---|---|
| **Couvert** | L'image remplit tout ; ce qui dépasse est coupé. C'est le plus courant pour un fond d'écran |
| **Contenu** | L'image est visible en entier ; il peut rester du vide autour |
| **Étire** | L'image remplit tout sans être coupée, mais elle peut être déformée |
| **Centre** | L'image garde sa taille, au milieu |

</Option>
<Option name="Transparence">

L'opacité de l'image.

</Option>
</Options>

## Couleurs {#couleurs}

<Figures>
  <Figure src="/img/app/backgroundPicker3.png" alt="Un dégradé de trois couleurs" width="230px">Un dégradé de trois couleurs</Figure>
  <Figure src="/img/app/backgroundPicker5.png" alt="Des bandes de couleur inclinées" width="230px">Des bandes de couleur</Figure>
  <Figure src="/img/app/backgroundPicker4.png" alt="Les réglages de direction et de transparence" width="230px">Direction et transparence</Figure>
</Figures>

<Options>
<Option name="Fondu ou bandes">

**Fondu** mélange les couleurs l'une dans l'autre. **Bandes** les garde unies, côte à côte. Passer de l'un à l'autre répartit les couleurs également.

</Option>
<Option name="Barre des couleurs">

Elle montre vos couleurs dans l'ordre, avec des poignées à faire glisser :

- en **Fondu**, chaque rond est une couleur : glissez-le pour la déplacer, touchez-le pour la changer ;
- en **Bandes**, chaque poignée est la limite entre deux couleurs : glissez-la pour changer leur taille. Touchez une bande pour changer sa couleur.

</Option>
<Option name="Liste des couleurs">

À droite de chaque couleur, sa place, ou la part occupée par sa bande.

- **Ajouter une couleur** en ajoute une à la fin et répartit de nouveau les couleurs ;
- touchez une ligne pour changer sa couleur ;
- la **poignée**, à droite, change l'ordre ;
- **glissez** une ligne sur le côté pour la supprimer.

</Option>
<Option name="Direction" id="direction">

Le sens du dégradé ou des bandes, quand il y a au moins deux couleurs. Touchez l'une des huit flèches, ou réglez l'angle exact avec le curseur. Sans choix de votre part, les couleurs vont de haut en bas.

**Centre** déplace ensuite le point autour duquel les couleurs tournent, en pourcentage de la largeur et de la hauteur. <img src="https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/restart_alt/default/48px.svg" width="20" zoom="false" alt="flèche de retour" /> revient au sens de départ.

Cette carte n'apparaît pas pour les éléments qui n'ont pas besoin d'angle, comme la barre d'un curseur.

</Option>
<Option name="Transparence">

L'opacité de l'ensemble.

</Option>
</Options>

## Transparence selon une commande

Pour l'image comme pour les couleurs, **Utiliser une commande** donne à la transparence la valeur d'une commande info de Jeedom. Le fond peut ainsi devenir plus ou moins visible selon une luminosité ou un niveau de batterie.

## Favoris {#favoris}

Les favoris permettent de réutiliser un arrière-plan ailleurs dans l'application. Ils sont affichés sur la page, quel que soit le type choisi.

<Figures>
  <Figure src="/img/app/backgroundPicker2.png" alt="Les arrière-plans favoris, celui de la page est entouré" width="380px" />
</Figures>

- **Touchez un favori** pour l'utiliser. Vous pouvez ensuite le modifier : le favori, lui, ne change pas.
- <img src="https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/heart_plus/default/48px.svg" width="20" zoom="false" alt="cœur avec un plus" /> ajoute l'arrière-plan actuel aux favoris.
- <img src="https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/favorite/default/48px.svg" width="20" zoom="false" alt="cœur plein" /> indique qu'il en fait déjà partie, et le favori est entouré. Touchez ce cœur pour le retirer ; **Annuler** le remet.
