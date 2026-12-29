---
id: backgroundPicker
title: Sélecteur d'arrière-plan
sidebar_position: 1
---

## Favoris

<img src="../../../../img/app/backgroundPicker2.png"  width="400" />

Afin de partager facilement des arrière-plans à travers différents éléments de l'application, Jeedom Connect dispose d'un système de gestion de favoris.  
Le bouton <img src="https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/favorite/default/48px.svg" width="20" zoom="false" /> permet d'accéder aux favoris alors que <img src="https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/heart_plus/default/48px.svg" width="20" zoom="false" /> ajoute l'arrière-plan actuel à la liste.  
Touchez un favori pour le sélectionner, puis **OK** pour l'utiliser ou **Supprimer** pour le retirer de la liste.

## Aucun

L'arrière-plan sera calculé automatiquement en fonction du contexte.

## Image

<img src="../../../../img/app/backgroundPicker1.png"  width="400" />

### Image

Sélection de l'image à afficher.

### Mode de Redimensionnement

Méthode de redimensionnement de l'image dans sa vue parent.

- Contenu : Mise à l'échelle uniforme (respecte le ratio) de sorte que les dimensions (hauteur et largeur) sont inférieures ou égales à la dimension correspondante de la vue parent.
- Couvert : Mise à l'échelle uniforme (respecte le ratio) de sorte que les dimensions (hauteur et largeur) sont supérieures ou égales à la dimension correspondante de la vue parent.
- Etire : Mise à l'échelle de la hauteur et largeur indépendemment de sorte que les dimensions (hauteur et largeur) sont égales à la dimension correspondante de la vue parent. Ce mode peut modifier le ratio de l'image.
- Centre : N'applique pas de mise à l'échelle de l'image et la garde centrée dans la vue parent.

### Transparence

Détermine la transparence de l'arrière-plan.

## Couleurs

<img src="../../../../img/app/backgroundPicker3.png"  width="32%" />
<img src="../../../../img/app/backgroundPicker4.png"  width="32%" />
<img src="../../../../img/app/backgroundPicker5.png"  width="32%" />

### Couleurs

Liste des couleurs qui constituent l'arrière-plan :

- **+** ajoute une couleur, un appui sur une ligne permet de la choisir ;
- le curseur règle sa place dans l'arrière-plan ;
- la poignée à droite change l'ordre ;
- un glissement de la ligne sur le côté supprime la couleur.

### Dégradé ou bandes

Le bouton <img src="https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/gradient/default/48px.svg" width="20" zoom="false" /> permet de choisir entre un dégradé, où les couleurs se fondent l'une dans l'autre, et des bandes de couleur unie.

### Transparence

Détermine la transparence de l'arrière-plan.

### Rotation

Applique une rotation à l'arrière-plan. Il faut au moins deux couleurs.  
L'angle est exprimé en degrés et les coordonnées du centre en pourcentage de la vue parent.
