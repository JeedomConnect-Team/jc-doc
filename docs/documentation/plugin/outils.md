---
title: Entretien et dépannage
description: "Vues d'ensemble, widgets à corriger, sauvegarde et transfert, logs, remise à zéro."
keywords: ["problème", "erreur", "panne", "ne marche pas", "ne fonctionne pas", "connexion impossible", "dépannage", "logs"]
---

Garder un œil sur tous vos widgets et vos appareils, en faire une copie, et trouver d'où vient un problème.

## Les outils {#outils}

Sur la page du plugin, **Plus d'options** ajoute quatre boutons à la fin de la partie Gestion.

<Figures>
  <Figure src="/img/plugin/management.webp" alt="Les boutons de gestion, avec les options supplémentaires" width="760px">Les boutons après un clic sur « Plus d'options »</Figure>
</Figures>

| Bouton | Ce qu'il fait |
|---|---|
| **Synthèse des widgets** | [Tous les widgets](#synthese-widgets) dans un tableau |
| **Synthèse des équipements JC** | [Tous les appareils](#synthese-equipements) dans un tableau |
| **Remplacer des commandes** | Change un équipement ou une commande [dans tous les widgets](/docs/documentation/widgets/commandes-jeedom#remplacer) |
| **Config types génériques** | Ouvre la page de Jeedom qui attribue les types génériques, dont dépend la [création automatique](/docs/documentation/widgets/creer#automatiquement) |

### Synthèse des widgets {#synthese-widgets}

Un widget par ligne : type, pièce, nom, sous-titre, état, affichage forcé, options de blocage, et **Nb Eq**, le nombre d'appareils qui l'utilisent.

- **Modifier** un widget : cliquez sur son numéro.
- **Modifier ou supprimer plusieurs widgets** à la fois : cochez-les, puis choisissez l'action.
- **Exporter CSV** : enregistre le tableau, pour l'ouvrir dans un tableur.

### Synthèse des équipements {#synthese-equipements}

<Figures>
  <Figure src="/img/plugin/equipment-summary.webp" alt="Le tableau de tous les appareils et de leurs réglages" width="760px" />
</Figures>

Les principaux [réglages](./equipment/reglages.md) de tous vos appareils, côte à côte : nom, pièce, type de connexion, accès aux pages, position, utilisateur. Changez ce que vous voulez dans le tableau, puis cliquez sur **Sauvegarder**. Le QR code d'un appareil s'affiche quand la souris passe dessus.

## Widgets à corriger {#corriger}

| Bouton | Ce qu'il signale | Que faire |
|---|---|---|
| **Erreur**, en rouge | Des widgets utilisent une commande qui **n'existe plus**, ou dont le nom doit être mis à jour | Ouvrez le widget, choisissez la bonne commande, sauvegardez |
| **Warning**, en orange | Des widgets dépendent d'un équipement **absent ou désactivé** | Réactivez l'équipement dans Jeedom, ou retirez le widget |

Un clic sur le bouton n'affiche que les widgets concernés. Si vous avez changé de module, [Remplacer des commandes](/docs/documentation/widgets/commandes-jeedom#remplacer) les corrige tous en une fois.

## Sauvegarder et transférer {#sauvegarder}

La **sauvegarde de Jeedom** contient déjà tout le plugin. Les exports servent à transférer une partie vers un autre Jeedom, ou à en garder une copie avant un gros changement.

| Quoi | Où |
|---|---|
| La **mise en page d'un appareil** | **Exporter**, dans les réglages de l'[équipement](./equipment/addEquipment.md#copier) |
| Tous les **widgets** | **Exporter** → **Widgets**, en bas de la configuration du plugin |
| Toutes les **personnalisations** faites dans l'application | **Exporter** → **Personnalisation**, au même endroit |
| Les **préférences de l'application** | Dans l'application : [Sauvegarde](/docs/documentation/app/preferences/backup) |

<Figures>
  <Figure src="/img/plugin/config-danger.webp" alt="La zone de dangers, en bas de la configuration du plugin" width="760px">En bas de la configuration du plugin</Figure>
</Figures>

**Importer** relit les fichiers de widgets et de personnalisations. Un widget du fichier **remplace** celui qui porte le même numéro (`id`).

:::warning Vers un autre Jeedom
Un widget désigne ses commandes par leur numéro. Sur un autre Jeedom, ces numéros ne correspondent plus : les commandes sont à choisir de nouveau.
:::

### Faire le ménage {#menage}

**Utilisation des widgets** → **Lister** montre :

- les widgets **non-utilisés**, qui ne sont sur aucun appareil ;
- les widgets **non-existants**, présents dans la page d'un appareil mais supprimés du plugin ;
- **tous** les widgets, avec le nombre de fois où chacun est utilisé.

### Repartir de zéro {#reinitialiser}

| Bouton | Ce que vous perdez |
|---|---|
| **Réinitialiser l'ensemble des équipements** | Les menus et les pages de **tous** vos appareils. Les widgets restent |
| **Supprimer tous les widgets** | **Tous** les widgets, et les menus et les pages de tous vos appareils |

:::danger
Ces deux actions sont définitives. Faites une sauvegarde de Jeedom avant.
:::

Pour un seul appareil, utilisez plutôt **Réinitialiser** dans [son assistant](./equipment/deviceConfig.md#enregistrer).

## Quelque chose ne marche pas {#depannage}

| Problème | À vérifier |
|---|---|
| L'application ne se connecte pas | Les [adresses de Jeedom](./configuration.md#adresses), et que l'équipement est **activé** |
| Elle se connecte à la maison, pas ailleurs | L'**adresse http externe** : ouvrez-la dans le navigateur du téléphone, sans le Wi-Fi |
| Les valeurs ne changent pas toutes seules, avec les DNS Jeedom | L'option **Activer le polling** de l'[équipement](./equipment/reglages.md#connexion) |
| L'équipement est grisé dans l'application | Il est [attaché à un autre appareil](./equipment/addEquipment.md#changer) |
| Un widget manque sur l'appareil | Qu'il est **actif**, [placé dans une page](./equipment/deviceConfig.md#widgets), et que l'assistant a été sauvegardé |
| Le démon indique « Address already in use » | [La réponse dans la FAQ](/docs/documentation/faq#qAddressUsed) |
| « Vous ne pouvez pas envoyer de notifications ! » dans la configuration | Un fichier du plugin manque : cliquez sur **Réinitialiser**, à côté du message |
| Le message « A lire » revient sans cesse | [La réponse dans la FAQ](/docs/documentation/faq#qWarning) |

### Les logs {#logs}

Le plugin écrit ce qu'il fait dans ses logs, accessibles en haut de sa page de configuration. Pour chercher un problème, passez le niveau sur **Debug**, refaites ce qui ne marche pas, puis regardez le log. **Remettez ensuite le niveau d'origine** : le mode Debug écrit beaucoup.

L'application a aussi [ses propres logs](/docs/documentation/app/pages/logs).

### Demander de l'aide {#aide}

À droite de la page du plugin :

- **Créer un post Community** ouvre un nouveau message sur le forum de Jeedom ;
- **Infos** prépare la description de votre installation, à copier dans ce message.

Un développeur peut aussi vous demander le fichier de votre équipement : bouton **Partager**, dans [ses réglages](./equipment/reglages.md#partager).
