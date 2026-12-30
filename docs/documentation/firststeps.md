---
title: Premiers pas
sidebar_position: 2
---

Vous découvrirez ici comment débuter avec **JeedomConnect**.

L'objectif est de vous apprendre à :

- Créer votre premier équipement
- Connecter l'application JeeConnect à cet équipement
- Créer vos premiers menus (bas et haut)
- Créer vos premiers widgets et les intégrer à l’équipement
- Modifier et personnaliser les widgets
- Modifier la mise en page

---

## 1. Créer mon premier équipement

### Étape 1 : Vérifier les prérequis

Avant de commencer, assurez-vous de disposer des éléments suivants :

- Une installation fonctionnelle de Jeedom (version ≥ 4.2)
- Le plugin JeedomConnect installé depuis le Market Jeedom et activé

### Étape 2 : Accéder au plugin JeedomConnect

1. Connectez-vous à l'interface web de Jeedom.
2. Dans le menu principal, cliquez sur **Plugins** > **Communication** > **JeedomConnect**.

:::note
Par défaut, vous ne devriez rien avoir à modifier dans la partie **Configuration** du plugin.
:::

### Étape 3 : Ajouter un nouvel équipement

1. Cliquez sur **Ajouter un appareil** pour créer un nouvel équipement.
2. Remplissez les champs suivants :
   - **Nom de l'équipement** : un nom explicite (ex. *Tel Thierry*)
   - **Objet parent** : l’objet auquel le rattacher (ex. *Salon*)
   - **Activer** : cochez cette case
   - **Visible** : cochez cette case pour l’afficher sur le dashboard (utile pour accéder à certaines fonctions : état du téléphone, notifications, volume...)
   - **Utilisateur** : choisissez votre utilisateur admin Jeedom (admin par défaut)
   - Laissez **Connexion Websocket** et **Polling** décochés au début
3. Cliquez sur **Sauvegarder**

---

## 2. Connecter l'application à l’équipement

### Étape 1 : Installer l’application

