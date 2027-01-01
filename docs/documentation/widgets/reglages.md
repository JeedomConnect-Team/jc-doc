---
title: Réglages communs
description: "Les réglages que l'on retrouve dans tous les widgets : nom, images, condition d'affichage, sécurité..."
keywords: ["image conditionnelle", "images conditionnelles", "icône selon l'état", "changer l'icône", "code PIN", "confirmation", "modifier un widget"]
---

Ces réglages se retrouvent dans presque tous les widgets, dans l'application comme dans le plugin. Ceux qui sont propres à un type sont dans sa fiche, au [catalogue](./catalogue.md).

## Afficher ou masquer

<Options>

<Option name="Actif">

Décoché, le widget n'est affiché nulle part, mais il existe toujours. Pratique pour une lampe que vous ne commandez qu'à travers un groupe.

</Option>

<Option name="Visible sous condition">

Le widget n'est affiché que si la condition est vraie : l'arrosage seulement lorsqu'il est en marche, par exemple.

Dans l'application, [choisissez la commande et la valeur attendue](/docs/documentation/app/apparence/fond-ecran#choisir-la-condition), sans rien écrire. La page dit si le widget est visible ou masqué en ce moment. Dans le plugin, écrivez la [condition](./textes-dynamiques.md#conditions), par exemple `#1234# == 1`.

</Option>

</Options>

## Nom et textes

<Options>

<Option name="Nom">

Le titre du widget. Il peut contenir des [textes dynamiques](./textes-dynamiques.md).

</Option>

<Option name="Nom d'affichage">

Le nom utilisé dans les listes de réglages, à la place du **Nom**. Utile pour distinguer plusieurs widgets qui portent le même nom, ou quand le nom contient des variables.

</Option>

<Option name="Sous-titre">

Une deuxième ligne sous le nom : rien, la pièce, le temps écoulé depuis le dernier changement, ou un texte **personnalisé**, avec des [textes dynamiques](./textes-dynamiques.md) si vous le voulez.

</Option>

<Option name="Pièce">

L'objet Jeedom auquel le widget appartient. Il sert à le ranger dans les [Pièces](/docs/documentation/app/pages/rooms) et à remplir la variable `#room#`.

</Option>

</Options>

## Images {#images}

<Options>

<Option name="Image">

Remplace l'icône du widget. Vous avez le choix entre les images de l'application, des milliers d'icônes (dont vous choisissez la couleur) et vos propres images.

</Option>

<Option name="Images sous conditions">

Change l'image selon une valeur : une ampoule grise ou jaune, un visage selon la qualité de l'air... Les conditions sont lues **de haut en bas**, et la première qui est vraie l'emporte. Si aucune ne l'est, c'est **Image** qui est affichée. Voir [Conditions](./textes-dynamiques.md#conditions).

</Option>

</Options>

### Choisir une image dans l'application {#choisir-image}

- **Cherchez** dans votre langue : `volet`, `machine à laver`... Les icônes ont un nom anglais, mais les mots courants de la maison sont reconnus.
- Les boutons sous la recherche n'affichent qu'une sorte d'images : **Mes images**, celles de JeeConnect, puis les icônes Material Design, Font Awesome et Jeedom.
- Sans recherche, vous voyez d'abord les images qui ressemblent à l'actuelle, celles que vous avez **déjà choisies** sur cet appareil, et des icônes pour la maison.

Touchez une image : elle s'affiche avec ses couleurs, ou ses filtres pour une image qui n'est pas une icône. Essayez-en d'autres, la couleur est gardée d'une icône à l'autre. **Choisir** valide.

**Animation** fait bouger l'image : touchez le mouvement voulu, puis réglez sa répétition, sa durée et son sens.

:::tip Vos propres images
Ajoutez-les avec **Ajouter**, à côté de **Mes images**, avec l'assistant du plugin, ou copiez-les dans `plugins/JeedomConnect/data/img/user_files/` sur votre Jeedom. Préférez des PNG de 128 x 128 pixels. Les GIF animés fonctionnent aussi.
:::

## Taille {#affichage-force}

**Affichage forcé** donne au widget une forme fixe, quel que soit l'[affichage choisi pour la page](./index.md#affichages).

| Choix | Effet |
|---|---|
| **Carte** | Toujours en carte, même sur une page de vignettes |
| **Vignette** | Toujours en vignette, même sur une page de cartes |
| **Grand widget** | Toutes les commandes directement sur la page |
| **Pleine largeur** | Une carte sur toute la ligne, quel que soit le nombre de cartes par ligne. Utile en paysage et sur une tablette |
| **Détail** | La page de détails remplit l'écran. Le widget doit être **seul** sur sa page |

## Sécuriser une commande {#securite}

À côté de chaque commande d'action, trois boutons demandent une vérification avant de l'envoyer :

<Figures>
  <Figure src="/img/screen-secureBtn.png" alt="Boutons de sécurité d'une commande" />
</Figures>

| Bouton | L'application demande... |
|---|---|
| **?** | une confirmation. En style Dynamique, il suffit de [glisser pour confirmer](./utiliser.md#confirmer) |
| **Empreinte** | l'empreinte ou le visage, si l'appareil a un capteur |
| **123** | le mot de passe choisi dans les réglages de l'équipement JeeConnect |

## Réglages d'une commande {#commande}

Une fois la commande choisie, quelques réglages peuvent apparaître sous elle dans l'application, à côté d'elle dans le plugin. Laissez-les vides si tout s'affiche correctement.

<Options>

<Option name="Inverser">

À cocher si votre appareil donne l'inverse de ce qui est attendu, par exemple 1 pour une porte fermée.

</Option>

<Option name="Min, Max">

Les limites de la valeur. À remplir si elles ne sont pas réglées dans Jeedom, par exemple pour un variateur qui va de 0 à 255.

</Option>

<Option name="Pas (Step dans le plugin)">

L'écart entre deux valeurs d'un curseur : `0.5` pour un thermostat réglable au demi-degré.

</Option>

<Option name="Unité">

L'unité à afficher après la valeur, si elle manque dans Jeedom.

</Option>

</Options>

## Informations supplémentaires {#infos}

<Options>

<Option name="Ajouter des infos">

Ajoute d'autres commandes info au widget. Elles s'affichent dans sa page de détails, et vous pouvez vous en servir dans le nom, le sous-titre et les conditions.

</Option>

<Option name="Widgets supplémentaires">

D'autres widgets à montrer dans la page de détails de celui-ci. Par exemple l'usure des brosses pour un robot, ou la température de la pièce pour un radiateur.

</Option>

<Option name="Bloquer vue Détails">

Le widget n'ouvre plus sa page de détails. En vignette, le toucher lance directement l'action de son icône.

</Option>

</Options>

## Hors de l'application {#android}

Ces deux réglages concernent les **contrôles d'appareils d'Android**, accessibles depuis les réglages rapides du téléphone.

<Options>

<Option name="Masquer l'appareil" type="Android 11 et plus">

Le widget n'est pas proposé dans les contrôles d'appareils d'Android.

</Option>

<Option name="Contrôle depuis l'écran de verrouillage" type="Android 13 et plus">

L'appareil peut être commandé sans déverrouiller le téléphone. À réserver à ce qui ne présente pas de risque.

</Option>

</Options>
