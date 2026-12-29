---
title: Timeline
sidebar_position: 5
---

La page **Timeline** raconte ce qui s'est passé dans la maison, jour par jour : une porte ouverte, une lampe allumée, un scénario lancé.

<img src="../../../../img/app/pageTimeline.png" width="300" /> <img src="../../../../img/app/pageTimelineItem.png" width="300" />

## Mettre la timeline en place

1. **Dans le plugin**, cochez **Accès à la timeline** dans les [paramètres de l'équipement](/docs/documentation/plugin/equipment/add-equipment#la-partie-paramètres).
2. **Dans Jeedom**, activez la timeline dans la configuration de chaque commande ou scénario à suivre. C'est aussi là que vous choisissez son dossier.

Seuls les commandes et les scénarios choisis à l'étape 2 apparaissent.

## Lire la page

- La carte du haut montre l'activité des dernières 24 heures, heure par heure.
- Si une commande est utilisée par un de vos widgets, l'événement prend son icône et son état en toutes lettres : `Ouvert` plutôt que `1`. Sinon, la valeur envoyée par Jeedom est affichée telle quelle.
- `× 9` sous une valeur : 9 événements de suite de la même commande ou du même scénario, regroupés sur une ligne qui montre le plus récent.

Touchez `Infos`, `Actions` ou `Scénarios`, ou le nom d'un dossier, pour n'afficher que ces événements.

## Le détail d'un événement

Touchez un événement pour revoir tout ce que la timeline garde de cette commande ou de ce scénario. Des boutons ouvrent :

- son **widget** ;
- son [historique](/docs/documentation/app/pages/history), si la commande est historisée ;
- les [logs](/docs/documentation/app/pages/logs) du scénario, pour un administrateur.
