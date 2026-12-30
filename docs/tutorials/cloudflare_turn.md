---
id: cloudflare_turn
title: Relais Cloudflare pour les caméras
description: "Créer gratuitement un relais TURN chez Cloudflare, pour voir ses caméras en temps réel loin de chez soi."
---

Un **relais** permet de voir en temps réel, loin de chez vous, les caméras qui utilisent l'option **Flux vidéo optimisé (go2rtc)**. Ce guide explique comment en créer un chez Cloudflare, gratuit jusqu'à **1000 Go par mois**.

:::info C'est facultatif
Sans relais, ces caméras s'affichent déjà hors de chez vous, avec un léger retard et sans micro. Il existe aussi un abonnement, sans compte à créer : [comparer les solutions](../documentation/integration/cameraTurn.md#choix).
:::

## Ce qu'il vous faut {#prerequis}

- Un **compte Cloudflare**, gratuit, créé à l'étape 1.
- Un **moyen de paiement** (carte bancaire ou PayPal), que Cloudflare demande pour activer le service. Il n'est débité que si vous dépassez les 1000 Go du mois.

## 1. Créer un compte Cloudflare {#compte}

Inscrivez-vous sur [dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up), avec votre adresse e-mail ou un compte Google, Apple ou GitHub.

<Figures>
  <Figure src="/img/tutorials/cloudflare_turn_1.png" alt="La page d'inscription de Cloudflare" width="320px" />
</Figures>

## 2. Ouvrir la page des relais {#serveur}

Dans le menu de gauche, dépliez **Realtime**, puis cliquez sur **TURN Server**.

<Figures>
  <Figure src="/img/tutorials/cloudflare_turn_2.png" alt="Le menu Realtime, puis TURN Server" width="720px" />
</Figures>

La page est vide pour l'instant : cliquez sur **Créer**.

<Figures>
  <Figure src="/img/tutorials/cloudflare_turn_3.png" alt="La page Serveur TURN et son bouton Créer" width="640px" />
</Figures>

## 3. Activer le service {#activer}

La première fois, Cloudflare présente Realtime et son volume gratuit. Cliquez sur **Commencer**.

<Figures>
  <Figure src="/img/tutorials/cloudflare_turn_4.png" alt="La présentation de Realtime" width="600px" />
</Figures>

Indiquez ensuite votre moyen de paiement. Le total à payer affiché est de **0,00 $**.

<Figures>
  <Figure src="/img/tutorials/cloudflare_turn_5.png" alt="Le moyen de paiement demandé par Cloudflare" width="640px" />
</Figures>

## 4. Créer le relais {#creer}

Donnez-lui un nom, par exemple `jeedomconnect`, puis cliquez sur **Créer**.

<Figures>
  <Figure src="/img/tutorials/cloudflare_turn_6.png" alt="Le nom de l'application TURN" width="440px" />
</Figures>

Cloudflare affiche les deux informations à recopier : l'**ID de jeton TURN** et le **Jeton d'API**.

<Figures>
  <Figure src="/img/tutorials/cloudflare_turn_7.png" alt="L'ID de jeton TURN et le Jeton d'API" width="420px" />
</Figures>

:::danger Copiez le jeton d'API tout de suite
Il n'est affiché **qu'une seule fois**. Si vous le perdez, il faut créer un nouveau relais. Ne le partagez avec personne.
:::

## 5. L'utiliser dans JeeConnect {#jeeconnect}

<Tabs>
<TabItem value="plugin" label="Dans le plugin" default>

Page de gestion du plugin → **Services de streaming**, partie **TURN**.

<Figures>
  <Figure src="/img/tutorials/cloudflare_turn_8.png" alt="Les identifiants Cloudflare dans le plugin" width="760px" />
</Figures>

</TabItem>
<TabItem value="app" label="Dans l'application">

`Préférences` → **Caméras hors LAN**. Les champs portent les mêmes noms, sans le mot « Cloudflare ».

</TabItem>
</Tabs>

<Steps>

1. Choisissez le mode **Gratuit - mon propre compte Cloudflare**.
2. **Cloudflare Turn Key ID** : collez l'**ID de jeton TURN**.
3. **Cloudflare API Token** : collez le **Jeton d'API**.
4. Enregistrez, puis vérifiez avec **Tester mes identifiants** (**Tester l'accès** dans l'application).
5. Cliquez sur **Redémarrer go2rtc**, pour que le nouveau relais soit utilisé.

</Steps>

C'est terminé : hors de chez vous, vos caméras passent d'elles-mêmes par le relais. Pour l'essayer, coupez le Wi-Fi de votre téléphone et ouvrez une caméra.
