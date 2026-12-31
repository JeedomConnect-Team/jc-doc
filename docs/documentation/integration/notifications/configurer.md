---
title: Configurer ses notifications
description: "Créer des canaux et des notifications, dans l'application ou dans le plugin, et prévenir plusieurs appareils."
keywords: ["push", "son", "sonnerie", "canal", "ne pas déranger"]
---

Les réglages se font **des deux côtés**, sur la même configuration :

- **dans l'application** : `Préférences` → `Notifications` → `Gestion des notifications`, pour cet appareil ;
- **dans le plugin** : le bouton **Assistant notification** (une bulle) sous l'équipement, ou `Notifications` → `Configurer` dans sa page.

<Figures>
  <Figure src="/img/app/prefNotifications.png" alt="La gestion des notifications dans l'application" width="300px">Dans l'application</Figure>
  <Figure src="/img/app/notifEdit.png" alt="Les réglages d'une notification" width="300px">Une notification</Figure>
</Figures>

<Figures>
  <Figure src="/img/plugin/notifications.png" alt="La fenêtre de configuration des notifications du plugin" width="760px">Dans le plugin</Figure>
</Figures>

Dans l'application, **+** ajoute un élément, un appui l'ouvre et un glissement sur le côté le supprime, après confirmation. Dans une notification, validez avec le ✓ de la barre du haut. Dans le plugin, terminez toujours par **Sauvegarder** : c'est à ce moment que les commandes sont créées.

## Les canaux {#canaux}

Un canal décide du bruit que fait une notification. Il n'existe pas sur iPhone.

*Exemple* : gardez `Défaut` pour l'essentiel, créez `Silence` pour ce qui ne doit pas vous déranger, et `Urgent` pour ce qui doit toujours s'entendre.

Une fois le canal créé, choisissez son comportement sur l'appareil :

- **Android** : la roue dentée du canal ouvre les réglages du téléphone. Vous y choisissez la sonnerie, la vibration, l'importance, et si le canal passe outre *Ne pas déranger*.
- **Ordinateur** : le son et l'importance se règlent dans l'application, dans la même liste.

Le canal `Défaut` ne peut être ni renommé ni supprimé.

## Les notifications {#notifications}

Chaque notification crée **une commande** de l'équipement, que vos scénarios utilisent. La première, `Notification`, existe d'office.

*Exemple* : `Notif urgente`, liée au canal `Urgent`, rouge, avec un bouton qui déclenche l'alarme.

<Figures>
  <Figure src="/img/plugin/notificationEdit.png" alt="Les réglages d'une notification dans le plugin" width="560px" />
</Figures>

### Réglages {#reglages}

| Réglage | Effet | Android | iPhone | Ordinateur |
|---|---|:-:|:-:|:-:|
| **Canal** | Son et discrétion ([voir](#canaux)) | ✅ | | ✅ |
| **Mettre à jour l'existante** | La nouvelle remplace la précédente : une seule est visible à la fois | ✅ | | ✅ |
| **Persistance** | La notification ne peut pas être balayée. Elle se retire en envoyant [`cancel`](./envoyer.md#retirer) | ✅ | | ✅ |
| **Alerte critique**, **Volume alerte** | Sonne même en mode silencieux ou *Ne pas déranger*, au volume choisi (de 0 à 1, 0.9 par défaut) | | ✅ | ✅ |
| **Dans la voiture** | S'affiche aussi sur l'[écran de la voiture](../car/configurer.md#notifications) | ✅ | ✅ | |
| **Couleur**, **Image** | Couleur et petite image de la notification. Sur iPhone, elles se voient dans la page [Notifications](/docs/documentation/app/pages/notifications) de l'application | ✅ | Dans l'application | ✅ |
| **Actions** | Jusqu'à 3 boutons, qui lancent une commande ou un scénario. Ils sont ignorés si la notification pose une [question](./envoyer.md#ask) | ✅ | ✅ | ✅ |

Sur Android, une alerte prioritaire se fait avec un canal : activez *Ignorer Ne pas déranger* dans ses réglages.

### Essayer une notification {#tester}

Dans l'application, le bouton **lecture** d'une notification l'envoie sur l'appareil. C'est le moyen le plus rapide de vérifier un son, une couleur ou l'autorisation du téléphone.

## Prévenir plusieurs appareils {#plusieurs}

Chaque appareil a ses propres notifications : Jeedom ne peut pas deviner lesquelles utiliser pour « tout le monde ». Vous créez donc vos propres groupes, par exemple `Notifier les parents` ou `Toute la famille`.

<Figures>
  <Figure src="/img/plugin/notificationsMultiples.png" alt="La fenêtre Notifications multiples du plugin" width="760px" />
</Figures>

<Steps>

1. Sur la page du plugin, ouvrez **Notifications multiples**.
2. **Ajouter** : donnez un nom au groupe.
3. **Cochez** la notification à utiliser pour chaque appareil. Plusieurs groupes peuvent partager la même.
4. **Sauvegarder** : la commande du groupe apparaît sur chaque équipement coché. Utilisez-la une seule fois, sur n'importe lequel.

</Steps>

## Notification des programmations {#programmations}

L'action **Me notifier** d'une [programmation](/docs/documentation/app/pages/programmation.md) utilise la notification choisie dans l'onglet **Programmation** de la fenêtre du plugin. Par défaut, c'est la première.

## Autres réglages de l'application {#general}

- **Suppression auto** efface de l'application les notifications de plus d'un jour, d'une semaine ou d'un mois.
- **Centrer le contenu** centre les textes dans la page [Notifications](/docs/documentation/app/pages/notifications).
