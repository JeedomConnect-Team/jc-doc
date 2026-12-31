---
title: Service Android
description: "Le service qui relie en permanence un téléphone ou une tablette Android à Jeedom."
keywords: ["nombre de pas", "capteurs du téléphone", "wifi", "SMS", "appel", "alarme du réveil"]
---

Le service tourne en tâche de fond et garde l'appareil relié à Jeedom, que l'application soit affichée, en arrière-plan ou fermée.

<Figures>
  <Figure src="/img/app/service.png" alt="La gestion du service" width="300px">Le service</Figure>
  <Figure src="/img/app/serviceTriggers.png" alt="La liste des déclencheurs" width="300px">Les déclencheurs</Figure>
</Figures>

## Mettre en route {#activer}

<Steps>

1. Ouvrez `Préférences` → `Service et actions` → `Gestion du service`, et activez le service.
2. Avec **Optimisation batterie**, excluez JeeConnect des économies d'énergie.
3. Dans **Déclencheurs**, activez ceux dont vous avez besoin.

</Steps>

Une notification reste affichée tant que le service est actif : Android l'impose. Vous pouvez changer son **titre**, son **message** et y montrer ou non l'image de l'application.

## Les déclencheurs {#declencheurs}

| Déclencheur | Les informations partent... |
|---|---|
| **Périodique** | Toutes les X minutes (0 : désactivé) |
| **Démarrage de l'appareil** | Après le démarrage, une fois l'appareil déverrouillé |
| **Connectivité changée** | Au changement de réseau, par exemple du réseau mobile au Wi-Fi |
| **Chargeur branché**, **débranché** | Quand le chargeur est branché ou retiré |
| **Batterie faible**, **OK** | Quand la batterie passe sous 15 % environ, ou remonte |
| **Écran éteint**, **allumé** | Quand l'écran change d'état |
| **Bluetooth connecté**, **déconnecté** | À la connexion d'un appareil Bluetooth, et quand il n'y en a plus aucun |
| **Prochaine alarme changée** | Quand l'heure du prochain réveil change |
| **Volume changé** | Quand un volume est modifié |
| **SMS reçu** *(version APK)* | À la réception d'un SMS. Son texte et son numéro vont dans les commandes `Dernier message SMS` et `Dernier numéro SMS` |

*Exemple* : pour savoir si le téléphone est sur le Wi-Fi de la maison, **Connectivité changée** suffit.

:::warning
Chaque déclencheur sollicite la batterie. N'activez que ceux qui servent à un scénario.
:::

## Batterie {#batterie}

Pour économiser l'énergie, Android arrête les applications en arrière-plan. La ligne **Optimisation batterie** exclut JeeConnect de ces économies. Certaines marques ont leur propre réglage en plus : cherchez « démarrage automatique » ou « activité en arrière-plan » dans les réglages du téléphone.

## Prochaine alarme {#alarmes}

La commande `Prochaine alarme` peut venir de n'importe quelle application : réveil, agenda, sport... **Applications d'alarme** choisit celles qui comptent, pour qu'un rendez-vous de l'agenda ne passe pas pour un réveil.

## Nombre de pas {#steps}

:::note
Cette option n'est disponible que dans la **version APK**. Elle n'est pas encore dans la version du Play Store.
:::

La ligne **Nombre de pas** envoie les pas effectués depuis minuit dans la commande `Nombre de pas`. Ils viennent de **Health Connect**, l'espace de données de santé d'Android. Il faut :

- **Health Connect** : inclus dans Android 14 et plus récent, à installer depuis le Play Store sur Android 9 à 13 ;
- **l'autorisation** de lire les pas, y compris en arrière-plan, demandée à l'activation ;
- **une application de sport ou de santé** qui y enregistre vos pas : Samsung Health, Google Fit, Fitbit, celle de votre montre... Vous obtenez le même total que dans cette application.

Un appui sur la ligne ouvre Health Connect, pour gérer les autorisations.

:::info Quand les pas sont-ils envoyés ?
Avec les autres informations, à chaque déclencheur (sauf `SMS reçu`). Pour un suivi régulier, activez **Périodique**. Les applications de santé écrivent par paquets : le nombre peut rester fixe un moment, puis augmenter d'un coup.
:::
