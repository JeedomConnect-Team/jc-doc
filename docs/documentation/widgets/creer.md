---
title: Créer un widget
description: "Créer un widget à la main, en copiant un autre ou automatiquement, dans l'application ou dans le plugin."
keywords: ["ajouter un widget", "nouveau widget", "création de widgets"]
---

Vous pouvez créer un widget dans l'application ou dans le plugin. Le résultat est le même.

:::note
Dans l'application, la gestion des widgets demande que l'utilisateur de l'équipement soit **administrateur** de Jeedom.
:::

## Ouvrir la liste des widgets

<Tabs groupId="where">
<TabItem value="app" label="Dans l'application" default>

Ouvrez `Préférences` → `Menus et widgets` → **Gestion des widgets**.

<Figures>
  <Figure src="/img/app/widgetManager.png" alt="Liste des widgets dans l'application" width="300px">La liste des widgets</Figure>
  <Figure src="/img/app/widgetCreate.png" alt="Création d'un widget dans l'application" width="300px">La création d'un widget</Figure>
</Figures>

- **+** crée un widget ;
- **toucher** un widget ouvre ses réglages ;
- le **faire glisser** sur le côté le supprime, après confirmation ;
- **tirer la liste** vers le bas l'actualise.

</TabItem>
<TabItem value="plugin" label="Dans le plugin">

Ouvrez **Plugins → Communication → JeeConnect**. La page montre vos équipements, puis tous vos widgets et composants. Vous pouvez les filtrer par type et les classer par pièce, nom ou type.

- **Ajouter un Widget** crée un widget ;
- **cliquer** sur un widget ouvre ses réglages ;
- **Création de widgets en masse** en crée plusieurs d'un coup.

</TabItem>
</Tabs>

## Choisir le type

Le type dit ce que le widget représente : [Lumière à variation](./types/single-light-dim.md), [Volet](./types/shutter.md), [Température](./types/temperature.md)... Il ne change plus une fois le widget créé. Le [catalogue](./catalogue.md) les présente tous.

Aucun ne convient ? Les [widgets génériques](./catalogue.md#generiques) s'adaptent à presque tout : un interrupteur, un curseur, un nombre, un texte ou des boutons.

## Remplir le widget

Trois façons de faire :

### Automatiquement

JeeConnect reconnaît vos appareils grâce aux **types génériques** des commandes Jeedom, et remplit le widget à votre place.

<Tabs groupId="where">
<TabItem value="app" label="Dans l'application" default>

1. Touchez **+**, choisissez le type, puis **Création automatique**.
2. Cochez les propositions qui vous intéressent, ou **Tous les widgets**. La roue dentée permet de vérifier un widget avant de le créer.
3. Touchez **Créer**.

</TabItem>
<TabItem value="plugin" label="Dans le plugin">

- Pour un widget : **Ajouter un Widget**, choisissez le type, puis **Création automatique**. Avec **Choisir un équipement JC**, les widgets créés sont aussi ajoutés à une page de cet équipement.
- Pour tous les widgets d'un même type : **Création de widgets en masse**. Choisissez le type, gardez cochés ceux que vous voulez, puis cliquez sur **Créer**.

</TabItem>
</Tabs>

La pastille de chaque proposition indique :

| Pastille | Signification |
|---|---|
| Verte | Nouveau widget disponible |
| Orange | Un widget similaire existe déjà |
| Triangle rouge | Widget incomplet : il manque une commande obligatoire |

:::tip Une commande n'est pas trouvée ?
Vérifiez son type générique dans Jeedom (**Outils → Types d'équipement**). Celui qu'attend chaque option est indiqué dans la fiche du widget. Dans le plugin, **Plus d'options → Config types génériques** choisit les équipements dans lesquels chercher.
:::

### À la main

Choisissez vous-même les commandes. Les options obligatoires sont marquées d'une étoile. La fiche de chaque type explique ce qu'attend chaque option.

Dans l'application, les commandes sont rangées par **pièce**, puis par **équipement** :

- **Cherchez** avec quelques mots, dans n'importe quel ordre : `volet monter`, `température jardin`... ;
- la **valeur actuelle** des infos est affichée à droite, pour reconnaître la bonne ;
- seules les commandes du type attendu par l'option sont proposées. Ce type est rappelé sous la liste quand vous cherchez ;
- si la commande a des [réglages](/docs/documentation/widgets/reglages#commande), ils s'affichent une fois qu'elle est choisie. Validez avec la coche.

Pour en prendre une autre plus tard, touchez l'option, puis **Changer de commande**.

Si votre profil n'est pas administrateur, seules les commandes déjà utilisées par vos widgets sont proposées.

### En copiant un autre widget

- **Dans l'application** : **Dupliquer un widget existant** part d'un widget du même type.
- **Dans le plugin** : ouvrez le widget à copier, puis cliquez sur **Dupliquer**.

La copie n'existe qu'une fois **sauvegardée**.

## L'ajouter à une page

Un widget qui vient d'être créé n'est pas encore affiché. Ajoutez-le au [contenu d'une page](/docs/documentation/app/mise-en-page/contenu) dans l'application, ou à l'un des emplacements de **Configurer l'appareil** dans le plugin.

## Modifier ou supprimer {#supprimer}

:::danger Commun à tous les appareils
Un widget modifié ou supprimé l'est **pour tous les appareils** qui l'utilisent.

- Pour changer son apparence sur un seul appareil : appui long sur le widget → **Personnaliser ce widget**.
- Pour l'enlever d'une seule page : appui long → **Retirer ce widget**.
:::
