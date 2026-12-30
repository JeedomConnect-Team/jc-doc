---
title: FAQ
description: "Les réponses aux questions les plus fréquentes sur l'application et le plugin."
---

Les questions les plus fréquentes, par thème. Si quelque chose ne marche pas dans Jeedom, voyez aussi le tableau [Quelque chose ne marche pas](./plugin/outils.md#depannage).

## Installation et mises à jour {#installation}

### Comment télécharger l'application ? {#qOU}

- **Téléphone ou tablette** : sur le [Play Store](https://play.google.com/store/apps/details?id=com.jeedomconnect.app) pour Android, sur l'[App Store](https://apps.apple.com/app/id1566533727) pour iPhone et iPad.
- **Ordinateur** (Windows, macOS, Linux) et **version APK** d'Android : sur la page [Téléchargement](/download).

La version APK contient quelques fonctions que le Play Store n'accepte pas, comme les SMS ou le nombre de pas : [la comparaison](./intro.md#features).

### « Cette application requiert une version plus récente du plugin » {#qVersion}

Le plugin et l'application sortent ensemble, avec le **même numéro de version**. Ce message indique que l'un des deux est en retard :

| Message | À faire |
|---|---|
| L'application requiert une version plus récente **du plugin** | Mettre à jour le plugin, dans le centre de mise à jour de Jeedom. Un administrateur peut aussi accepter la mise à jour proposée par l'application |
| Le plugin requiert une version plus récente **de l'application** | Mettre à jour l'application, depuis votre Store ou la page [Téléchargement](/download) |

Les deux versions sont affichées dans l'application, menu principal → **A propos**.

<Figures>
  <Figure src="/img/app/about.webp" alt="La fenêtre A propos, avec les versions de l'application et du plugin" width="280px" />
</Figures>

### J'étais bêta-testeur, que dois-je faire ? {#qBeta}

Il n'y a plus de version bêta depuis la 1.31.0 : les nouveautés arrivent directement dans la version publiée, la même pour tout le monde. Vos réglages sont conservés.

| Vous utilisiez | À faire |
|---|---|
| **Le plugin** (Market Jeedom) | Rien : le canal bêta reçoit la même version que le canal stable. Vous pouvez repasser en stable dans le centre de mise à jour de Jeedom |
| **Android** (Play Store) | Rien. Vous pouvez quitter le [programme de test](https://play.google.com/apps/testing/com.jeedomconnect.app), ce n'est pas obligatoire |
| **iPhone** (TestFlight) | Installer l'application depuis l'[App Store](https://apps.apple.com/app/id1566533727) : elle remplace la version TestFlight, qui n'est plus mise à jour |
| **L'APK Android** (GitHub) | Rien : il est toujours publié sur [GitHub](https://github.com/JeedomConnect-Team/JeedomConnect/releases) |

## Connexion {#connexion}

### Quelle est la différence entre http, polling et websocket ? {#qConnexion}

Ce sont trois façons pour l'application de recevoir les changements de Jeedom.

- **Http** : le mode d'origine. Il ne demande aucun réglage et convient dans la plupart des cas.
- **Polling** : à activer si les états ne se mettent pas à jour tout seuls, ou si vous utilisez les DNS Jeedom.
- **Websocket** : le plus rapide et le plus stable, mais il faut configurer votre réseau pour s'en servir à l'extérieur. Impossible avec les DNS Jeedom.

Le tutoriel [Connexion HTTP/Websocket](/docs/tutorials/connection) les compare et explique comment changer.

### « Un autre appareil utilise cet équipement » {#qDetacher}

Un équipement ne sert qu'à **un appareil à la fois**. Deux possibilités :

- **c'est un nouvel appareil, en plus de l'autre** : [créez-lui son équipement](./plugin/equipment/addEquipment.md#creer) dans le plugin ;
- **il remplace l'autre**, ou vous avez réinstallé l'application : détachez l'ancien. L'application le propose aux administrateurs ; sinon, c'est le bouton **Détacher** sur la [page de l'équipement](./plugin/equipment/addEquipment.md#changer).

### « Votre fichier de configuration n'est pas valide » {#qMigration}

Le fichier qui contient les menus et les widgets de l'équipement est abîmé, par exemple après l'import d'un mauvais fichier. Les anciennes versions affichaient « Cet équipement utilise un ancien format de configuration ».

- **Vous avez un export de la configuration** : [importez-le](./plugin/equipment/addEquipment.md#copier) dans l'équipement.
- **Sinon**, ouvrez une sauvegarde de Jeedom d'avant le problème, et remettez en place le fichier `plugins/JeedomConnect/data/configs/<clé API de l'équipement>.json`.

## Widgets et affichage {#affichage}

### Quelle différence entre éditer et personnaliser un widget ? {#qEditCustom}

| | Editer | Personnaliser |
|---|---|---|
| **Change** | Le widget : son nom, ses commandes, ses options | Son apparence : couleurs, tailles, éléments masqués |
| **Pour** | Tous vos appareils | Cet appareil seulement |
| **Exemple** | Choisir une autre commande pour allumer la lampe | Mettre l'icône en jaune sur votre téléphone |

En cas de différence, c'est la personnalisation qui l'emporte. En savoir plus : [Les widgets](/docs/documentation/widgets) et [Personnaliser un widget](/docs/documentation/widgets/apparence#personnaliser).

### Comment afficher une date ou une heure à ma façon ? {#qDatetime}

Avec une [fonction](/docs/documentation/widgets/textes-dynamiques#fonctions) dans le texte du widget : la page donne les formats et des exemples à recopier.

### Je ne vois pas la batterie d'un de mes équipements {#qBattery}

La page [Batteries](/docs/documentation/app/pages/batteries) montre les mêmes équipements que Jeedom, dans `Analyse` → `Équipements`.

- **Il n'est pas non plus dans Jeedom** : c'est le plugin de cet équipement qui ne donne pas le niveau de sa batterie. Demandez à son développeur.
- **Il est dans Jeedom** : vérifiez qu'il est **activé**.

### Comment configurer le widget Caméra ? {#qCamera}

Indiquez l'adresse du flux de la caméra, et activez **Flux vidéo optimisé (go2rtc)** : l'image est fluide à la maison, et s'affiche aussi à l'extérieur, sans ouvrir de port sur votre box.

- Tous les champs sont expliqués sur la page du [widget Caméra](/docs/documentation/widgets/types/camera).
- Pour le temps réel et le micro loin de chez vous, voyez [Caméras hors LAN](./integration/cameraTurn.md).
- Vous avez Frigate ? Il a son [propre widget](/docs/documentation/widgets/types/frigate).

## Géolocalisation {#geolocalisation}

### Les cartes s'ouvrent sur Paris, comment changer ? {#qCarteParis}

Indiquez la **latitude** et la **longitude** de votre maison dans la [configuration du plugin](./plugin/configuration.md#localisation). Sans elles, le plugin prend la position enregistrée dans Jeedom, et à défaut Paris.

### L'entrée dans un lieu est détectée en retard, pourquoi ? {#qGeofenceDelay}

C'est le téléphone, et non l'application, qui surveille les lieux. Pour économiser la batterie, il ne vérifie la position que de temps en temps : quelques minutes de retard sont normales.

Pour une action qui ne peut pas attendre, comme ouvrir un portail, [activez le tracking](/docs/documentation/integration/geoloc#geofencingTracking).

## Téléphone et tablette Android {#android}

### Android demande de choisir une application d'accueil {#qSetLauncher}

L'application d'accueil (*launcher*) est l'écran qui s'affiche quand vous touchez le bouton Accueil. JeeConnect peut le remplacer : c'est utile sur une **tablette murale**, qui ne sert qu'à la domotique.

**Sur votre téléphone, gardez l'application d'accueil d'origine** et choisissez **Toujours**.

### JeeConnect s'affiche à la place de mon écran d'accueil {#qLauncher}

JeeConnect a été choisi comme application d'accueil. Pour revenir à la vôtre, ouvrez les paramètres d'Android : `Applications` → `Applications par défaut` → **Application d'accueil**, puis choisissez celle d'origine. Le chemin change un peu d'un modèle à l'autre : cherchez « accueil » dans les paramètres si vous ne le trouvez pas.

### Comment vider le cache ou supprimer les données ? {#qVideCache}

- **Vider le cache** efface les fichiers temporaires, sans toucher à vos réglages. Dans l'application : `Préférences` → [Gestion des données](./app/preferences/connectionData/dataManagement.md) → **Vider le cache**.
- **Supprimer les données** remet l'application comme à l'installation. Faites d'abord une [sauvegarde](./app/preferences/backup.md), puis passez par Android : appui long sur l'icône de JeeConnect → **Infos** (ou **i**) → `Stockage` → **Supprimer les données**. Il faudra vous reconnecter à Jeedom.

## Plugin {#plugin}

### Le message « A lire » revient à chaque ouverture du plugin {#qWarning}

Cette fenêtre explique comment demander de l'aide sur le forum. Elle ne disparaît que si vous avez confirmé l'avoir lue :

<Steps>

1. Lisez le message : les boutons n'apparaissent qu'au bout de quelques secondes.
2. Cliquez sur **J'ai lu et je le ferai. Promis juré**. Les boutons changent de place à chaque fois : lisez avant de cliquer.

</Steps>

Fermer la fenêtre autrement, ou cliquer sur un autre bouton, la fait revenir.

### Le démon indique « Address already in use » {#qAddressUsed}

Le port du démon est déjà pris, le plus souvent par un ancien démon mal arrêté.

- **Le plus simple** : redémarrez Jeedom.
- **Si cela recommence**, un autre programme utilise ce port : [changez celui du plugin](./plugin/configuration.md#websocket).
- **Aucun de vos appareils n'utilise le websocket ?** Le démon ne sert à rien : [désactivez-le](./plugin/configuration.md#démon).

<details>
<summary>Arrêter l'ancien démon sans redémarrer Jeedom</summary>

Réservé aux utilisateurs avancés : arrêter le mauvais processus peut bloquer Jeedom.

<Steps>

1. Dans Jeedom, ouvrez `Réglages` → `Système` → `Configuration` → `OS/DB`, puis l'**administration système**.
2. Cherchez qui utilise le port (`8090` à l'origine) :

   ```bash
   sudo netstat -tulpn | grep LISTEN | grep 8090
   ```

3. La ligne trouvée se termine par le numéro et le nom du processus, par exemple `7476/python3`.
4. Si c'est bien `python3`, arrêtez-le, avec **votre** numéro :

   ```bash
   sudo kill -9 7476
   ```

5. Redémarrez le démon, en haut de la page de configuration du plugin.

</Steps>

</details>

## Aide et soutien {#aide}

### Je ne trouve pas la réponse à mon problème {#qForum}

Venez poser votre question sur le forum : la page [Besoin d'aide ?](/docs/help) explique comment créer un message déjà rempli avec les informations de votre installation.

### J'aime l'application, comment vous aider ? {#qDon}

En partageant vos idées et en signalant les bugs sur le forum. Et si vous souhaitez nous offrir un café, c'est sur la page [Nous soutenir](/docs/donate).
