---
title: Pièces
---

La page **Pièces** range vos widgets selon les pièces de Jeedom (ses objets), sans rien configurer. Glissez vers la gauche ou vers la droite pour passer d'une pièce à l'autre.

<Figures>
  <Figure src="/img/app/pageRooms.png" alt="Toutes les pièces" width="300px">Toutes les pièces</Figure>
  <Figure src="/img/app/pageRoom.png" alt="Une pièce" width="300px">Une pièce</Figure>
</Figures>

## Toute la maison

Le premier onglet montre le résumé global de Jeedom, puis une carte par pièce : température, humidité, lumières allumées, volets ouverts, mouvement... Touchez une carte pour ouvrir la pièce.

## Une pièce

- **La carte du haut** reprend la température, l'humidité et l'état de la pièce. Ces informations viennent du résumé de l'objet Jeedom. S'il n'en a pas, l'application les déduit de vos widgets.
- **Tout éteindre / Tout allumer** agit sur toutes les lumières de la pièce, **Tout fermer / Tout ouvrir** sur tous ses volets. Les prises et les portails ne sont jamais concernés. Si l'une des commandes demande une confirmation, un curseur à glisser remplace les boutons.
- **Les widgets** sont ensuite rangés par famille : éclairage, ouvrants, climat, prises et interrupteurs, sécurité...

En style [Classique](/docs/documentation/widgets/apparence), le premier onglet ne montre que les résumés de Jeedom, et les widgets d'une pièce ne sont pas rangés par famille.

## Choisir les pièces et les résumés

`Préférences` → `Pièces et résumés` permet de masquer des pièces ou des résumés et de changer leur ordre.

:::tip
Un widget est dans la mauvaise pièce, ou n'apparaît nulle part ? Vérifiez la pièce choisie pour ce widget dans le plugin.
:::
