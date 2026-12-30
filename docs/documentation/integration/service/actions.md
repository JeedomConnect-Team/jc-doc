---
title: Actions sur l'appareil
description: "Choisir ce que Jeedom peut faire sur l'appareil, et s'en servir dans un scénario."
---

Jeedom peut lancer des actions sur vos appareils : ce sont des commandes de leur équipement, à utiliser dans un scénario comme n'importe quelle autre.

## Autoriser {#autoriser}

`Préférences` → `Service et actions` → `Actions` liste ce que Jeedom peut faire sur cet appareil. **Une action décochée est ignorée.**

<Figures>
  <Figure src="/img/app/actions.png" alt="La liste des actions autorisées sur Android" width="300px" />
</Figures>

| Action | Android | Ordinateur | À savoir |
|---|:-:|:-:|---|
| **Lancer une appli** (**un programme**) | ✅ | ✅ | Android : demande l'autorisation *Superposition sur d'autres applis*. Ordinateur : refusée à l'origine |
| **Afficher un pop-up** | ✅ | ✅ | Un message par-dessus l'écran |
| **Lire un texte** | ✅ | ✅ | La voix de l'appareil |
| **Jouer un son** | ✅ | ✅ | Une adresse, un fichier de Jeedom ou de l'appareil |
| **Allumer l'écran**, **éteindre l'écran** | ✅ | ✅ | Sur Android, éteindre l'écran demande de définir JeeConnect comme *application d'administration* |
| **Envoyer un SMS** | ✅ | | Version APK seulement |
| **Commande shell** (**Exécuter des commandes**) | ✅ | ✅ | Commande système. Ordinateur : refusée à l'origine. [Exemples](/docs/documentation/plugin/equipment/commands#shellexample) |

Sur un ordinateur, la même page montre aussi les **dernières exécutions**.

:::warning Programmes et commandes sur un ordinateur
Toute personne qui peut modifier votre Jeedom pourrait alors agir sur l'ordinateur avec vos droits. N'autorisez ces deux actions que si vous vous en servez.
:::

Sur iPhone et iPad, cette page n'existe pas : le système limite les actions, qui demandent que l'application soit ouverte.

Toutes les commandes, avec leurs champs et leurs conditions, sont dans [Commandes de l'équipement](/docs/documentation/plugin/equipment/commands).

## Quelques idées {#idees}

- **Annoncer** qu'une machine est terminée sur la tablette de la cuisine : commande `TTS`.
- **Réveiller** l'écran de la tablette murale quand quelqu'un passe : commande `Allumer l'écran`.
- **Faire sonner** un téléphone égaré : commande `Modifier Volume`, puis `Jouer un son`.
- **Changer de page** automatiquement, par exemple vers les caméras quand on sonne : commande `Afficher page`.

## Envoyer et recevoir des SMS {#sms}

Avec la **version APK** d'Android, un téléphone peut servir de passerelle SMS :

- **envoyer** : commande `Envoyer un SMS`, le numéro dans le titre et le texte dans le message ;
- **recevoir** : activez le déclencheur [`SMS reçu`](./android.md#declencheurs). Le texte et le numéro du dernier SMS arrivent dans l'équipement.

Google n'autorise pas ces fonctions dans la version du Play Store.
