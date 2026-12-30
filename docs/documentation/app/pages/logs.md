---
title: Logs
---

Les **logs** sont les journaux techniques de Jeedom et de l'application. Ils servent surtout à comprendre un problème, ou à donner des précisions sur le forum.

<Figures>
  <Figure src="/img/app/pageLog.png" alt="Un log" width="300px" />
</Figures>

## Les logs de Jeedom

| Log | Où l'ouvrir |
|---|---|
| D'un **scénario** | [Page de détails](/docs/documentation/app/pages/details) du scénario → **Logs d'exécution**, ou un événement de la [Timeline](/docs/documentation/app/pages/timeline) |
| D'un **plugin** | Vue d'un plugin dans la page [Plugins](/docs/documentation/app/pages/plugins), ou un [message](/docs/documentation/app/pages/messages) de ce plugin |

Le log s'ouvre à la fin, sur les lignes les plus récentes. Si un plugin a plusieurs logs, choisissez le fichier en haut de la page.

Les boutons permettent d'actualiser le log, de le copier ou de le partager (de l'enregistrer, sur ordinateur).

:::info
Les logs des plugins sont réservés aux utilisateurs Jeedom qui ont le profil administrateur.
:::

## Les logs de l'application

L'application a aussi son propre log : connexions, erreurs, notifications... Activez-le d'abord dans `Préférences` → [Debug](/docs/documentation/app/preferences/misc#debug), puis reproduisez votre problème.

Il s'ouvre au même endroit, avec **Accès aux logs**, ou avec le bouton **Logs** de la [barre du haut](/docs/documentation/app/apparence/barre-du-haut#boutons-de-la-barre-du-haut).

Les lignes les plus récentes sont en haut. Les erreurs sont en rouge et les avertissements en jaune.

:::warning Avant de publier un log
Relisez-le et effacez ce qui est personnel : adresses, clés, noms.
:::
