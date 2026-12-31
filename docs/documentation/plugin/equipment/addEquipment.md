---
id: add-equipment
title: Ajouter un appareil
description: "Créer l'équipement d'un appareil, y connecter l'application, changer d'appareil, copier une configuration."
keywords: ["ajouter un téléphone", "nouveau téléphone", "ajouter un équipement", "ajouter un utilisateur"]
---

import MovedAnchors from '@site/src/components/Widgets/MovedAnchors';

<MovedAnchors dir="plugin/equipment" to={{
  configuration: 'reglages',
  'la-partie-général': 'reglages#general',
  'la-partie-paramètres': 'reglages#connexion',
  'la-partie-informations-position': 'reglages#position',
  'la-partie-informations': 'reglages#informations',
  'la-partie-partager-le-fichier-de-configuration': 'reglages#partager',
}} />

Pour qu'un téléphone, une tablette ou un ordinateur se connecte, créez son équipement dans Jeedom, puis scannez son QR code.

## Créer l'équipement {#creer}

<Steps>

1. Dans Jeedom, ouvrez `Plugins` → `Communication` → `JeeConnect`, puis cliquez sur **Ajouter un Appareil**.
2. Donnez-lui un **nom** qui dit de quel appareil il s'agit, par exemple « Téléphone de Léa ».
3. Choisissez son **objet parent**, cochez **Activer**, et choisissez l'**utilisateur** Jeedom de la personne qui s'en servira.
4. Cliquez sur **Sauvegarder**. Le QR code apparaît à droite.

</Steps>

Avec les **DNS Jeedom**, le plugin coche lui-même **Activer le polling**. Le reste peut attendre : tous les réglages sont décrits dans [Réglages de l'équipement](./reglages.md).

## Connecter l'application {#connecter}

<Steps>

1. Sur l'appareil, ouvrez JeeConnect et touchez **Scanner le QR code**.
2. Visez le QR code de l'équipement, sur l'écran de votre ordinateur.

</Steps>

L'application reçoit l'adresse, l'utilisateur et l'équipement : il n'y a rien à saisir. L'appareil est maintenant **attaché** à cet équipement.

Pas d'appareil photo, ou pas d'ordinateur à portée de main ? L'application sait aussi se connecter avec une adresse, un utilisateur et un mot de passe : voir [Se connecter](/docs/documentation/app/connexion).

:::warning Le QR code ouvre votre maison
Il contient de quoi se connecter à la place de l'utilisateur choisi. Ne le publiez pas, même dans une demande d'aide sur le forum.
:::

Il reste à remplir les pages, avec l'[assistant de configuration](./deviceConfig.md) ou [dans l'application](/docs/documentation/app/mise-en-page).

## Changer d'appareil {#changer}

Vous avez un nouveau téléphone ? **Gardez le même équipement** : vous retrouvez vos pages, vos notifications et vos commandes, et vos scénarios continuent de fonctionner.

<Steps>

1. Sur la page de l'équipement, à la ligne **Appareil enregistré**, cliquez sur **Détacher**.
2. Sur le nouveau téléphone, scannez le QR code.

</Steps>

Sans détacher l'ancien, l'équipement est indiqué comme **attaché** à lui dans l'application. Un administrateur de Jeedom peut quand même le reprendre depuis le nouveau téléphone ; pour les autres utilisateurs, il est grisé.

Les réglages faits dans l'application elle-même (thème, apparence, tailles des widgets...) ne sont pas dans l'équipement : passez par la [sauvegarde de l'application](/docs/documentation/app/preferences/backup).

## Copier une configuration {#copier}

Les menus, les pages et leur contenu peuvent passer d'un équipement à l'autre, avec les boutons de la ligne **Configuration de l'équipement**.

<Figures>
  <Figure src="/img/plugin/equipment-config.webp" alt="Les lignes Sessions, Assistant et Configuration de l'équipement" width="640px" />
</Figures>

| Bouton | Utilité |
|---|---|
| **Copier vers** | Recopie la mise en page vers un ou plusieurs autres équipements |
| **Exporter** | Enregistre la mise en page dans un fichier |
| **Importer** | Relit un fichier exporté, dans la session de votre choix ou dans une nouvelle |

Ces trois boutons agissent sur la **session choisie** dans la liste juste au-dessus. Si l'équipement n'en a qu'une, vous n'avez pas à vous en occuper.

<Figures>
  <Figure src="/img/plugin/equipment-copy.webp" alt="La fenêtre Copier vers, avec la liste des équipements" width="420px">Choisir les équipements à remplir</Figure>
</Figures>

**Copier vers** peut aussi emporter les **personnalisations** des widgets. Si l'équipement visé a déjà une session du même nom, elle est **remplacée** après votre accord.

La copie n'emporte pas les tailles et les positions de la [grille avancée](/docs/documentation/app/mise-en-page/grille-avancee), qui dépendent de l'écran : voir le tutoriel [Copie des paramétrages](/docs/tutorials/recopie).

:::tip Deux mises en page sur le même appareil
Inutile de créer un deuxième équipement : ajoutez une [session](/docs/documentation/app/multiJeedom#les-sessions) avec le bouton **+**, vide ou copiée d'une autre.
:::

## Désactiver ou supprimer {#supprimer}

- **Désactivé** (case **Activer** décochée), l'équipement garde tout, mais l'application ne peut plus s'y connecter.
- **Supprimer** efface l'équipement, ses pages et ses commandes. Vos widgets restent dans le plugin.
