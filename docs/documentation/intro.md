---
title: Découvrir JeeConnect
sidebar_label: Introduction
pagination_label: Introduction
description: "JeeConnect affiche et pilote votre maison Jeedom depuis un téléphone, une tablette, un ordinateur ou une voiture. Ce qu'il fait, ce qu'il faut, et par où commencer."
---

import Screens from '@site/src/components/Screens';

**JeeConnect** affiche et pilote votre maison Jeedom depuis vos téléphones, vos tablettes, vos ordinateurs et votre voiture. Vous composez vos pages comme vous le voulez. Le plugin et l'application sont gratuits.

<Screens />

## Un plugin et une application {#principe}

JeeConnect est en deux parties, qui travaillent ensemble :

<LinkCards>
  <LinkCard to="/docs/documentation/plugin" icon="puzzle-outline" title="Le plugin">S'installe dans Jeedom. Il connaît vos appareils, vos widgets et le contenu de vos pages.</LinkCard>
  <LinkCard to="/docs/documentation/app" icon="cellphone" title="L'application">S'installe sur chaque appareil. Elle affiche vos pages et envoie vos commandes à Jeedom.</LinkCard>
</LinkCards>

Chaque appareil a son **équipement** dans le plugin, avec ses propres pages. Les **widgets**, eux, sont communs : une lampe créée une fois s'utilise partout.

## Des pages qui vous ressemblent {#personnalisation}

Couleurs, fond d'écran, menus, place et taille de chaque élément : tout se règle, appareil par appareil. Une tablette murale n'a pas besoin de montrer la même chose que votre téléphone.

<Figures>
  <Figure src="/img/gallery/sunset.webp" alt="Une page d'accueil aux couleurs du soir : météo, mode de la maison, énergie, lumières" width="150px">Accueil</Figure>
  <Figure src="/img/gallery/gradients.webp" alt="Une page en vignettes, chacune avec son dégradé de couleurs" width="150px">Vignettes</Figure>
  <Figure src="/img/gallery/security.webp" alt="Une page Sécurité : caméra, alarme, sirène et serrures" width="150px">Sécurité</Figure>
  <Figure src="/img/gallery/kitchen.webp" alt="Une page Cuisine : minuteurs, lumières, store et lave-vaisselle" width="150px">Cuisine</Figure>
</Figures>

D'autres idées dans la [galerie](/showcase), et la marche à suivre dans [Changer l'apparence](/docs/documentation/app/apparence).

:::tip Prenez votre temps
Avec autant de choix, on refait souvent sa mise en page une fois ou deux avant de trouver la bonne : c'est normal. Commencez par une ou deux pages, puis complétez.
:::

## Plus qu'une télécommande {#possibilites}

<LinkCards>
  <LinkCard to="/docs/documentation/widgets/catalogue" icon="widgets" title="Plus de 60 widgets">Lumières, volets, chauffage, énergie, alarme, caméras, scénarios...</LinkCard>
  <LinkCard to="/docs/documentation/app/pages/overview" icon="file-document-multiple-outline" title="Des pages toutes faites">Pièces, scénarios, batteries, santé de Jeedom, historique</LinkCard>
  <LinkCard to="/docs/documentation/integration/notifications" icon="bell-outline" title="Notifications">Des messages avec photo, boutons et questions</LinkCard>
  <LinkCard to="/docs/documentation/integration/geoloc" icon="map-marker-radius-outline" title="Géolocalisation">Agir quand vous partez ou arrivez</LinkCard>
  <LinkCard to="/docs/documentation/integration/speechRecognition" icon="microphone-outline" title="Voix">Parler à Jeedom, avec un bouton ou un mot clé</LinkCard>
  <LinkCard to="/docs/documentation/integration/car" icon="car-outline" title="Voiture">Ouvrir le portail depuis l'écran de bord</LinkCard>
  <LinkCard to="/docs/documentation/app/preferences/security" icon="shield-lock-outline" title="Sécurité">Empreinte, visage ou code pour les actions sensibles</LinkCard>
  <LinkCard to="/docs/documentation/app/multiJeedom" icon="account-switch" title="Plusieurs Jeedom">Et plusieurs mises en page sur un même appareil</LinkCard>
</LinkCards>

## Pour bien commencer {#getStarted}

<Steps>

