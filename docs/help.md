---
title: Besoin d'aide ?
description: "Trouver la réponse à un problème courant, ou la demander sur le forum avec les informations de votre installation."
keywords: ["contact", "support", "forum", "signaler un bug", "poser une question", "problème", "assistance"]
---

La plupart des problèmes ont déjà leur réponse ici. Et si la vôtre manque, le forum vous répond.

<SearchLink>Rechercher dans la documentation</SearchLink>

## Que se passe-t-il ? {#problemes}

<LinkCards>
  <LinkCard to="/docs/documentation/plugin/outils#depannage" icon="connection" title="Je n'arrive pas à me connecter">À la maison, ou seulement à l'extérieur</LinkCard>
  <LinkCard to="/docs/documentation/faq#qConnexion" icon="clock-outline" title="Les états ne changent pas">Les valeurs affichées restent en retard sur Jeedom</LinkCard>
  <LinkCard to="/docs/documentation/faq#qVersion" icon="package-variant" title="Une version plus récente est demandée">Le plugin ou l'application est à mettre à jour</LinkCard>
  <LinkCard to="/docs/documentation/plugin/equipment/add-equipment#changer" icon="cellphone" title="J'ai changé de téléphone">Retrouver ses pages sur le nouveau</LinkCard>
  <LinkCard to="/docs/documentation/plugin/outils#corriger" icon="widgets" title="Des widgets sont en erreur">Une commande a disparu, un équipement est désactivé</LinkCard>
  <LinkCard to="/docs/documentation/integration/notifications#premiere" icon="bell-outline" title="Je ne reçois pas les notifications">Vérifier les autorisations et faire un essai</LinkCard>
  <LinkCard to="/docs/documentation/faq#qCamera" icon="cctv" title="Ma caméra ne s'affiche pas">Le bon réglage, à la maison et ailleurs</LinkCard>
  <LinkCard to="/docs/documentation/faq#qGeofenceDelay" icon="map-marker-radius-outline" title="Mon arrivée est détectée en retard">Pourquoi, et comment aller plus vite</LinkCard>
</LinkCards>

Rien qui ressemble à votre cas ? Parcourez toute la [FAQ](/docs/documentation/faq), ou le tableau [Quelque chose ne marche pas](/docs/documentation/plugin/outils#depannage).

## Avant de demander {#avant}

<Checks>
  <Check>Le plugin **et** l'application sont [à jour](/docs/documentation/intro#version-table)</Check>
  <Check>Le problème revient après avoir fermé puis rouvert l'application</Check>
  <Check>La commande fonctionne dans Jeedom lui-même</Check>
  <Check>Le sujet n'existe pas déjà sur le [forum](https://community.jeedom.com/tag/plugin-jeedomconnect)</Check>
</Checks>

## Demander sur le forum {#forum}

Passez par le plugin ou par l'application : le message est **déjà préparé**, avec les informations dont nous avons besoin pour vous répondre.

<Tabs>
<TabItem value="plugin" label="Depuis Jeedom" default>

<Steps>

1. Ouvrez la page du plugin JeeConnect.
2. À droite, cliquez sur **Créer un post Community**.
3. Le forum s'ouvre sur un brouillon : écrivez votre demande **au-dessus** des informations, puis publiez.

</Steps>

<Figures>
  <Figure src="/img/plugin/management.webp" alt="La page du plugin, avec le bouton Créer un post Community à droite" width="760px" />
</Figures>

</TabItem>
<TabItem value="app" label="Depuis l'application">

<Steps>

1. Dans le menu principal, ouvrez **A propos**.
2. Touchez **Obtenir de l'aide**, puis **Créer un post sur Community**.
3. Le forum s'ouvre sur un brouillon : écrivez votre demande **au-dessus** des informations, puis publiez.

</Steps>

<Figures>
  <Figure src="/img/app/about.webp" alt="La fenêtre A propos et son bouton Obtenir de l'aide" width="280px" />
</Figures>

</TabItem>
</Tabs>

<details>
<summary>Que contiennent ces informations ?</summary>

Les versions de Jeedom, du plugin et de l'application, l'état du démon, la page Santé de Jeedom, et la liste de vos équipements JeeConnect avec leur nom, leur appareil et leur type de connexion. Ni clé API, ni mot de passe. Laissez-les en place : sans elles, nous ne pouvons pas vous répondre.

</details>

## Pour une réponse rapide {#conseils}

**Un sujet par problème**, avec :

<Options>
<Option name="Un titre précis">« Le volet du salon reste ouvert dans l'application » plutôt que « Ça ne marche pas ».</Option>
<Option name="Ce qui se passe">Ce que vous avez fait, ce que vous attendiez, et ce qui est arrivé.</Option>
<Option name="Où et quand">L'appareil concerné, à la maison ou à l'extérieur, et depuis quand.</Option>
<Option name="Une capture d'écran">De l'application, ou du réglage dans Jeedom.</Option>
<Option name="Le log">Celui du [plugin](/docs/documentation/plugin/outils#logs) si le problème vient de Jeedom, ou celui de [l'application](/docs/documentation/app/pages/logs#les-logs-de-lapplication).</Option>
</Options>

:::warning Relisez avant de publier
Le forum est public. Ne montrez jamais une **clé API** ni un **QR code**, qui donnent accès à votre Jeedom, et effacez les adresses et les noms dans les captures et les logs.
:::

## Une idée, une envie de participer ? {#participer}

<LinkCards>
  <LinkCard to="https://community.jeedom.com/tag/plugin-jeedomconnect" icon="forum-outline" title="Le forum">Proposer une idée, montrer ses pages, aider les autres</LinkCard>
  <LinkCard to="/docs/tutorials" icon="format-list-checks" title="Les tutoriels">Des guides, et les exemples de la communauté</LinkCard>
  <LinkCard to="/docs/donate" icon="heart-outline" title="Nous soutenir">Offrir un café, ou aider autrement</LinkCard>
</LinkCards>
