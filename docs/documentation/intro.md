---
title: Introduction
sidebar_position: 1
---


Le projet **Jeedom Connect** se compose de deux parties :

- un **plugin** pour Jeedom
- une **application** pour les téléphones et tablettes (Android, iOS) et les ordinateurs (Windows, macOS, Linux).  

Vous trouverez ici une documentation pour la mise en place et l'utilisation de ces deux éléments.

## Pour bien commencer {#getStarted}

Pour utiliser Jeedom Connect vous aurez besoin :

- Une installation fonctionnelle de Jeedom
- Le plugin Jeedom Connect disponible sur le Market Jeedom <a href="https://market.jeedom.com/index.php?v=d&p=market_display&id=4077" target="_blank"><img src='../../img/logo-MARKET.svg' width='10%' zoom="false" /></a>
- L'application Jeedom Connect :
  - **Android**, sur le Play Store <a href="https://play.google.com/store/apps/details?id=com.jeedomconnect.app" target="_blank"><img src="../../img/playstore.png" alt="Disponible sur Google Play" width="10%" zoom="false"/></a>
  - **iPhone / iPad**, sur l'App Store <a href="https://apps.apple.com/fr/app/jeeconnect/id1566533727" target="_blank"><img src="../../img/applestore.png" alt="Disponible sur l'App Store" width="10%" zoom="false"/></a>
  - **Ordinateur** (Windows, macOS, Linux), depuis la page [Téléchargement](/download), qui indique les versions disponibles

#### {#version-table}

Le plugin et l'application sortent ensemble, avec le même numéro de version : mettez-les à jour tous les deux. Si l'un des deux est trop ancien pour l'autre, un message vous demande de mettre à jour l'application (depuis votre Store, ou depuis l'application elle-même sur un ordinateur et avec l'APK Android) ou le plugin (depuis le Market Jeedom).

Il n'y a plus de version bêta depuis la 1.31.0 : une seule version, la même pour tout le monde. Les utilisateurs du canal bêta du Market reçoivent exactement la même version que ceux du canal stable.

:::note
Le système Android dispose de deux versions différentes :

