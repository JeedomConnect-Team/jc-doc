## Politique de Confidentialité de l'application Jeedom Connect {#fr_FR}

**Date de dernière mise à jour** : *10/11/2026*

### 1. Introduction

Cette politique de confidentialité explique comment notre application de domotique (**JeedomConnect**) utilise les données personnelles et les autorisations requises pour fonctionner correctement. Toutes les données collectées sont exclusivement destinées à l'utilisation par l'utilisateur au sein de son propre système domotique et ne sont ni collectées ni partagées avec des tiers.

### 2. Accès à l'appareil photo

JeedomConnect utilise l'appareil photo uniquement pour scanner un QR code d'authentification. Aucune image n'est enregistrée ou transmise.

### 3. Accès au microphone

JeedomConnect accède au microphone pour activer la reconnaissance vocale permettant de contrôler les appareils domotiques. Ce traitement est réalisé localement sur l'appareil, sans transmission vers un serveur cloud.

### 4. Accès à la localisation

JeedomConnect peut collecter des données de localisation afin de transmettre la position au serveur domotique pour automatiser certaines actions (ex. ouverture automatique du portail, activation de l'alarme). Deux options sont disponibles :

- **Géofencing** : détection de l'entrée/sortie d'une zone définie.
- **Tracking** : suivi en temps réel de la position.

Les données de localisation sont uniquement envoyées au serveur domotique personnel de l'utilisateur et ne sont pas partagées avec des tiers.

### 5. Données de santé et activité physique

JeedomConnect peut nécessiter d'accéder aux données d'activité physique de façon à remonter à votre serveur domotique si vous vous déplacez à pied, en vélo, en voiture, ...  

Si vous activez l'option `Nombre de pas` du service (Android uniquement), JeedomConnect lit dans **Health Connect** le nombre de pas effectués depuis minuit (autorisation « Pas », y compris en arrière-plan, pour que le service puisse l'envoyer quand l'application n'est pas ouverte). Ce total est uniquement transmis à votre serveur domotique personnel, pour suivre votre activité physique quotidienne (tableau de bord, historique, rappels d'activité). Aucune autre donnée de Health Connect n'est lue, rien n'est écrit dans Health Connect, et ces données ne sont ni conservées par l'application, ni transmises au développeur, ni partagées avec des tiers, ni utilisées à des fins publicitaires.  
**Conservation et suppression** : le nombre de pas est enregistré sur votre serveur Jeedom, dans la commande `Nombre de pas` de l'équipement, et conservé selon les réglages d'historique de votre Jeedom, que vous contrôlez. Vous pouvez supprimer cet historique ou l'équipement à tout moment depuis Jeedom. Désactiver l'option arrête la lecture, et vous pouvez retirer l'autorisation à tout moment dans Health Connect.  
**Sécurité** : la valeur est envoyée par la même connexion que le reste de l'application, authentifiée par la clé API de l'équipement, et chiffrée (HTTPS / WSS) lorsque l'adresse de votre Jeedom est en HTTPS.  
Aucune autre donnée de santé n'est utilisée ni sauvegardée par l'application.  

### 6. Accès à la galerie photo et aux fichiers

JeedomConnect peut accéder aux fichiers et images pour :

- Télécharger des fichiers vers le serveur domotique.
- Utiliser un fichier contenant un QR code d'authentification.
- Définir une image d'arrière-plan.

Tous les fichiers sont stockés sur le serveur domotique de l'utilisateur, sans transfert vers des services tiers.

### 7. Accès aux applications

JeedomConnect peut créer des raccourcis vers d'autres applications installées sur le téléphone afin de faciliter l'accès à certaines fonctions domotiques. Aucune donnée n'est collectée ni partagée.

### 8. Service d'arrière-plan

JeedomConnect recueille des informations sur l'état de l'appareil (*batterie, connexion Wi-Fi, état de l'écran, volume sonore, etc.*) afin que l'utilisateur puisse créer des automatisations domotiques sur son propre serveur. Ces données ne sont transmises qu'au serveur domotique personnel de l'utilisateur.

### 9. Autres données

JeedomConnect collecte uniquement des données anonymes à des fins de diagnostic et d'amélioration des performances. Ces données sont automatiquement supprimées après **90 jours** et ne sont ni collectées ni partagées avec des tiers.

### Comment utilisons-nous vos informations personnelles ?

Jeedom Connect n'utilise pas vos informations.

### Partage de vos informations personnelles ?

Jeedom Connect ne partage aucune de vos informations avec des tiers.

### Contactez nous

Pour toute question concernant cette politique de confidentialité, vous pouvez nous contacter à l'adresse suivante : **[jeedomconnect@gmail.com](mailto:jeedomconnect@gmail.com)**

---

## Jeedom Connect Privacy Policy {#en_US}

### 1. Introduction

This privacy policy explains how our smart home application (**JeedomConnect**) uses personal data and required permissions to function properly. All collected data is exclusively intended for the user's own smart home system and is neither collected nor shared with third parties.

### 2. Camera Access

The Application uses the camera solely to scan an authentication QR code. No images are stored or transmitted.

### 3. Microphone Access

The Application accesses the microphone to enable voice recognition for controlling smart home devices. This processing is performed locally on the device, without transmission to a cloud server.

### 4. Location Access

The Application may collect location data to send the user's position to the smart home server to automate specific actions (e.g., automatic gate opening, alarm activation). Two options are available:

- **Geofencing**: Detecting entry/exit from a defined zone.
- **Tracking**: Real-time position tracking.

Location data is sent only to the user's personal smart home server and is not shared with third parties.

### 5. Health and Activity Management

JeedomConnect may need to access physical activity data to report to your smart home server whether you are walking, cycling, driving, etc.  

If you enable the service's `Step count` option (Android only), JeedomConnect reads from **Health Connect** the number of steps taken since midnight ("Steps" permission, including in the background, so that the service can send it while the app is not open). This total is only sent to your personal smart home server, so you can follow your daily physical activity (dashboard, history, activity reminders). No other Health Connect data is read, nothing is written to Health Connect, and this data is neither stored by the application, nor sent to the developer, nor shared with third parties, nor used for advertising.  
**Retention and deletion**: the step count is recorded on your Jeedom server, in the equipment's `Nombre de pas` (step count) command, and kept according to your Jeedom history settings, which you control. You can delete this history or the equipment at any time from Jeedom. Turning the option off stops the reading, and you can revoke the permission at any time in Health Connect.  
**Security**: the value is sent over the same connection as the rest of the app, authenticated with the equipment's API key, and encrypted (HTTPS / WSS) when your Jeedom address uses HTTPS.  
No other health data is used nor stored by the application.

### 6. Access to Photos and Files

The Application may access files and images to:

- Upload files to the smart home server.
- Use a file containing an authentication QR code.
- Set an image as a background.

All files are stored on the user's smart home server, without transfer to third-party services.

### 7. Access to Applications

The Application can create shortcuts to other installed applications to facilitate access to specific smart home functions. No data is collected or shared.

### 8. Background Service

The Application collects device status information (*battery level, Wi-Fi connection, IP address, screen state, volume level, etc.*) so that users can create smart home automations on their own server. This data is transmitted only to the user's personal smart home server, without transfer to third-party services.

### 9. Other Data

The Application collects only anonymous data for diagnostics and performance improvements. This data is automatically deleted after **90 days** and is neither collected nor shared with third parties.

### HOW DO WE USE YOUR PERSONAL INFORMATION?

Jeedom Connect does not use your information at all.

### SHARING YOUR PERSONAL INFORMATION

Jeedom Connect does not share any of your information with third parties.

### CONTACT US

For any questions regarding this privacy policy, if you have questions, or if you would like to make a complaint, you can contact us at: **[jeedomconnect@gmail.com](mailto:jeedomconnect@gmail.com)**

---
**Last Updated**: *10/11/2026*
