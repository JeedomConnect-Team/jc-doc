---
title: "Caméra"
sidebar_label: "Caméra"
sidebar_position: 2
description: "Permet d'afficher une caméra"
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<img src={require('@site/static/img/widgets/camera.webp').default} alt="Caméra" width="80" zoom="false" />

> Permet d'afficher une caméra
<!-- AUTO:HEADER:END -->

## Audio bidirectionnel

Avec une caméra compatible (interphone, sonnette vidéo…), l'option **Audio bidirectionnel (micro)** ajoute un bouton micro au live : parlez dans votre téléphone et votre voix sort par le haut-parleur de la caméra.

Prérequis :

- l'option **Flux vidéo optimisé (go2rtc)** doit être activée ;
- la caméra doit gérer le *backchannel* audio (canal audio vers la caméra), ou une source dédiée doit être renseignée (voir ci-dessous) ;
- si go2rtc était déjà installé avant la mise à jour du plugin, redémarrez-le une fois avec le bouton **Redémarrer go2rtc** (page `Gestion` du plugin, bouton **Services de streaming**) pour qu'il prenne en compte la configuration nécessaire au micro. Redémarrer le démon ou le plugin ne suffit pas.

Deux configurations sont possibles :

- **Caméra compatible ONVIF Profile T**, qui annonce son canal audio dans son flux RTSP : laissez **URL flux retour micro** vide. go2rtc utilise le canal audio de l'**URL flux**.  
  Exemple pour une caméra Dahua (les paramètres `unicast=true&proto=Onvif` sont nécessaires pour que la caméra annonce son canal audio) :  
  `rtsp://#username#:#password#@192.168.1.60/cam/realmonitor?channel=1&subtype=0&unicast=true&proto=Onvif`  
  Dans ce cas, go2rtc demande le canal audio dès l'ouverture du live et le garde pendant tout le visionnage. Beaucoup de caméras, dont les interphones Dahua (VTO), n'acceptent **qu'une seule conversation à la fois** : les autres utilisateurs du canal (Home Assistant, annonces…) sont alors refusés tant que la caméra est ouverte dans l'application.
- **Source dédiée au canal retour** : renseignez dans **URL flux retour micro** une source go2rtc qui ne sert qu'à envoyer votre voix. Par exemple l'URL d'interphonie locale fournie par le plugin Reolink (caméras et sonnettes Reolink, y compris derrière un NVR), ou le flux d'un autre go2rtc en WebRTC (`webrtc:ws://<hôte>:1984/api/ws?src=<flux>`). Cette source n'est ouverte que pendant que le micro est actif. Le plugin désactive alors le canal audio de l'**URL flux** (en lui ajoutant `#backchannel=0`, sauf si elle contient déjà un fragment `#…`). Les balises `#username#` et `#password#` sont aussi remplacées dans cette URL.

À l'activation et à l'arrêt du micro, l'image est brièvement coupée le temps de reconnecter le flux.

:::tip Vidéo sans son avec le flux optimisé
En WebRTC, le son de la caméra n'est lu que s'il est en Opus ou en G.711 (PCMA / PCMU). Beaucoup de caméras, dont les Reolink, diffusent leur son en AAC : la vidéo s'affiche, mais sans son. Renseignez alors dans **URL flux** un flux dont le son est en Opus, par exemple celui que propose le plugin Reolink.
:::

:::note
Le micro n'est disponible qu'en WebRTC. Hors LAN, si la connexion bascule en mode de repli MSE (sans relais TURN, voir [Caméra hors LAN](../../../integration/cameraTurn.md)), le live fonctionne mais le bouton micro n'est pas proposé.
:::

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration

