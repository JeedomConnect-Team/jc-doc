---
title: Premiers pas
description: "De l'installation à votre première page : ajouter un appareil, connecter l'application, créer des widgets et les afficher."
---

Ce guide vous mène de l'installation à une première page qui commande votre maison. Vous l'embellirez ensuite, à votre rythme.

<Figures>
  <Figure src="/img/app/grids/standard-phone.webp" alt="Une page Rez-de-chaussée : lumières, volet, radiateur, enceinte, température" width="260px">Un exemple de page</Figure>
</Figures>

:::info Avant de commencer
- **Jeedom 4.2** ou plus récent, et un compte **administrateur**.
- Le **plugin JeeConnect**, installé depuis le [Market](https://market.jeedom.com/index.php?v=d&p=market_display&id=4077) et activé. Sa configuration est déjà remplie.
- L'**application**, sur votre téléphone, votre tablette ou votre ordinateur : [Téléchargement](/download).
:::

## 1. Ajouter l'appareil dans Jeedom {#appareil}

Chaque téléphone, tablette ou ordinateur a son **équipement** dans le plugin.

<Steps>

1. Dans Jeedom, ouvrez `Plugins` → `Communication` → `JeeConnect`, puis cliquez sur **Ajouter un Appareil**.
2. Donnez-lui un **nom**, par exemple « Téléphone de Léa ».
3. Choisissez son **objet parent** et son **utilisateur** Jeedom, puis cochez **Activer**.
4. Cliquez sur **Sauvegarder** : un QR code apparaît.

</Steps>

<Figures>
  <Figure src="/img/plugin/equipment.webp" alt="La page d'un équipement, avec ses réglages et son QR code" width="760px">L'équipement et son QR code. Les autres réglages peuvent attendre</Figure>
</Figures>

:::tip Quel utilisateur ?
Pour suivre ce guide, prenez un **administrateur** : lui seul peut créer des widgets dans l'application.
:::

## 2. Connecter l'application {#2-connecter-lapplication-à-léquipement}

<Steps>

1. Ouvrez l'application et touchez **Scanner le QR code**.
2. Autorisez l'appareil photo, puis visez le QR code de l'équipement.

</Steps>

<Figures>
  <Figure src="/img/app/login1.png" alt="L'écran de bienvenue : scanner le QR code ou saisir l'adresse" width="300px" />
</Figures>

C'est connecté. Pas d'appareil photo ? **Saisir l'adresse** demande l'adresse de Jeedom, votre utilisateur et votre mot de passe, puis l'équipement : voir [Première connexion](./app/connexion.md).

<details>
<summary>La connexion ne fonctionne pas</summary>

- Mettez le téléphone en **Wi-Fi**, sur le même réseau que Jeedom.
- Vérifiez les [adresses de Jeedom](/docs/documentation/plugin/plugin-config#adresses) dans la configuration du plugin, puis scannez à nouveau le QR code.
- Vérifiez que le plugin et l'application sont [tous les deux à jour](./intro.md#version-table).

Toujours bloqué ? La [FAQ](./faq.md) et [le forum](/docs/help) sont là pour ça.

</details>

## 3. Créer vos premiers widgets {#widgets}

Un [widget](/docs/documentation/widgets) représente quelque chose de votre maison : une lampe, un volet, une température, un scénario... JeeConnect sait les remplir seul, grâce aux **types génériques** de vos commandes Jeedom.

<Tabs groupId="where">
<TabItem value="app" label="Dans l'application" default>

<Steps>

1. Ouvrez `Préférences` → `Menus et widgets` → **Gestion des widgets**, puis touchez **+**.
2. Choisissez un type, par exemple **Lumière à variation**, puis **Création automatique**.
3. Cochez ceux que vous voulez et touchez **Créer**.

</Steps>

<Figures>
  <Figure src="/img/app/widgetManager.png" alt="La liste des widgets et le bouton +" width="280px">1. La liste des widgets</Figure>
  <Figure src="/img/app/widgetCreate.png" alt="Les widgets proposés par la création automatique" width="280px">2 et 3. Les widgets proposés</Figure>
</Figures>

</TabItem>
<TabItem value="plugin" label="Dans le plugin">

<Steps>

1. Sur la page du plugin, cliquez sur **Création de widgets en masse**.
2. Choisissez un **type de widget** : ceux que JeeConnect a trouvés s'affichent.
3. Gardez cochés ceux que vous voulez, puis cliquez sur **Créer**. Recommencez avec un autre type.

</Steps>

Pour en créer un seul, utilisez **Ajouter un Widget**.

</TabItem>
</Tabs>

**Rien n'est proposé ?** Les commandes de cet équipement n'ont pas de type générique. Choisissez-les vous-même : voir [Créer un widget](/docs/documentation/widgets/creer#à-la-main).

## 4. Les afficher sur une page {#page}

Un **menu du bas** est une page de l'application : *Accueil*, *Étage*, *Jardin*...

<Tabs groupId="where">
<TabItem value="app" label="Dans l'application" default>

<Steps>

1. Revenez à l'accueil, encore vide, et touchez **Ajouter des éléments**.
2. Touchez **+**, puis donnez un **nom** et une **image** au menu.
3. Touchez **Eléments** et acceptez d'enregistrer le menu.
4. Touchez **Widgets**, cochez ceux que vous venez de créer et validez avec ✓.
5. Touchez la **disquette** pour enregistrer la page.

</Steps>

<Figures>
  <Figure src="/img/app/menuEdit.png" alt="Les réglages d'un menu du bas" width="280px">2 et 3. Le menu</Figure>
  <Figure src="/img/app/grids/elements.webp" alt="La liste des éléments d'une page" width="280px">4 et 5. Le contenu de sa page</Figure>
</Figures>

</TabItem>
<TabItem value="plugin" label="Dans le plugin">

Sur la page de l'équipement, cliquez sur **Configurer l'appareil**.

<Steps>

1. Dans **Menu du bas**, cliquez sur **Ajouter un menu**. Donnez-lui un nom et une icône.
2. Dans **Widgets/Composants**, choisissez ce menu comme **Emplacement des widgets**.
3. Choisissez un widget dans **Élément** et cliquez sur **Ajouter cet élément**. Recommencez pour les autres.
4. Cliquez sur **Sauvegarder** : l'application ouverte se met à jour.

</Steps>

<Figures>
  <Figure src="/img/plugin/assistant-widgets.webp" alt="L'assistant de configuration, avec le contenu d'une page" width="760px" />
</Figures>

</TabItem>
</Tabs>

:::info Ajoutez un deuxième menu
La barre du bas n'apparaît qu'à partir de **deux menus**. Avec un seul, sa page occupe tout l'écran.
:::

## 5. Essayer {#essayer}

<Compare>

| Geste | Effet |
|---|---|
| **Toucher l'icône** | Allume, éteint, ouvre, lance... |
| **Toucher le widget** | Ouvre une grande vue, avec toutes ses commandes |
| **Glisser dessus** | Règle une lampe (de côté) ou un volet (de haut en bas) |
| **Appui long** | Ouvre le menu du widget, pour le modifier ou le déplacer |

</Compare>

Sur un ordinateur, le **clic droit** remplace l'appui long. Tous les gestes sont dans [Utiliser les widgets](/docs/documentation/widgets/utiliser).

## 6. Mettre la page à votre goût {#gout}

- **Passer des cartes aux vignettes** : le bouton **Affichage** de la barre du haut.
- **Changer l'ordre** : appui long sur un widget → **Déplacer ce widget**, puis appui long sur celui devant lequel le mettre.
- **Changer un widget** : appui long, puis l'un de ces deux choix.

<Options>
<Option name="Editer ce widget" type="Pour tous les appareils">Son nom, son image, ses commandes, ses [réglages](/docs/documentation/widgets/reglages).</Option>
<Option name="Personnaliser ce widget" type="Sur cet appareil seulement">Son [apparence](/docs/documentation/widgets/apparence#personnaliser) : couleurs, tailles, éléments à masquer.</Option>
</Options>

<Figures>
  <Figure src="/img/app/grids/standard-tiles.webp" alt="La même page en vignettes" width="250px">En vignettes</Figure>
  <Figure src="/img/app/grids/advanced-phone.webp" alt="Les mêmes widgets avec la grille avancée" width="250px">Avec la grille avancée</Figure>
</Figures>

Vous préférez choisir vous-même la place et la taille de chaque widget ? C'est la **grille avancée** : voir [Choisir sa grille](/docs/documentation/app/mise-en-page/grilles).

## Aller plus loin {#suite}

<LinkCards>
  <LinkCard to="/docs/documentation/app/mise-en-page" icon="grid" title="Organiser ses pages">Menus, onglets, groupes et grilles</LinkCard>
  <LinkCard to="/docs/documentation/app/apparence" icon="palette-outline" title="Changer l'apparence">Thème, fond d'écran, barre du haut</LinkCard>
  <LinkCard to="/docs/documentation/integration/notifications" icon="bell-outline" title="Notifications">Être prévenu par Jeedom</LinkCard>
  <LinkCard to="/docs/documentation/integration/geoloc" icon="map-marker-radius-outline" title="Géolocalisation">Agir quand vous partez ou arrivez</LinkCard>
  <LinkCard to="/docs/documentation/plugin/equipment/add-equipment" icon="tablet-cellphone" title="Un autre appareil">L'ajouter, et lui copier vos pages</LinkCard>
  <LinkCard to="/docs/documentation/widgets/catalogue" icon="view-grid" title="Catalogue des widgets">Tous les types, avec leurs captures</LinkCard>
</LinkCards>
