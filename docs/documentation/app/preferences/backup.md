---
title: Sauvegarde et restauration
keywords: ["backup", "réinitialiser", "changement de téléphone", "nouveau téléphone", "restaurer"]
---

<Figures>
  <Figure src="/img/app/prefBackup.png" alt="La carte Sauvegarde et restauration" width="360px" />
</Figures>

Les réglages de l'application sont enregistrés sur l'appareil. La sauvegarde en envoie une copie **dans Jeedom**, avec l'équipement utilisé : pratique avant de changer de téléphone ou de réinstaller l'application.

## Sauvegarder

<Figures>
  <Figure src="/img/app/backupDialog.png" alt="Le contenu de la sauvegarde" width="330px" />
</Figures>

Donnez un nom à la sauvegarde (la date et l'heure par défaut) et choisissez son contenu :

- **Préférences de l'appli** : tous les réglages, les raccourcis d'application, les raccourcis rapides et la liste des Jeedom connectés ;
- **Paramètres de géolocalisation** ;
- **Historique des notifications** ;
- **Mise en page des grilles** : la disposition des [grilles avancées](/docs/documentation/app/mise-en-page/grille-avancee).

Les menus, les widgets et leurs personnalisations n'y sont pas : ils sont déjà dans le plugin, donc dans les sauvegardes de Jeedom.

:::caution
Avec les préférences ou les grilles, la sauvegarde contient la clé API de vos équipements : ne partagez pas ce fichier.
:::

## Sauvegarde auto

Sauvegarde tout, automatiquement : jamais (par défaut), tous les jours, toutes les semaines ou tous les mois. Elle a lieu à l'ouverture de l'application, si le délai est écoulé.

## Restaurer et gérer les sauvegardes

Affiche les sauvegardes, de la plus récente à la plus ancienne. Sélectionnez-en une puis appuyez sur **Restaurer**, ou supprimez-la avec la corbeille.

:::info Changer de téléphone
Les sauvegardes sont rangées par équipement. Sur le nouveau téléphone, connectez-vous d'abord au **même équipement** que l'ancien : ses sauvegardes apparaissent alors dans cette liste.
:::

Avec plusieurs Jeedom, la restauration les reconnecte aussi : voir [Sessions et multi Jeedom](/docs/documentation/app/multiJeedom#sauvegarde-et-restauration).

## Réinitialiser la configuration par défaut

Remet les réglages de l'application à leur valeur d'origine, et désactive la géolocalisation. Vos menus et vos widgets ne changent pas.
