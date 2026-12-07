---
title: Paramètres de connexion
sidebar_position: 1
---

Cette page s'ouvre depuis `Préférences` → `Connexions et sessions`, en appuyant sur le Jeedom affiché. L'écran `Connexions et sessions` lui-même (plusieurs Jeedom, sessions, état des connexions) est décrit dans [Sessions et plusieurs Jeedom](/docs/documentation/app/multiJeedom#préférences--connexions-et-sessions).


## Informations sur la connexion

<img src="../../../../../img/app/connection1.png"  width="400" />

### Bouton QR code

Le bouton <img src="https://fonts.gstatic.com/s/i/materialicons/qr_code/v12/24px.svg" width="20" zoom="false" /> vous permet de télécharger sur votre appareil le QR Code de connexion à l'équipement en cours.

### Jeedom

Nom du serveur Jeedom auquel l'application est connecté (défini dans Jeedom dans `Configuration` / `Général` / `Nom de votre Jeedom`).

### Type de connexion

Indique le type de connexion en cours d'utilisation (`Http` ou `Websocket`).

### Adresse

Indique l'adresse de connexion actuellement utilisée pour la connexion à Jeedom.

### Equipement

Donne le nom de [l'équipement](/docs/documentation/plugin/equipment/add-equipment) auquel l'application est connectée.

### Utilisateur

Nom de l'utilisateur Jeedom rattaché à l'équipement.

## Paramètres de connexion

<img src="../../../../../img/app/connection2.png"  width="400" />

### Se déconnecter

Déconnecte l'application de l'équipement. Si d'autres Jeedom sont connectés, l'application affiche le suivant ; sinon elle revient à l'écran de connexion.  
Pour utiliser un autre Jeedom, inutile de vous déconnecter : [ajoutez-le](/docs/documentation/app/multiJeedom#ajouter-un-jeedom).

### Changer d'équipement

Permet de se reconnecter sur un autre équipement du même Jeedom, à la place de celui-ci.  
L'application redémarre après changement. Pour garder les deux, utilisez plutôt `Ajouter un Jeedom` → `Un autre équipement de ...` ([détails](/docs/documentation/app/multiJeedom#ajouter-un-jeedom)).

### Connexion par websocket

Configure l'accès en websocket

### Connexion par polling

Configure l'accès en polling (le websocket doit être désactivé).
