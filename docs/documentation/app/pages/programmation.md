---
title: Programmations
slug: /documentation/integration/programmation
keywords: ["planifier", "cron", "heure", "programmer une action", "réveil"]
---

Une **programmation** exécute une ou plusieurs actions à l'heure de votre choix, ou quand un équipement change d'état. Elle se crée directement dans l'application, sans passer par un scénario Jeedom.

Quelques exemples :

- ouvrir les volets à 7 h, du lundi au vendredi ;
- rallumer le chauffage dimanche à 18 h 30, avant un retour de week-end ;
- recevoir une notification quand la porte d'entrée s'ouvre.

<Figures>
  <Figure src="/img/app/pageAutomations.png" alt="La liste des programmations" width="300px" />
</Figures>

:::info
Cette page demande l'option **Accès Programmations** dans les [paramètres de l'équipement](/docs/documentation/plugin/equipment/reglages#acces).
:::

## Bon à savoir

- **Jeedom s'occupe de tout.** Une programmation enregistrée s'exécute même si le téléphone est éteint ou hors ligne.
- **Chaque équipement a les siennes.** Les programmations d'un téléphone n'apparaissent pas sur un autre.
- **Pour une logique plus complexe** (conditions multiples, attentes, répétitions), créez un scénario dans Jeedom, puis lancez-le depuis une programmation.

## La liste

La carte du haut indique combien de programmations sont actives et quelle est la prochaine. Touchez une de ses pastilles pour n'afficher qu'un groupe.

| Groupe | Contenu |
|---|---|
| **À venir** | Celles qui ont une heure, la prochaine en premier |
| **Sur événement** | Celles qui attendent un changement d'état |
| **Date passée** | Celles dont la date est passée et que vous avez choisi de conserver |
| **Désactivées** | Celles qui sont en pause |

- **Modifier** : touchez une programmation.
- **Mettre en pause** : utilisez son interrupteur.
- **Supprimer** : glissez-la vers la gauche ou vers la droite. Vous avez quelques secondes pour annuler. La corbeille de la barre du haut les supprime toutes, après un curseur à glisser.

## Créer une programmation

Touchez **+** dans la barre du haut. Donnez-lui un nom si vous le souhaitez : sans nom, la liste affiche ses actions.

### Quand : à une heure

<Figures>
  <Figure src="/img/app/pageAutomationTime.png" alt="Une programmation à une heure" width="300px" />
</Figures>

Choisissez **À une heure**, puis la répétition :

| Répéter | À choisir ensuite |
|---|---|
| **Une seule fois** | La date et l'heure |
| **Toutes les minutes**, **toutes les 5, 10, 15 ou 30 minutes** | Rien |
| **Toutes les heures** | La minute |
| **Tous les jours** | L'heure, ou plusieurs heures |
| **Toutes les semaines** | Les jours et l'heure |
| **Tous les mois** | Le jour du mois et l'heure |
| **Tous les ans** | Le jour, le mois et l'heure |
| **Personnalisé** | Une expression cron |

Une phrase résume votre choix et donne la date de la prochaine exécution : c'est le moyen le plus simple de vérifier que tout est bon. **Expression cron** montre l'expression correspondante, que vous pouvez aussi modifier à la main.

:::tip Une date qui change à chaque fois
Une programmation à exécuter une seule fois est supprimée ensuite. Activez **Conserver après exécution** pour la garder : il suffira de changer sa date la prochaine fois. Pratique pour relancer le chauffage au retour de week-end.
:::

### Quand : sur événement

<Figures>
  <Figure src="/img/app/pageAutomationEvent.png" alt="Une programmation sur événement" width="300px" />
</Figures>

Choisissez **Sur événement**, puis la commande à surveiller avec le bouton à droite du champ **Condition**.

- Sans condition, les actions s'exécutent à chaque changement de la commande.
- Ajoutez une condition après le nom de la commande pour être plus précis : `== 1`, `> 20`...
- **Une seule fois** supprime la programmation après le premier déclenchement.

### Faire

Touchez **Ajouter une action**, autant de fois que nécessaire. Les actions sont exécutées dans l'ordre de la liste ; la poignée à droite d'une ligne le change. Une action peut être :

- une **commande** : lumière, volet, chauffage... ;
- un **scénario**, avec des tags si besoin ;
- **Me notifier**, pour recevoir une notification sur cet appareil.

:::note
Le texte de **Me notifier** ne se personnalise pas. Pour choisir le titre, l'icône ou le son, ajoutez plutôt comme action une commande de [notification](/docs/documentation/integration/notifications) de votre équipement.
:::

## Programmer depuis un widget

C'est le plus rapide pour une action simple, comme éteindre une lampe ce soir à 23 h.

1. Faites un appui long sur le widget, puis touchez **Programmer**.
2. Choisissez l'heure ou l'événement, puis l'action.
3. Touchez **Enregistrer**.

<Figures>
  <Figure src="/img/app/pageAutomationWidget.png" alt="Programmer depuis un widget" width="300px" />
</Figures>

**Plus d'options** ouvre l'écran complet, pour répéter la programmation ou lui ajouter d'autres actions.
