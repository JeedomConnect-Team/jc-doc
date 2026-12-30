---
title: Intégration
sidebar_label: Vue d'ensemble
pagination_label: Intégration
description: "Ce que votre appareil et Jeedom peuvent faire ensemble : notifications, position, service, voix, voiture."
---

L'application n'affiche pas seulement votre maison : elle met aussi votre appareil au service de Jeedom. Jeedom peut vous prévenir, savoir où vous êtes, connaître la batterie du téléphone, lancer une action sur la tablette du salon ou s'afficher dans votre voiture.

Tout est **facultatif** et se règle appareil par appareil.

<LinkCards>
  <LinkCard to="/docs/documentation/integration/notifications" icon="bell-outline" title="Notifications">Messages, photos, boutons et questions envoyés par Jeedom</LinkCard>
  <LinkCard to="/docs/documentation/integration/geoloc" icon="map-marker-radius-outline" title="Géolocalisation">Savoir qui est à la maison, agir en partant ou en arrivant</LinkCard>
  <LinkCard to="/docs/documentation/integration/service" icon="cellphone-cog" title="L'appareil dans Jeedom">Ses informations, et les actions que Jeedom peut y lancer</LinkCard>
  <LinkCard to="/docs/documentation/integration/speechRecognition" icon="microphone-outline" title="Reconnaissance vocale">Parler à Jeedom, avec un bouton ou un mot clé</LinkCard>
  <LinkCard to="/docs/documentation/integration/car" icon="car-outline" title="Voiture">Android Auto, Apple CarPlay et voitures avec Android intégré</LinkCard>
  <LinkCard to="/docs/documentation/integration/distance" icon="earth" title="Hors de la maison">Caméras et pages web accessibles depuis l'extérieur</LinkCard>
</LinkCards>

## Que voulez-vous faire ? {#besoins}

| Vous voulez... | Voir |
|---|---|
| Être prévenu quand une porte s'ouvre, avec une photo | [Envoyer une notification](./notifications/envoyer.md) · [Envoyer des images](./notifications/images.md) |
| Répondre à une question de Jeedom depuis le téléphone | [Poser une question (Ask)](./notifications/envoyer.md#ask) |
| Éteindre la maison quand tout le monde est parti | [Géolocalisation](./geoloc/index.md) |
| Ouvrir le portail en arrivant | [Géolocalisation avec le tracking](./geoloc/index.md#geofencingTracking), ou depuis l'[écran de la voiture](./car/index.md) |
| Savoir quand la batterie du téléphone est faible | [Service Android](./service/android.md) |
| Faire parler la tablette du salon, allumer son écran | [Actions sur l'appareil](./service/actions.md) |
| Se servir d'une tablette murale comme caméra | [L'appareil comme caméra](./service/camera-tablette.md) |
| Voir ses caméras en direct loin de chez soi | [Caméras hors du réseau local](./cameraTurn.md) |

## Selon votre appareil {#appareils}

| | Android<br/>Play Store | Android<br/>APK | iPhone, iPad | Ordinateur |
|---|:-:|:-:|:-:|:-:|
| [Notifications](./notifications/index.md) | ✅ | ✅ | ✅ | ✅ |
| [Géolocalisation](./geoloc/index.md) | ✅ | ✅ | ✅ | Application ouverte |
| [Informations de l'appareil](./service/index.md) | ✅ | ✅ | Batterie, application ouverte | ✅ |
| [Actions sur l'appareil](./service/actions.md) | ✅ | ✅ | Application ouverte | ✅ |
| [SMS](./service/actions.md#sms), [nombre de pas](./service/android.md#steps), [appareil comme caméra](./service/camera-tablette.md) | | ✅ | | |
| [Bouton micro](./speechRecognition.md) | ✅ | ✅ | ✅ | ✅ |
| [Mot clé](./speechRecognition.md#mot-cle) | Application ouverte | ✅ | Application ouverte | ✅ |
| [Voiture](./car/index.md) | ✅ | | ✅ | |

La liste de toutes les fonctions, application comprise, est dans la [présentation](../intro.md#features).
