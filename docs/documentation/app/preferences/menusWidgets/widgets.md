---
title: Widgets et composants
sidebar_position: 2
---

`Préférences` → `Menus et widgets` → **Gestion des widgets** et **Gestion des composants** affichent tous les [widgets](/docs/documentation/plugin/types/widgets/) et tous les [composants](/docs/documentation/plugin/types/composants) créés dans le plugin. Ces deux lignes ne sont visibles que si l'utilisateur de l'équipement est **administrateur** de Jeedom.

<img src="../../../../../img/app/widgetManager.png"  width="400" />

- La recherche filtre la liste, tirer la liste vers le bas l'actualise.
- Un **appui** ouvre la configuration du widget.
- Un **glissement** sur le côté le supprime, après confirmation.
- **+** en crée un nouveau.

:::danger Commun à tous les appareils
Un widget modifié ou supprimé ici l'est **pour tous les équipements** qui l'utilisent. Pour changer son apparence sur cet appareil seulement, utilisez `Personnaliser ce widget` (appui long sur le widget). Pour l'enlever d'une page, utilisez `Retirer ce widget`.
:::

## Créer un widget

Appuyez sur **+**, puis choisissez le type de widget.

<img src="../../../../../img/app/widgetCreate.png"  width="400" />

- **Créer un widget manuellement** : un widget vide, dont vous choisissez les commandes.
- **Dupliquer un widget existant** : une copie d'un widget du même type, à modifier.
- **Création automatique** : les widgets que l'application peut créer à partir des **types génériques** de vos commandes Jeedom. Cochez ceux que vous voulez (ou `Tous les widgets`), puis appuyez sur **Créer**. La roue dentée permet de vérifier un widget avant de le créer.

La pastille de chaque proposition indique :

| Pastille | Signification |
|---|---|
| Verte | Nouveau widget disponible |
| Orange | Un widget similaire existe déjà |
| Triangle rouge | Widget incomplet : il manque une commande obligatoire |

Le nouveau widget est créé dans le plugin. Il reste à l'[ajouter à une page](/docs/documentation/app/preferences/menusWidgets/menus#contenu-dune-page).
