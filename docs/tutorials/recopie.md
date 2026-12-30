---
id: recopie
title: Copier ses réglages sur un autre appareil
description: "Retrouver les mêmes menus, les mêmes widgets et la même disposition des grilles sur plusieurs appareils."
---

Vous avez réglé un téléphone, et vous voulez la même chose sur les autres. Tout peut se copier, mais pas au même endroit :

| À copier | Comment |
|---|---|
| Menus, pages, widgets et leurs personnalisations | Le bouton [**Copier vers**](#copier) du plugin |
| Place et taille des widgets d'une [grille avancée](/docs/documentation/app/mise-en-page/grille-avancee) | [Un scénario](#grilles), entre des écrans de **même taille** |
| Thème, apparence et autres préférences | À refaire sur chaque appareil |

Pour **remplacer** un appareil par un autre, ne copiez rien : [gardez le même équipement](/docs/documentation/plugin/equipment/add-equipment#changer) et utilisez une [sauvegarde de l'application](/docs/documentation/app/preferences/backup).

## Copier les menus et les widgets {#copier}

<Steps>

1. Dans le plugin, ouvrez l'équipement qui sert de **modèle**.
2. À la ligne **Configuration de l'équipement**, cliquez sur **Copier vers**.
3. Cochez les équipements à remplir.
4. **Inclure les perso** : laissez **Oui** pour copier aussi les personnalisations des widgets.
5. Validez.

</Steps>

<Figures>
  <Figure src="/img/plugin/equipment-copy.webp" alt="La fenêtre Copier vers, avec la liste des équipements" width="420px" />
</Figures>

Si l'équipement choisi a déjà une session du même nom, elle est **remplacée** après votre accord ; sinon, une session est ajoutée. Avec la [grille standard](/docs/documentation/app/mise-en-page/grille-standard), c'est terminé : les widgets se rangent d'eux-mêmes sur chaque écran.

## Copier la disposition des grilles avancées {#grilles}

La disposition d'une grille avancée est propre à chaque écran : sur un écran plus petit, les widgets n'auraient pas la place. Le plugin ne la copie donc pas. Entre des appareils **identiques**, vous pouvez le faire avec un scénario.

:::warning Seulement si les écrans ont la même taille
Cette méthode n'est pas prévue pour des écrans différents, et ne fait l'objet d'**aucune assistance** dans ce cas.
:::

### 1. Sur l'appareil modèle {#modele}

Dans l'application, ouvrez `Préférences` → **Sauvegarde et restauration** → **Sauvegarder**, en laissant **Mise en page des grilles** coché.

Le scénario lit la **dernière** sauvegarde de cet appareil : elle doit donc contenir les grilles.

### 2. Dans Jeedom {#scenario}

<Steps>

1. Faites d'abord un [**Copier vers**](#copier) de l'équipement modèle vers les autres, même si vous en aviez déjà fait un : les pages doivent être les mêmes.
2. Notez la **clé API** de chaque équipement, affichée sur [sa page](/docs/documentation/plugin/equipment/reglages#informations).
3. Créez un scénario, ajoutez-y un **bloc code**, et collez-y le texte ci-dessous.
4. Remplacez les clés par les vôtres. Pour plusieurs équipements à remplir, séparez leurs clés par une virgule, sans espace.
5. Sauvegardez, puis exécutez le scénario une fois.

</Steps>

```php
require_once dirname(__FILE__) . '/../../plugins/JeedomConnect/core/class/JeedomConnect.class.php';

$modele = 'cle_api_du_modele';                       // à modifier
$cibles = 'cle_api_appareil_2,cle_api_appareil_3';   // à modifier

JeedomConnectUtils::copyGridLayout($modele, $cibles);
```

Le log `JeedomConnect` du plugin (au niveau **Info** au moins) indique `SUCCESS` pour chaque équipement rempli.

### 3. Sur les autres appareils {#restaurer}

Dans l'application, ouvrez `Préférences` → **Sauvegarde et restauration** → **Restaurer et gérer les sauvegardes**. Choisissez la sauvegarde dont le nom commence par `GridLayout`, puis **Restaurer** : seule la disposition des grilles change.

### Si cela ne marche pas {#problemes}

| Problème | Cause |
|---|---|
| Aucune sauvegarde `GridLayout` | Regardez le log `JeedomConnect` : `No backup found` = aucune sauvegarde sur le modèle ; `no "gridLayout" property` = la dernière ne contient pas les grilles ; `does not match` = une clé API est fausse |
| Des widgets se chevauchent ou changent de place | Les écrans n'ont pas la même taille : [réinitialisez les grilles](/docs/documentation/app/mise-en-page/grille-avancee#réinitialiser) |
