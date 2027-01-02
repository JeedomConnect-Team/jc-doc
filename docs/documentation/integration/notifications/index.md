---
title: Notifications
sidebar_label: Vue d'ensemble
pagination_label: Notifications
keywords: ["notification push", "notifications push", "alerte"]
description: "Recevoir les messages de Jeedom sur le téléphone, la tablette, l'ordinateur et dans la voiture."
---

import MovedAnchors from '@site/src/components/Widgets/MovedAnchors';

<MovedAnchors dir="integration/notifications" to={{
  'les-canaux': 'configurer#canaux',
  'les-notifications': 'configurer#notifications',
  'comment-envoyer-une-notification-': 'envoyer',
  'comment-envoyer-une-notification-à-tous-les-appareils-': 'configurer#plusieurs',
  app: 'configurer',
  'options-denvoi': 'envoyer#options',
  'les-options-disponibles': 'envoyer#options',
  'syntaxe-1--dans-le-champ-titre': 'envoyer#titre',
  'syntaxe-2--dans-un-bloc-code': 'envoyer#code',
  'supprimer-une-notification-affichée-android': 'envoyer#retirer',
  'utilisation-avec-ask': 'envoyer#ask',
  'options-de-configuration-plugin': 'configurer#reglages',
  'envoyer-des-images': 'images',
}} />

Jeedom peut vous envoyer un message, comme il le ferait par SMS ou par e-mail : la porte s'est ouverte en votre absence, le lave-linge est terminé, quelqu'un sonne. Le message arrive même quand l'application est fermée, et peut contenir une photo, des boutons ou une question.

<Figures>
  <Figure src="/img/app/notifTray.png" alt="Des notifications de Jeedom dans le volet d'un téléphone" width="300px">Sur le téléphone</Figure>
  <Figure src="/img/app/pageNotifications.png" alt="La page Notifications de l'application" width="300px">Dans l'application</Figure>
</Figures>

<LinkCards>
  <LinkCard to="/docs/documentation/integration/notifications/configurer" icon="tune-variant" title="Configurer ses notifications">Canaux, couleur, image, boutons, plusieurs appareils</LinkCard>
  <LinkCard to="/docs/documentation/integration/notifications/envoyer" icon="send-outline" title="Envoyer une notification">Titre, page à ouvrir, question, retrait</LinkCard>
  <LinkCard to="/docs/documentation/integration/notifications/images" icon="image-outline" title="Envoyer des images">Une photo de caméra, un fichier</LinkCard>
  <LinkCard to="/docs/documentation/app/pages/notifications" icon="bell-outline" title="La page Notifications">Relire, répondre et effacer dans l'application</LinkCard>
</LinkCards>

## Première notification {#premiere}

Chaque équipement a déjà une notification, prête à l'emploi.

<Steps>

1. **Ouvrez un scénario** dans Jeedom et ajoutez une action.
2. **Choisissez la commande** `Notification` de votre équipement JeeConnect.
3. **Écrivez le message**, et un titre si vous le souhaitez.
4. **Lancez le scénario** : la notification arrive sur l'appareil.

</Steps>

Rien n'arrive ? Vérifiez que les notifications de JeeConnect sont autorisées dans les réglages de l'appareil, puis envoyez un essai depuis l'application avec le [bouton **Tester**](./configurer.md#tester).

## Trois mots à connaître {#vocabulaire}

| | Ce que c'est | Exemple |
|---|---|---|
| **Notification** | Un modèle de message : une couleur, une image, des boutons. Chaque notification devient **une commande** de l'équipement | `Notif urgente`, rouge, avec un bouton *Alarme maison* |
| **Canal** | La façon dont l'appareil réagit : sonnerie, vibration, discrétion. Plusieurs notifications peuvent partager un canal | `Silence`, sans aucun son |
| **Options d'envoi** | Ce que vous ajoutez au moment de l'envoi | La page à ouvrir, une photo |

Vous réglez donc les canaux et les notifications une fois pour toutes, puis vos scénarios utilisent les commandes.

## Selon l'appareil {#appareils}

| | Android | iPhone, iPad | Ordinateur |
|---|---|---|---|
| **Son et discrétion** | Dans les réglages du téléphone, canal par canal | Son du système, ou [alerte critique](./configurer.md#reglages) | Dans l'application, canal par canal |
| **Application fermée** | La notification arrive | La notification arrive | Elle s'affiche à la prochaine ouverture |
| **Répondre à une question** | Dans la notification ou dans l'application | Dans la notification (appui long) ou dans l'application | Dans la notification ou dans l'application |
| **En voiture** | [Android Auto, Android intégré](../car/configurer.md#notifications) | [CarPlay](../car/configurer.md#notifications) (iOS 18.4 ou plus récent) | |

### Sur un ordinateur {#ordinateur}

Les notifications arrivent tant que l'application est ouverte. Pour les recevoir sans garder la fenêtre à l'écran, activez **Rester dans la zone de notification** (**Rester dans la barre des menus** sur Mac) dans `Préférences` → `Démarrage et zone de notification` : l'application reste ouverte près de l'horloge quand vous fermez sa fenêtre. [Plus d'infos](../service/ordinateur.md)

Ce que vous avez manqué s'affiche à la prochaine ouverture : les 5 plus récentes, plus les alertes critiques, les notifications persistantes et les questions encore sans réponse. Jeedom les garde 7 jours au plus.
