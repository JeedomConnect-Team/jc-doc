---
title: "Caméra"
hide_title: true
description: "Une caméra en direct : vidéo, son, enregistrement, orientation et micro."
keywords: ["vidéo", "surveillance", "RTSP", "ONVIF", "go2rtc", "sonnette", "interphone"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="camera" name="Caméra" summary="Une caméra en direct : vidéo, son, enregistrement, orientation et micro." family="Caméras et multimédia" familyId="multimedia" />

<WidgetShots type="camera" name="Caméra" />

<AtGlance page="La vidéo en direct, avec ses boutons et le zoom à deux doigts." />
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
Le micro n'est disponible qu'en WebRTC. Hors LAN, si la connexion bascule en mode de repli MSE (sans relais TURN, voir [Caméra hors LAN](../../integration/cameraTurn.md)), le live fonctionne mais le bouton micro n'est pas proposé.
:::

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Commande URL flux" type="Commande info texte" generic="CAMERA_URL">

Commande info contenant l'URL du flux

</Option>

<Option name="Commande Url Snapshot" type="Commande info texte">

Commande info contenant l'URL du snapshot

</Option>

<Option name="Enregistrer" type="Commande action" generic="CAMERA_RECORD">

Commande action pour démarrer un enregistrement

</Option>

<Option name="Arrêter Enregistrement" type="Commande action" generic="CAMERA_STOP">

Commande action pour arrêter un enregistrement

</Option>

<Option name="Info Enregistrement" type="Commande info binaire" generic="CAMERA_RECORD_STATE">

Commande info d'enregistrement

</Option>

<Option name="Instantané" type="Commande action" generic="CAMERA_TAKE">

Commande action pour enregistrer un instantané

</Option>

<Option name="Direction haut" type="Commande action" generic="CAMERA_UP">

Tourne la caméra vers le haut

</Option>

<Option name="Direction bas" type="Commande action" generic="CAMERA_DOWN">

Tourne la caméra vers le bas

</Option>

<Option name="Direction gauche" type="Commande action" generic="CAMERA_LEFT">

Tourne la caméra vers la gauche

</Option>

<Option name="Direction droite" type="Commande action" generic="CAMERA_RIGHT">

Tourne la caméra vers la droite

</Option>

<Option name="Arrêt du mouvement" type="Commande action">

Facultatif, pour une caméra qui continue de tourner jusqu'en butée. Avec cette commande, la caméra tourne tant que la flèche est maintenue et s'arrête quand vous la relâchez. Un appui bref la déplace d'un petit cran. Application 2.0.1 ou plus récente

</Option>

</Options>

### Réglages

<Options>

<Option name="Nom d'utilisateur" type="Texte">

Permet d'utiliser le tag #username# dans l'url de flux et snapshot

</Option>

<Option name="Mot de passe" type="Texte">

Permet d'utiliser le tag #password# dans l'url de flux et snapshot

</Option>

<Option name="URL flux" type="Texte">

Adresse du flux vidéo (RTSP). `#username#` et `#password#` sont remplacés par vos identifiants

</Option>

<Option name="Flux vidéo uniquement sur le LAN" type="Case à cocher">

N'affiche la vidéo que sur le réseau de la maison. Ailleurs, le widget montre les images fixes

</Option>

<Option name="Flux vidéo optimisé (go2rtc)" type="Case à cocher">

Flux fluide en LAN et hors LAN via go2rtc, au lieu du flux RTSP/Snapshot classique

</Option>

<Option name="Audio bidirectionnel (micro)" type="Case à cocher">

Bouton micro pour parler via le haut-parleur de la caméra. Nécessite le flux vidéo optimisé (go2rtc) et une caméra compatible

</Option>

<Option name="URL flux retour micro (facultatif)" type="Texte">

Facultatif. Source go2rtc dédiée au canal retour audio lorsque la caméra n'utilise pas le backchannel ONVIF standard (ex : URL RTSP Talk locale fournie par le plugin Reolink)

</Option>

<Option name="Son automatique à l'ouverture" type="Case à cocher">

Active le son dès l'ouverture du widget. Sinon, muet par défaut (bouton son)

</Option>

<Option name="Contrôles toujours visibles" type="Case à cocher">

Boutons de contrôle sur une ligne fixe au-dessus de la vidéo, au lieu des barres affichées au toucher (sauf en plein écran)

</Option>

<Option name="Mise en cache réseau (ms)" type="Texte">

300ms par défaut. Augmenter en cas de saccades sur réseau instable, réduire pour moins de latence

</Option>

<Option name="Désactiver le décodage matériel (iOS)" type="Case à cocher">

À activer seulement si l'image reste noire : décodage logiciel, plus gourmand en CPU

</Option>

<Option name="Authentification Snapshot" type="Liste de choix">

Définit la méthode d'authentification, si nécessaire

Choix : Aucune (par défaut), Basic, Digest

</Option>

<Option name="URL SnapShot" type="Texte">

Adresse d'une image fixe de la caméra, affichée quand la vidéo n'est pas possible

</Option>

<Option name="Rafraîchissement" type="Texte">

Durée en seconde entre deux images (3s par défaut)

</Option>

<Option name="Qualité SnapShot (%)" type="Texte">

70% par défaut

</Option>

<Option name="Taille SnapShot (%)" type="Texte">

100% par défaut (pas de redimensionnement)

</Option>

<Option name="Ratio" type="Texte">

Forcer le ratio (largeur/longueur). Exemple: 0.75

</Option>

<Option name="Dossier des enregistrements" type="Texte">

par exemple /plugins/camera/data/records/camID

</Option>

<Option name="Afficher sur carte" type="Case à cocher">

Affichage du lecteur sur les cartes

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |

<!-- AUTO:CONFIG:END -->
