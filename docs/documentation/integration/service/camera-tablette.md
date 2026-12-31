---
title: L'appareil comme caméra
description: "Diffuser la caméra d'une tablette Android sur le réseau local, et détecter les visages."
keywords: ["streaming", "tablette murale", "surveillance", "babyphone", "détection de mouvement"]
---

:::note
Cette fonction n'est disponible que dans la **version APK** d'Android, avec le [service](./android.md) activé.
:::

Une tablette murale peut aussi servir de caméra. Son image est diffusée en **RTSP** sur votre réseau local, pour être affichée dans un [widget Caméra](/docs/documentation/widgets/types/camera), enregistrée par Frigate ou reprise par un autre logiciel.

<Steps>

1. Ouvrez `Préférences` → `Service et actions` → `Gestion du service`.
2. Dans la carte **Service de streaming vidéo**, cochez **Activer**.
3. Notez l'adresse affichée, de la forme `rtsp://<ip de l'appareil>:<port>`.

</Steps>

| Option | Effet |
|---|---|
| **Détection de visages** | Met à jour la commande `Visage présent` quand quelqu'un est devant l'appareil |
| **Port** | Le port du flux |
| **Source du flux** | Caméra avant ou arrière |
| **Désactiver audio** | L'image sans le son |
| **Orientation caméra** | Paysage ou portrait |
| **Retournement horizontal** | Inverse la gauche et la droite |
| **Résolution**, **Débit** | La qualité de l'image |

*Exemple* : avec `Visage présent`, la tablette s'allume quand vous vous placez devant, et s'éteint quand vous partez.

Un scénario peut démarrer et arrêter la diffusion avec la commande [`Modifier Préférences Appli`](/docs/documentation/plugin/equipment/actions#preferences), paramètre `Activer le serveur de streaming`.
