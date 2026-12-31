---
title: Langue, mises à jour et debug
keywords: ["mise à jour", "langue", "anglais", "mode debug"]
---

## Mises à jour *(APK Android et ordinateurs)* {#updates}

Cette carte existe dans la version APK d'Android et sur ordinateur (Windows, macOS, Linux). Les versions du Play Store et de l'App Store sont mises à jour par leur Store.

- **Rechercher une mise à jour** : affiche la version installée et cherche la dernière version publiée.
- **Vérifier automatiquement** : cherche les nouvelles versions à l'ouverture de l'application, puis toutes les 12 heures au plus.
- **Installer sans demander** *(ordinateur)* : la mise à jour s'installe toute seule quand la fenêtre est fermée, puis l'application redémarre sans s'afficher. Demande de garder l'application près de l'horloge à la fermeture de la fenêtre.

Quand une version est disponible, l'application propose **Mettre à jour**, **Plus tard** ou **Ignorer cette version**. Elle est téléchargée depuis GitHub, vérifiée, puis installée ; l'application se ferme pendant l'installation. Sur Android, la première fois, le système demande d'autoriser JeeConnect à installer des applications inconnues.

## Langue

Langue de l'application : **Automatique** (celle de l'appareil), français, anglais, espagnol, catalan, allemand ou italien. Le changement s'applique tout de suite.

## Debug

<Figures>
  <Figure src="/img/app/prefDebug.png" alt="La carte Debug" width="360px" />
</Figures>

### Activer les logs

Enregistre l'activité de l'application dans un fichier, sur l'appareil.

:::warning
Les logs peuvent ralentir l'application : activez-les le temps de reproduire un problème, puis désactivez-les.
:::

### Accès aux logs

Affiche les [logs](/docs/documentation/app/pages/logs#les-logs-de-lapplication) enregistrés, à **partager** ou à **effacer**. Relisez-les avant de les publier : ils peuvent contenir l'adresse de votre Jeedom et votre clé API.

### Mesures de performance

- **Transitions entre les pages** *(Android)* : animations à l'ouverture des pages et au changement de menu du bas. Désactivez-les si l'application manque de fluidité.
- **Activer les mesures** : mesure la réactivité de l'application, en cas de lenteurs. Relancez l'application pour mesurer aussi le démarrage, utilisez-la normalement, puis revenez ici et appuyez sur **Actualiser** pour obtenir le rapport. **Partager** permet de l'envoyer avec votre demande d'aide, **Remettre à zéro** recommence les mesures.
