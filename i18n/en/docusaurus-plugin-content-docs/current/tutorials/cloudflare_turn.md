---
id: cloudflare_turn
title: Cloudflare relay for the cameras
description: "Creating a free TURN relay at Cloudflare, to see your cameras in real time far from home."
---

A **relay** lets you see in real time, far from home, the cameras that use the **Optimized video stream (go2rtc)** option. This guide explains how to create one at Cloudflare, free up to **1000 GB per month**.

:::info It is optional
Without a relay, these cameras are already shown away from home, with a slight delay and without the microphone. There is also a subscription, without an account to create: [compare the solutions](../documentation/integration/cameraTurn.md#choix).
:::

## What you need {#prerequis}

- A **Cloudflare account**, free, created in step 1.
- A **means of payment** (bank card or PayPal), which Cloudflare asks for to turn on the service. It is only charged if you go beyond the 1000 GB of the month.

:::note The screenshots are in French
Cloudflare's site follows the language of your browser: its buttons may have slightly different names on your screen.
:::

## 1. Creating a Cloudflare account {#compte}

Sign up on [dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up), with your e-mail address or a Google, Apple or GitHub account.

<Figures>
  <Figure src="/img/tutorials/cloudflare_turn_1.png" alt="Cloudflare's sign-up page" width="320px" />
</Figures>

## 2. Opening the page of the relays {#serveur}

In the menu on the left, unfold **Realtime**, then click **TURN Server**.

<Figures>
  <Figure src="/img/tutorials/cloudflare_turn_2.png" alt="The Realtime menu, then TURN Server" width="720px" />
</Figures>

The page is empty for now: click **Create** (*Créer*).

<Figures>
  <Figure src="/img/tutorials/cloudflare_turn_3.png" alt="The TURN Server page and its Create button" width="640px" />
</Figures>

## 3. Turning on the service {#activer}

The first time, Cloudflare presents Realtime and its free volume. Click **Get started** (*Commencer*).

<Figures>
  <Figure src="/img/tutorials/cloudflare_turn_4.png" alt="The presentation of Realtime" width="600px" />
</Figures>

Then enter your means of payment. The total to pay shown is **$0.00**.

<Figures>
  <Figure src="/img/tutorials/cloudflare_turn_5.png" alt="The means of payment asked for by Cloudflare" width="640px" />
</Figures>

## 4. Creating the relay {#creer}

Give it a name, for example `jeeconnect`, then click **Create** (*Créer*).

<Figures>
  <Figure src="/img/tutorials/cloudflare_turn_6.png" alt="The name of the TURN app" width="440px" />
</Figures>

Cloudflare shows the two pieces of information to copy: the **TURN Token ID** (*ID de jeton TURN*) and the **API Token** (*Jeton d'API*).

<Figures>
  <Figure src="/img/tutorials/cloudflare_turn_7.png" alt="The TURN Token ID and the API Token" width="420px" />
</Figures>

:::danger Copy the API token right away
It is shown **only once**. If you lose it, you have to create a new relay. Don't share it with anyone.
:::

## 5. Using it in JeeConnect {#jeeconnect}

<Tabs>
<TabItem value="plugin" label="In the plugin" default>

Management page of the plugin → **Services de streaming** (Streaming services), **TURN** part.

<Figures>
  <Figure src="/img/tutorials/cloudflare_turn_8.png" alt="The Cloudflare credentials in the plugin" width="760px" />
</Figures>

</TabItem>
<TabItem value="app" label="In the app">

`Preferences` → **Cameras outside the LAN**. The fields have the same names, without the word “Cloudflare”.

</TabItem>
</Tabs>

<Steps>

1. Choose the **Gratuit - mon propre compte Cloudflare** mode (**Free - my own Cloudflare account** in the app).
2. **Cloudflare Turn Key ID**: paste the **TURN Token ID**.
3. **Cloudflare API Token**: paste the **API Token**.
4. Save, then check with **Tester mes identifiants** (**Test access** in the app).
5. Click **Redémarrer go2rtc** (**Restart go2rtc** in the app), so that the new relay is used.

</Steps>

That's it: away from home, your cameras use the relay by themselves. To try it, turn off the Wi-Fi of your phone and open a camera.