Options communes à tous les widgets (voir [Gestion des widgets](./index.md#gestionWidget)) : **Nom**, **Nom d'affichage**, **Sous-titre**, **Image**, **Images sous conditions**, **Affichage forcé**.

| Option | Type | Obligatoire | Description |
|---|---|:---:|---|
| **Nom d'utilisateur** | Texte |  | Permet d'utiliser le tag #username# dans l'url de flux et snapshot |
| **Mot de passe** | Texte |  | Permet d'utiliser le tag #password# dans l'url de flux et snapshot |
| **URL flux** | Texte |  |  |
| **Commande URL flux** | Commande info texte |  | Commande info contenant l'URL du flux<br/>Type générique : `CAMERA_URL` |
| **Flux vidéo uniquement sur le LAN** | Case à cocher |  |  |
| **Flux vidéo optimisé (go2rtc)** | Case à cocher |  | Flux fluide en LAN et hors LAN via go2rtc, au lieu du flux RTSP/Snapshot classique |
| **Audio bidirectionnel (micro)** | Case à cocher |  | Bouton micro pour parler via le haut-parleur de la caméra. Nécessite le flux vidéo optimisé (go2rtc) et une caméra compatible |
| **URL flux retour micro (facultatif)** | Texte |  | Facultatif. Source go2rtc dédiée au canal retour audio lorsque la caméra n'utilise pas le backchannel ONVIF standard (ex : URL RTSP Talk locale fournie par le plugin Reolink) |
| **Son automatique à l'ouverture** | Case à cocher |  | Active le son dès l'ouverture du widget. Sinon, muet par défaut (bouton son) |
| **Contrôles toujours visibles** | Case à cocher |  | Boutons de contrôle sur une ligne fixe au-dessus de la vidéo, au lieu des barres affichées au toucher (sauf en plein écran) |
| **Mise en cache réseau (ms)** | Texte |  | 300ms par défaut. Augmenter en cas de saccades sur réseau instable, réduire pour moins de latence |
| **Désactiver le décodage matériel (iOS)** | Case à cocher |  | À activer seulement si l'image reste noire : décodage logiciel, plus gourmand en CPU |
| **Authentification Snapshot** | Liste de choix |  | Définit la méthode d'authentification, si nécessaire<br/>Choix : Aucune (par défaut), Basic, Digest |
| **URL SnapShot** | Texte |  |  |
| **Commande Url Snapshot** | Commande info texte |  | Commande info contenant l'URL du snapshot |
| **Rafraîchissement** | Texte |  | Durée en seconde entre deux images (3s par défaut) |
| **Qualité SnapShot (%)** | Texte |  | 70% par défaut |
| **Taille SnapShot (%)** | Texte |  | 100% par défaut (pas de redimensionnement) |
| **Ratio** | Texte |  | Forcer le ratio (largeur/longueur). Exemple: 0.75 |
| **Enregistrer** | Commande action |  | Commande action pour démarrer un enregistrement<br/>Type générique : `CAMERA_RECORD` |
| **Arrêter Enregistrement** | Commande action |  | Commande action pour arrêter un enregistrement<br/>Type générique : `CAMERA_STOP` |
| **Info Enregistrement** | Commande info binaire |  | Commande info d'enregistrement<br/>Type générique : `CAMERA_RECORD_STATE` |
| **Instantané** | Commande action |  | Commande action pour enregistrer un instantané<br/>Type générique : `CAMERA_TAKE` |
| **Dossier des enregistrements** | Texte |  | par exemple /plugins/camera/data/records/camID |
| **Direction haut** | Commande action |  | Type générique : `CAMERA_UP` |
| **Direction bas** | Commande action |  | Type générique : `CAMERA_DOWN` |
| **Direction gauche** | Commande action |  | Type générique : `CAMERA_LEFT` |
| **Direction droite** | Commande action |  | Type générique : `CAMERA_RIGHT` |
| **Afficher sur carte** | Case à cocher |  | Affichage du lecteur sur les cartes |
| **Widgets supplémentaires** | Liste de widgets |  | Widgets supplémentaires affichés dans la vue détails |
| **Masquer l'appareil** | Case à cocher |  | [Android 11+] Ne pas remonter ce widget dans les appareils contrôlés par Android |

## Variables pour textes dynamiques

Utilisables dans le nom, le sous-titre et les conditions (voir [Textes dynamiques](./index.md#textes-dynamiques)).

| Variable | Description |
|---|---|
| `#room#` | Pièce |

<!-- AUTO:CONFIG:END -->