- La version du Play Store
- La version APK, à télécharger sur <a href="https://github.com/JeedomConnect-Team/JeedomConnect/releases" target="_blank">GitHub</a>, qui dispose de [fonctionnalités](#features) supplémentaires

Ce sont deux applications distinctes : elles peuvent être installées ensemble sur un même appareil. Dans ce cas, connectez chacune à son propre équipement Jeedom Connect.
:::

### Pré-requis

| **Installation** | **Version**                     |
|-------------------|---------------------------------|
| Jeedom           | &ge; 4.2                        |
| ![Android](/img/android.svg) Android | &ge; 7 (Services Google requis) |
| ![iOS](/img/apple.svg) iOS         | &ge; 16                        |
| ![Windows](/img/windows.svg) Windows | 10 ou 11, 64 bits |
| ![macOS](/img/apple.svg) macOS | &ge; 13, Mac Intel ou Apple |
| ![Linux](/img/linux.svg) Linux | 64 bits (x86-64) : Debian &ge; 12, Ubuntu &ge; 22.04, Mint &ge; 21 ou équivalent |

## Fonctionnalités {#features}

| **Interface** | Android (Store) | Android (APK) | iOS | Ordinateur |
|---------------|------------------|---------------|-----|------------|
| Affichage et gestion des équipements domotiques et scénarios | ✅ | ✅ | ✅ | ✅ |
| Affichage et gestion des caméras | ✅ | ✅ | ✅ | ✅ |
| Historiques sous forme de graphique ou tableau | ✅ | ✅ | ✅ | ✅ |
| Sécuriser les actions avec données biométriques | ✅ | ✅ | ✅ | ✅ (1) |
| Personnalisation poussée de l'interface | ✅ | ✅ | ✅ | ✅ |
| Communication en WebSocket | ✅ | ✅ | ✅ | ✅ |
| [Sessions](/docs/documentation/app/multiJeedom#les-sessions) : plusieurs mises en page pour un même appareil | ✅ | ✅ | ✅ | ✅ |
| [Multi Jeedom](/docs/documentation/app/multiJeedom#multi-jeedom) : plusieurs Jeedom dans la même application | ✅ | ✅ | ✅ | ✅ |

| **Intégration** | Android (Store) | Android (APK) | iOS | Ordinateur |
|------------------|------------------|---------------|-----|------------|
| [Notifications Push](/docs/documentation/integration/notifications) | ✅ | ✅ | ✅ | ✅ (2) |
| [Géolocalisation](/docs/documentation/integration/geoloc) | ✅ | ✅ | ✅ | ✅ |
| [Informations et actions de l'appareil](/docs/documentation/integration/service) | ✅ | ✅ |     | ✅ |
| Alertes critiques iOS |     |     | ✅ |     |
| [Réception/Envoi de SMS](/docs/documentation/integration/service/actions#sms) |     | ✅ |     |     |
| [Nombre de pas](/docs/documentation/integration/service/android#steps) (Health Connect) |     | ✅ |     |     |
| [Reconnaissance vocale](/docs/documentation/integration/speechRecognition) | ✅ | ✅ | ✅ | ✅ |
| [Écoute du mot clé en arrière-plan](/docs/documentation/integration/speechRecognition#mot-cle) |     | ✅ |     | ✅ (3) |
| [Détection de visage](/docs/documentation/integration/service/camera-tablette) par la caméra de l'appareil |     | ✅ |     |     |
| [Diffusion de la caméra de l'appareil](/docs/documentation/integration/service/camera-tablette) (RTSP) |     | ✅ |     |     |
| Écran d'accueil (Launcher) | ✅ | ✅ |     |     |
| Deep Links | ✅ | ✅ | ✅ | ✅ |
| Raccourcis d'application | ✅ | ✅ | ✅ | ✅ |
| Raccourcis de paramètres rapides | ✅ | ✅ |     |     |
| Contrôles d'appareils par le système | ✅ | ✅ |     |     |
| [Android Auto](/docs/documentation/integration/car/connecter#android-auto) | ✅ |     |     |     |
| [Apple CarPlay](/docs/documentation/integration/car/connecter#carplay) |     |     | ✅ |     |
| Mise à jour depuis l'application, sans passer par un Store |     | ✅ |     | ✅ |

Sur un ordinateur :

- (1) avec Windows Hello, Touch ID, ou le mot de passe de la session (sous Linux : avec le paquet `.deb`).
- (2) les notifications arrivent tant que l'application est ouverte, même fenêtre fermée si elle reste près de l'horloge. Les autres sont affichées à sa prochaine ouverture (7 jours au plus).
- (3) sous Linux, il faut Debian 13, Ubuntu 24.04, Fedora 39 ou plus récent.

Les [voitures avec Android intégré](/docs/documentation/integration/car/connecter#android-integre) (*Android Automotive*, « Google intégré ») ont leur propre application JeeConnect, à installer depuis le Play Store de la voiture : elle fonctionne sans téléphone.

## Point fort / Point faible

Le plus **gros point** fort de JeedomConnect c'est que **tout est totalement personnalisable**, rendant alors les possibilités (*presque*) infinies !  

Le point faible ... et oui il y en a un... pour laisser la possibilité à chacun de faire ce qu'il veut, comme il veut, il faut mettre un peu la main à la pâte pour réaliser son besoin et avoir une interface complètement à soi !  

Le "plus long" c’est de savoir comment on souhaite organiser ses écrans : "ah mais non plutôt comme ça", "ah et ça là!", "un autre menu ? sous-menu ?", … au final il y a tellement de possibilités qu'il n'est pas surprenant de refaire quelques fois sa configuration pour finalement trouver LE truc qui nous convient ! mais généralement ... ça en vaut la peine !

## Prix

Le plugin, ainsi que l'application sont complètement **gratuits** et le resteront.  
L'équipe Jeedom Connect ne dispose d'aucun accord commercial ou financier avec qui que ce soit.  
Si l'application vous plaît et que vous souhaitez nous soutenir/offrir un café, c'est [par ici](/docs/donate) !  