- **Android** : [JeeConnect sur Google Play](https://play.google.com/store/apps/details?id=com.jeedomconnect.app)
- **iOS** : [JeeConnect sur l'App Store](https://apps.apple.com/fr/app/jeeconnect/id1566533727)
- **Windows, macOS, Linux** : depuis la page [Téléchargement](/download)

:::warning[Plugin et application à jour]
Le plugin et l’application sortent ensemble, avec le même numéro de version : mettez-les à jour tous les deux, [voir ici](intro#version-table).
:::

### Étape 2 : Ajouter une connexion dans l’application

1. Ouvrez l'application sur votre téléphone.
2. Appuyez sur **Scanner le QR code**.
3. Scannez le QR code depuis l’équipement JeedomConnect (préalablement créé).

Sans QR code, **Saisir l'adresse** vous guide en trois étapes : l'adresse de Jeedom, votre utilisateur et mot de passe, puis le choix de l'équipement.

:::tip Multi Jeedom, plusieurs mises en page
Une fois connecté, vous pouvez ajouter d'autres Jeedom et créer plusieurs sessions (mises en page) pour le même téléphone : voir [Sessions et multi Jeedom](/docs/documentation/app/multiJeedom).
:::

:::note
Vous aurez besoin d'autoriser l’accès à l’appareil photo pour scanner le QR-Code.
:::

### Étape 3 : Vérifier la synchronisation

1. L’application récupère la configuration automatiquement.
2. Vous devriez voir apparaître votre équipement (même si vide au début).
3. Dans le menu (icône burger, tout en haut à gauche), la ligne **Connecté sur : Tel Thierry** doit s’afficher.

### En cas de problème de synchronisation

- Vérifiez que le téléphone est connecté **en Wi-Fi** sur le même réseau local que Jeedom.
- Vérifiez les [adresses de Jeedom](/docs/documentation/plugin/plugin-config#adresses) dans la configuration du plugin.
- Régénérez et rescannez le QR code si nécessaire.

---

## 3. Créer vos premières pages (menus et widgets)

### Étape 1 : Ajouter des menus

1. Depuis l’équipement JeedomConnect, cliquez sur **Configurer l'appareil**.
2. Dans **Menu bas**, cliquez sur **Ajouter un menu**, donnez un nom, une icône, puis validez.
3. Recommencez pour un second menu.
4. Dans **Menu haut**, sélectionnez un menu bas, puis ajoutez un sous-menu.

:::note
Vous venez de créer deux menus bas (indispensables pour l’affichage) et un menu haut.
:::

### Étape 2 : Créer un widget

Un [widget](/docs/documentation/widgets) représente quelque chose de votre maison : une lampe, une température, un scénario...

1. Depuis la page principale du plugin, cliquez sur **Ajouter un Widget**.
2. Choisissez un type : **Lumière On/Off**, **Température**, etc. Le [catalogue](/docs/documentation/widgets/catalogue) les présente tous.
3. Donnez-lui un nom.
4. Associez les **commandes Jeedom**. Celles qui sont marquées d'une étoile sont obligatoires.
5. Cliquez sur **Sauvegarder**.

:::tip
**Création automatique** remplit le widget à votre place, à partir des types génériques de vos commandes. Un widget peut aussi être créé dans l'application : voir [Créer un widget](/docs/documentation/widgets/creer).
:::

### Étape 3 : Ajouter le widget depuis l’appareil

1. Cliquez à nouveau sur **Configurer l'appareil**, sur votre équipement JeedomConnect depuis le plugin
2. Allez dans **Widgets / Composants**.
3. Sélectionnez un emplacement dans la liste **Emplacement des widgets**.
4. Choisissez un widget dans la liste **Élément** et cliquez sur **Ajouter cet élément**.
5. Sauvegardez.

:::note
Si le widget n’apparaît pas tout de suite dans l’application, ouvrez le menu burger et cliquez sur l’icône JeedomConnect pour forcer la synchronisation.
:::

---

## 4. Modifier les widgets

Dans l'application, un **appui long** sur un widget ouvre son menu. Il propose deux façons de le modifier :

| | Ce que vous changez | Appareils concernés |
|---|---|---|
| **Editer ce widget** | Son nom, son image, ses commandes, ses [réglages](/docs/documentation/widgets/reglages) | **Tous** ceux qui utilisent ce widget |
| **Personnaliser ce widget** | Son [apparence](/docs/documentation/widgets/apparence#personnaliser) : couleurs, tailles, éléments à masquer | **Celui-ci** seulement |

Terminez par **Sauvegarder**.

:::tip
Pour changer l'apparence de tous les widgets en une fois (style, couleurs), voir [Apparence des widgets](/docs/documentation/widgets/apparence).
:::

---

## 5. Modifier la mise en page

L'application range les widgets toute seule, les uns après les autres : c'est la **grille standard**.

- Pour **changer l'ordre**, faites un appui long sur un widget, puis choisissez **Déplacer ce widget**.
- Pour passer des **cartes aux vignettes**, utilisez le bouton **Affichage** de la barre du haut.

Pour choisir vous-même la place et la taille de chaque widget, passez la page en **grille avancée** :

1. Faites un **appui long sur le menu** de la page, puis choisissez **Editer ce menu**.
2. Dans **Mode de grille**, choisissez **Avancée**, puis enregistrez.
3. Faites un **appui long sur le fond de la page**, en dehors d'un widget, puis choisissez **Editer la grille**.
4. Faites glisser un widget pour le déplacer, ou touchez-le puis tirez l'un de ses coins pour changer sa taille.
5. Touchez le fond de la page pour terminer.

:::tip
Quelle grille choisir, et comment en tirer le meilleur ? Voir [Choisir sa grille](/docs/documentation/app/mise-en-page/grilles).
:::

---

## Aller plus loin

- [Organiser ses pages](/docs/documentation/app/mise-en-page) : menus, onglets, groupes et grilles
- [Changer l'apparence](/docs/documentation/app/apparence) : thème, fond d'écran, barre du haut
- [Les pages toutes faites](/docs/documentation/app/pages/overview) : pièces, scénarios, batteries, notifications...
- [Géolocalisation](/docs/documentation/integration/geoloc) et [notifications](/docs/documentation/integration/notifications)
