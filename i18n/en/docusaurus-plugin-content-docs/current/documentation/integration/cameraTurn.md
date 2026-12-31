---
id: cameraTurn
title: Cameras away from home
description: "Seeing your cameras in real time far from home, with a free relay or a subscription."
keywords: ["TURN", "STUN", "WebRTC", "camera on 4G", "camera from outside", "go2rtc"]
---

Away from home, a camera that uses the **Optimized video stream (go2rtc)** option is already shown, with a slight delay. A **relay** makes it instant and lets you talk with the [microphone](../widgets/types/camera.md): it is an online service through which your device and your Jeedom meet, without opening anything on your router. It is called a **TURN** relay.

**It is optional**, and useless on your local network.

## Which relay should I choose? {#choix}

| | No relay | Free | Subscription |
|---|---|---|---|
| **Video** | Slight delay | Real time | Real time |
| **Microphone** | | ✅ | ✅ |
| **Account to create** | | At Cloudflare, with a bank card | None |
| **Price** | Free | Free up to 1000 GB per month | About €6 per year |
| **Volume** | Unlimited | 1000 GB per month | 10 GB per month |
| **Web pages away from home** | 1 widget | 1 widget | [10 widgets](./webviewTunnel.md#quota) |

The video that goes through a relay is always **encrypted**.

## Where is it set? {#reglage}

<Tabs>
<TabItem value="app" label="In the app" default>

`Preferences` → **Cameras outside the LAN**.

<Figures>
  <Figure src="/img/app/subscription.png" alt="The Cameras outside the LAN page of the app" width="300px">Cameras outside the LAN</Figure>
</Figures>

</TabItem>
<TabItem value="plugin" label="In the plugin">

Management page of the plugin → **Services de streaming** (Streaming services), **TURN** part.

<Figures>
  <Figure src="/img/plugin/streamingTurn.png" alt="Streaming services, TURN part" width="760px">Streaming services</Figure>
</Figures>

</TabItem>
</Tabs>

The setting applies to your whole Jeedom: all the connected devices benefit from it.

| Button | Used to |
|---|---|
| **Test access** | Check that the relay answers |
| **Restart go2rtc** | Restart the program that handles the video. **To be done after changing the mode**, so that the new relay is used |

## Free, with your Cloudflare account {#gratuit}

<Steps>

1. Create a Cloudflare account and a relay, by following the [step-by-step tutorial](../../tutorials/cloudflare_turn.md).
2. Choose the **Free - my own Cloudflare account** mode.
3. Copy the **Turn Key ID** and the **API Token** given by Cloudflare, then save.
4. Tap **Restart go2rtc**, then **Test access**.

</Steps>

:::note The bank card
Cloudflare asks for one to turn on the service. It is only charged if you go beyond the 1000 free GB of the month, very far from a personal use.
:::

## With a subscription {#abonnement}

There is no account to create and no key to copy: the relay is provided by JeeConnect.

### Free trial {#essai}

The trial lasts **7 days**, with **4 GB** of video, without a bank card. It only starts when you tap **Start my free trial**, in the app or in the plugin.

:::warning Choose the right moment
Once started, the trial can't be paused or started again.
:::

### Subscribing {#sabonner}

The subscription is bought in the app, `Preferences` → **Cameras outside the LAN** → **Subscribe**. The payment goes through Google Play or the App Store: so you need the app installed from one of the two, on a phone or a tablet.

- The subscription is attached to **your Jeedom**, not to the phone.
- After changing phones or installing the app again, tap **Restore my purchases** to get it back without paying again.
- It is canceled in Google Play or in the App Store.

### Consumption {#consommation}

The app and the plugin show the days left in the trial or the current month, and the GB used. Only the videos watched away from home count.

### The relay no longer works {#bloque}

It stops when the volume is reached, when the trial is over or when the subscription is no longer active. A message in **Jeedom's message center** gives the reason, and disappears once the situation is settled.

| Reason | Solution |
|---|---|
| Volume of the month reached | Wait for the next month |
| Trial over | Subscribe, or switch to the free mode |
| Subscription expired or payment refused | Renew it in Google Play or the App Store |
