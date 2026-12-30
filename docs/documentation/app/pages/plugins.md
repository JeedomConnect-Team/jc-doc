---
title: Plugins
---

La page **Plugins** liste les plugins installés dans Jeedom, avec leurs mises à jour en premier.

<Figures>
  <Figure src="/img/app/pagePlugins.png" alt="La page Plugins" width="300px">La page Plugins</Figure>
  <Figure src="/img/app/pagePlugin.png" alt="Le détail d'un plugin" width="300px">Le détail d'un plugin</Figure>
</Figures>

## Le résumé

La carte du haut indique combien de mises à jour sont disponibles et combien de plugins sont installés. Touchez `mises à jour`, `en bêta` ou `désactivés` pour n'afficher que ces plugins.

## Mettre à jour

Les mises à jour sont réservées aux administrateurs.

- **Un seul plugin** : touchez le bouton de téléchargement de sa carte, puis glissez le curseur.
- **Tous les plugins** : touchez **Tout mettre à jour** dans la carte du haut, puis glissez le curseur. Le bouton apparaît quand il y a au moins deux plugins à mettre à jour.

Une mise à jour peut prendre plusieurs minutes. Vous pouvez quitter la page pendant ce temps : la carte du plugin affiche « Mise à jour en cours... » jusqu'à la fin.

Si une mise à jour échoue, le plugin s'affiche en rouge. Touchez-le pour lire la raison donnée par Jeedom.

:::caution À faire depuis Jeedom
La mise à jour de Jeedom lui-même (**Jeedom Core**) et celle des plugins dont les mises à jour sont bloquées sont signalées ici, mais se font depuis l'interface de Jeedom.
:::

## Le détail d'un plugin

Touchez un plugin pour voir :

- sa version installée et la version disponible ;
- son type (stable, bêta...) et son état ;
- des boutons vers sa **documentation**, son **changelog** et ses [logs](/docs/documentation/app/pages/logs).