1. **Installez le plugin** JeeConnect dans Jeedom, depuis le [Market](https://market.jeedom.com/index.php?v=d&p=market_display&id=4077).
2. **Installez l'application** sur votre appareil, depuis la page [Téléchargement](/download).
3. **Reliez les deux** : ajoutez un appareil dans le plugin, puis scannez son QR code avec l'application.

</Steps>

Le guide [Premiers pas](./firststeps.md) vous accompagne jusqu'à votre première page.

### Ce qu'il vous faut {#compatibilite}

<Options>
<Option name="Jeedom">Version 4.2 ou plus récente.</Option>
<Option name="Android">Android 7 ou plus récent, avec les services Google. Sur [Google Play](https://play.google.com/store/apps/details?id=com.jeedomconnect.app), ou avec l'[APK](#apk).</Option>
<Option name="iPhone et iPad">iOS 16 ou plus récent. Sur l'[App Store](https://apps.apple.com/fr/app/jeeconnect/id1566533727).</Option>
<Option name="Windows">Windows 10 ou 11, 64 bits.</Option>
<Option name="macOS">macOS 13 ou plus récent, Mac Intel ou Apple.</Option>
<Option name="Linux">PC ou Raspberry Pi, 64 bits : Debian 12, Ubuntu 22.04, Mint 21, Raspberry Pi OS 12 ou plus récents.</Option>
<Option name="Voiture">[Android Auto, Apple CarPlay ou Android intégré](/docs/documentation/integration/car/connecter).</Option>
</Options>

Les versions pour ordinateur sont sur la page [Téléchargement](/download).

### Gardez les deux à jour {#version-table}

Le plugin et l'application sortent **ensemble, avec le même numéro de version**. Mettez-les à jour tous les deux : le plugin depuis Jeedom, l'application depuis votre Store, ou depuis l'application elle-même sur un ordinateur et avec l'APK. Si l'un devient trop ancien pour l'autre, un message vous le dit.

Il n'y a pas de version bêta : tout le monde reçoit la même version. Les nouveautés sont dans le [changelog](/docs/changelog/stable).

### Android : Google Play ou APK ? {#apk}

- **Google Play** convient à presque tout le monde, et c'est la seule version qui fonctionne avec Android Auto.
- **L'APK**, à prendre sur la page [Téléchargement](/download), ajoute ce que Google Play n'accepte pas : SMS, nombre de pas, mot clé en arrière-plan, appareil utilisé comme caméra.

Ce sont deux applications distinctes. Vous pouvez installer les deux sur le même appareil, chacune avec son propre équipement.

## Ce que fait l'application sur chaque appareil {#features}

Partout, vous retrouvez :

<Checks>
  <Check>Vos équipements, vos scénarios et vos [caméras](/docs/documentation/widgets/types/camera)</Check>
  <Check>Les [historiques](/docs/documentation/app/pages/history), en courbe ou en tableau</Check>
  <Check>Toute la [personnalisation](/docs/documentation/app/apparence) des pages</Check>
  <Check>Les [notifications](/docs/documentation/integration/notifications) de Jeedom (1)</Check>
  <Check>La [reconnaissance vocale](/docs/documentation/integration/speechRecognition)</Check>
  <Check>Les actions protégées par [empreinte ou visage](/docs/documentation/app/preferences/security) (2)</Check>
  <Check>Les [sessions](/docs/documentation/app/multiJeedom#les-sessions) et le [multi Jeedom](/docs/documentation/app/multiJeedom#multi-jeedom)</Check>
  <Check>Les [raccourcis d'application](/docs/documentation/app/preferences/shortcuts)</Check>
</Checks>

Le reste dépend de l'appareil :

<Compare>

| | Android<br/>Google Play | Android<br/>APK | iPhone,<br/>iPad | Ordinateur |
|---|:-:|:-:|:-:|:-:|
| [Géolocalisation](/docs/documentation/integration/geoloc) | ✅ | ✅ | ✅ | Application ouverte |
| [Informations de l'appareil](/docs/documentation/integration/service) | ✅ | ✅ | Batterie, application ouverte | ✅ |
| [Actions sur l'appareil](/docs/documentation/integration/service/actions) | ✅ | ✅ | Application ouverte | ✅ |
| [Mot clé](/docs/documentation/integration/speechRecognition#mot-cle) en arrière-plan | | ✅ | | ✅ (3) |
| [Android Auto](/docs/documentation/integration/car/connecter#android-auto) | ✅ | | | |
| [Apple CarPlay](/docs/documentation/integration/car/connecter#carplay) | | | ✅ | |
| [Alertes critiques](/docs/documentation/integration/notifications/configurer#reglages) | | | ✅ | |
| [Tuiles des réglages rapides](/docs/documentation/app/preferences/shortcuts#quickTiles) | ✅ | ✅ | | |
| [Contrôles d'appareils](/docs/documentation/widgets/reglages#android) d'Android | ✅ | ✅ | | |
| Écran d'accueil de l'appareil (*launcher*) | ✅ | ✅ | | |
| [SMS](/docs/documentation/integration/service/actions#sms) | | ✅ | | |
| [Nombre de pas](/docs/documentation/integration/service/android#steps) | | ✅ | | |
| [Appareil utilisé comme caméra](/docs/documentation/integration/service/camera-tablette), détection de visage | | ✅ | | |
| Mise à jour depuis l'application | | ✅ | | ✅ |

</Compare>

1. Sur un ordinateur, elles arrivent tant que l'application est ouverte, même fenêtre fermée si elle reste près de l'horloge. Les autres s'affichent à la prochaine ouverture (7 jours au plus).
2. Sur un ordinateur : Windows Hello, Touch ID ou le mot de passe de la session (sous Linux, avec le paquet `.deb`).
3. Sous Linux, il faut Debian 13, Ubuntu 24.04, Fedora 39 ou plus récent.

Les [voitures avec Android intégré](/docs/documentation/integration/car/connecter#android-integre) (« Google intégré ») ont leur propre application JeeConnect : elle fonctionne sans téléphone.

## Gratuit {#prix}

Le plugin et l'application sont **gratuits**, et le resteront. L'équipe n'a d'accord commercial ou financier avec personne.

Un seul service est payant, et il est facultatif : le [relais par abonnement](/docs/documentation/integration/cameraTurn#abonnement), pour voir ses caméras en temps réel loin de chez soi sans rien configurer. Un relais gratuit existe aussi.

Si JeeConnect vous plaît, vous pouvez [nous offrir un café](/docs/donate).

## La suite {#suite}

<LinkCards>
  <LinkCard to="/docs/documentation/firststeps" icon="login" title="Premiers pas">De l'installation à votre première page</LinkCard>
  <LinkCard to="/showcase" icon="image-outline" title="Galerie">Des pages de tous les styles, pour trouver des idées</LinkCard>
  <LinkCard to="/docs/tutorials" icon="format-list-checks" title="Tutoriels">Des guides pas à pas et des exemples de la communauté</LinkCard>
  <LinkCard to="/docs/help" icon="forum-outline" title="Besoin d'aide ?">La FAQ, puis le forum de Jeedom</LinkCard>
</LinkCards>
