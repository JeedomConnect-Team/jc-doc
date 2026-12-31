---
id: cameraTurn
title: Caméras hors LAN
description: "Voir ses caméras en temps réel loin de chez soi, avec un relais gratuit ou par abonnement."
keywords: ["TURN", "STUN", "WebRTC", "caméra en 4G", "caméra à l'extérieur", "go2rtc"]
---

Loin de chez vous, une caméra qui utilise l'option **Flux vidéo optimisé (go2rtc)** s'affiche déjà, avec un léger retard. Un **relais** la rend instantanée et permet de parler avec le [micro](../widgets/types/camera.md) : c'est un service en ligne par lequel votre appareil et votre Jeedom se rejoignent, sans rien ouvrir sur votre box. On l'appelle un relais **TURN**.

**Il est facultatif**, et ne sert à rien sur votre réseau local.

## Quel relais choisir ? {#choix}

| | Aucun relais | Gratuit | Abonnement |
|---|---|---|---|
| **Vidéo** | Léger retard | Temps réel | Temps réel |
| **Micro** | | ✅ | ✅ |
| **Compte à créer** | | Chez Cloudflare, avec une carte bancaire | Aucun |
| **Prix** | Gratuit | Gratuit jusqu'à 1000 Go par mois | Environ 6 € par an |
| **Volume** | Sans limite | 1000 Go par mois | 10 Go par mois |
| **Pages web hors LAN** | 1 widget | 1 widget | [10 widgets](./webviewTunnel.md#quota) |

La vidéo qui passe par un relais est toujours **chiffrée**.

## Où se fait le réglage ? {#reglage}

<Tabs>
<TabItem value="app" label="Dans l'application" default>

`Préférences` → **Caméras hors LAN**.

<Figures>
  <Figure src="/img/app/subscription.png" alt="La page Caméras hors LAN de l'application" width="300px">Caméras hors LAN</Figure>
</Figures>

</TabItem>
<TabItem value="plugin" label="Dans le plugin">

Page de gestion du plugin → **Services de streaming**, partie **TURN**.

<Figures>
  <Figure src="/img/plugin/streamingTurn.png" alt="Services de streaming, partie TURN" width="760px">Services de streaming</Figure>
</Figures>

</TabItem>
</Tabs>

Le réglage vaut pour tout votre Jeedom : tous les appareils connectés en profitent.

| Bouton | Sert à |
|---|---|
| **Tester l'accès** | Vérifier que le relais répond |
| **Redémarrer go2rtc** | Relancer le programme qui gère la vidéo. **À faire après un changement de mode**, pour que le nouveau relais soit utilisé |

## Gratuit, avec votre compte Cloudflare {#gratuit}

<Steps>

1. Créez un compte Cloudflare et un relais, en suivant le [tutoriel pas à pas](../../tutorials/cloudflare_turn.md).
2. Choisissez le mode **Gratuit - mon propre compte Cloudflare**.
3. Copiez le **Turn Key ID** et l'**API Token** donnés par Cloudflare, puis enregistrez.
4. Appuyez sur **Redémarrer go2rtc**, puis sur **Tester l'accès**.

</Steps>

:::note La carte bancaire
Cloudflare en demande une pour activer le service. Elle n'est débitée que si vous dépassez les 1000 Go gratuits du mois, très loin d'un usage personnel.
:::

## Par abonnement {#abonnement}

Il n'y a ni compte à créer ni clé à copier : le relais est fourni par JeeConnect.

### Essai gratuit {#essai}

L'essai dure **7 jours**, avec **4 Go** de vidéo, sans carte bancaire. Il ne commence que lorsque vous touchez **Démarrer mon essai gratuit**, dans l'application ou dans le plugin.

:::warning Choisissez le bon moment
Une fois commencé, l'essai ne peut être ni mis en pause ni recommencé.
:::

### S'abonner {#sabonner}

L'abonnement s'achète dans l'application, `Préférences` → **Caméras hors LAN** → **S'abonner**. Le paiement passe par Google Play ou par l'App Store : il faut donc l'application installée depuis l'un des deux, sur un téléphone ou une tablette.

- L'abonnement est attaché à **votre Jeedom**, pas au téléphone.
- Après un changement de téléphone ou une réinstallation, touchez **Restaurer mes achats** pour le retrouver sans payer à nouveau.
- Il se résilie dans Google Play ou dans l'App Store.

### Consommation {#consommation}

L'application et le plugin affichent les jours restants de l'essai ou le mois en cours, et les Go utilisés. Seules les vidéos regardées hors de chez vous comptent.

### Le relais ne fonctionne plus {#bloque}

Il s'arrête quand le volume est atteint, quand l'essai est terminé ou quand l'abonnement n'est plus actif. Un message dans le **centre de messages de Jeedom** en donne la raison, et disparaît une fois la situation réglée.

| Raison | Solution |
|---|---|
| Volume du mois atteint | Attendre le mois suivant |
| Essai terminé | S'abonner, ou passer au mode gratuit |
| Abonnement expiré ou paiement refusé | Le renouveler dans Google Play ou l'App Store |
