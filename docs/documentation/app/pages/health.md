---
title: Santé
---

La page **Santé** répond à une question : est-ce que Jeedom et ses plugins fonctionnent bien ? Elle reprend les tests de la page `Santé` de Jeedom et montre d'abord ce qui ne va pas.

<Figures>
  <Figure src="/img/app/pageHealth.png" alt="La page Santé" width="300px">La page Santé</Figure>
  <Figure src="/img/app/pageHealth2.png" alt="La suite de la page Santé" width="300px">La suite de la page Santé</Figure>
</Figures>

## Le résumé

La carte du haut indique combien de points sont à vérifier, la version de Jeedom et la date de son démarrage. L'anneau montre la part des tests réussis (vert), à surveiller (orange) et en échec (rouge).

Ses pastilles servent de filtre :

- **Jeedom** ou **Plugins** n'affiche que cette partie ;
- **mises à jour** ouvre la page [Plugins](/docs/documentation/app/pages/plugins).

## Les parties de la page

| Partie | Contenu |
|---|---|
| **À vérifier** | Les tests de Jeedom en échec, avec le conseil de Jeedom quand il y en a un, et les plugins qui ont un problème : démon arrêté, dépendances manquantes, test en échec... |
| **Ressources** | L'espace disque, la mémoire et le swap encore **disponibles** : une barre presque vide est mauvais signe |
| **Plugins** | Les plugins qui fonctionnent, avec l'état de leur démon |
| **Jeedom** | Les autres tests de Jeedom : cron, scénarios, versions, charge... |

Si tout va bien, la partie **À vérifier** n'apparaît pas.

## Vérifier un plugin et son démon

Touchez un plugin pour voir l'état de son démon, son dernier lancement, ses dépendances, son port et le résultat de ses tests.

<Figures>
  <Figure src="/img/app/pageHealthPlugin.png" alt="Le détail d'un plugin" width="300px" />
</Figures>

Un administrateur peut agir sur le démon :

- **Démarrer**, quand il est arrêté. Le bouton est aussi sur la carte du plugin ;
- **Redémarrer**, quand il fonctionne ;
- **Arrêter**, seulement si sa gestion automatique est désactivée dans Jeedom. Sinon, Jeedom le relancerait aussitôt.

:::note
« Démon inutilisé » pour le plugin JeedomConnect est normal : son démon ne sert que si un équipement utilise le websocket.
:::
