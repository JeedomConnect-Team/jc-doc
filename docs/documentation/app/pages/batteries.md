---
title: Batteries
keywords: ["pile", "piles", "batterie faible", "niveau de batterie"]
---

La page **Batteries** montre le niveau de tous les équipements sur pile de Jeedom, les plus urgents d'abord.

<Figures>
  <Figure src="/img/app/pageBatteries.png" alt="La page Batteries" width="300px">La page Batteries</Figure>
  <Figure src="/img/app/pageBattery.png" alt="Le détail d'une batterie" width="300px">Le détail d'une batterie</Figure>
</Figures>

## Repérer les piles à changer

La carte du haut indique combien de batteries sont à surveiller et laquelle est la plus basse. Chaque équipement est rempli selon son niveau, avec la couleur de son état :

- **Critique** (rouge) : à changer ;
- **Faible** (orange) : à prévoir ;
- **Correcte** (vert).

Touchez `Critiques`, `Faibles` ou `Correctes` pour n'afficher que celles-là. Le bouton de tri de la barre du haut inverse l'ordre à l'intérieur de chaque niveau.

:::info D'où viennent ces niveaux ?
Ils suivent les seuils définis dans Jeedom : ceux de l'équipement, ou à défaut les seuils généraux. Un équipement à 30 % peut donc être « Faible » chez vous et « Correct » chez un autre.
:::

## Le détail d'une batterie

Touchez une batterie pour voir sa pièce, son type de pile, la date de son remplacement et sa dernière mise à jour.

Après avoir changé une pile, un administrateur peut toucher **Pile remplacée** et glisser le curseur : la date est enregistrée dans Jeedom. Le pourcentage, lui, change quand l'équipement envoie sa nouvelle valeur.

## Changer l'image d'un équipement

L'image affichée pour chaque équipement se choisit dans l'assistant du plugin, à l'onglet [Batteries](/docs/documentation/plugin/equipment/deviceConfig#batteries).
