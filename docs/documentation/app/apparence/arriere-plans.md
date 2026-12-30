---
title: Choisir un arrière-plan
description: "L'outil qui règle le fond de l'application, d'un menu, d'un groupe ou d'un widget."
---

Le même outil sert partout où l'on choisit un fond : [fond d'écran](./fond-ecran.md), [menus](../mise-en-page/menus.md), [groupes](../mise-en-page/contenu.md#groupes) et [widgets](/docs/documentation/widgets/apparence#personnaliser).

Choisissez d'abord le **type** : aucun, image ou couleurs. L'aperçu montre le résultat. Validez avec le **✓** de la barre du haut.

## Aucun {#aucun}

L'élément garde le fond prévu par l'application : couleur du thème, fond de la page ou couleur du widget, selon l'endroit.

## Image {#image}

<Figures>
  <Figure src="/img/app/backgroundPicker1.png" alt="Choix d'une image" width="380px" />
</Figures>

<Options>
<Option name="Image">

Une image de la bibliothèque, ou l'une des vôtres.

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
  <Figure src="/img/app/backgroundPicker4.png" alt="Les réglages de transparence et de rotation" width="230px">Transparence et rotation</Figure>
  <Figure src="/img/app/backgroundPicker5.png" alt="Des bandes inclinées" width="230px">Des bandes de couleur</Figure>
</Figures>

<Options>
<Option name="Liste des couleurs">

- **+** ajoute une couleur ; touchez une ligne pour la changer ;
- le **curseur** règle la place de la couleur dans l'arrière-plan ;
- la **poignée**, à droite, change l'ordre ;
- **glissez** une ligne sur le côté pour la supprimer.

</Option>
<Option name="Dégradé ou bandes">

Le bouton <img src="https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/gradient/default/48px.svg" width="20" zoom="false" alt="dégradé" /> passe d'un dégradé, où les couleurs se fondent l'une dans l'autre, à des bandes de couleur unie.

</Option>
<Option name="Transparence">

L'opacité de l'ensemble.

</Option>
<Option name="Rotation">

Incline le dégradé ou les bandes : un angle en degrés, et un centre en pourcentage de la largeur et de la hauteur. Il faut au moins deux couleurs.

</Option>
</Options>

## Transparence selon une commande

Pour l'image comme pour les couleurs, **Utiliser une commande** donne à la transparence la valeur d'une commande info de Jeedom. Le fond peut ainsi devenir plus ou moins visible selon une luminosité ou un niveau de batterie.

## Favoris {#favoris}

Les favoris permettent de réutiliser un arrière-plan ailleurs dans l'application.

<Figures>
  <Figure src="/img/app/backgroundPicker2.png" alt="Liste des arrière-plans favoris" width="380px" />
</Figures>

- <img src="https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/heart_plus/default/48px.svg" width="20" zoom="false" alt="cœur avec un plus" /> ajoute l'arrière-plan actuel aux favoris.
- <img src="https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/favorite/default/48px.svg" width="20" zoom="false" alt="cœur" /> ouvre la liste. Touchez un favori, puis **OK** pour l'utiliser ou **Supprimer** pour le retirer.
