---
title: Historique
keywords: ["courbe", "graphique", "historique d'une commande"]
---

L'**historique** montre l'évolution d'une valeur dans le temps : température, consommation, ouverture d'une porte...

<Figures>
  <Figure src="/img/app/pageHistory.png" alt="Le graphique" width="300px">Le graphique</Figure>
  <Figure src="/img/app/pageHistoryTable.png" alt="La table des valeurs" width="300px">La table des valeurs</Figure>
</Figures>

Il s'affiche en bas de la [page de détails](/docs/documentation/app/pages/details) d'un widget. Il s'ouvre aussi en touchant une valeur de cette page, ou un événement de la [Timeline](/docs/documentation/app/pages/timeline).

:::info
La commande doit être **historisée** dans Jeedom, dans sa configuration avancée.
:::

## Choisir la période

- **30min**, **H**, **J**, **S** et **M** affichent la dernière demi-heure, heure, journée, semaine ou le dernier mois. **Tous** montre toute la période chargée.
- Les deux dates permettent de choisir un début et une fin.

La période affichée à l'ouverture se choisit dans `Préférences` → `Historique`.

## Lire les valeurs

- **Graphique** : écartez deux doigts pour zoomer (molette de la souris sur ordinateur). Glissez le doigt sur la courbe pour lire une valeur.
- **Plein écran** : le bouton en haut à droite du graphique l'agrandit.
- **Statistiques** : la moyenne, le minimum et le maximum de la période affichée. La flèche indique la tendance, à la hausse ou à la baisse.
- **Table** : la liste des valeurs avec leur date.

:::tip
Pour garder un graphique visible sur une page, ou comparer plusieurs courbes, utilisez les widgets [Historique](/docs/documentation/widgets/types/history) et [Groupe d'historiques](/docs/documentation/widgets/types/group-history).
:::
