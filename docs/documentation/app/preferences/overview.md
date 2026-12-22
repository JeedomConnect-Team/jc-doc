---
title: Vue d'ensemble
sidebar_position: 0
---

Les **Préférences** s'ouvrent depuis le [menu principal](/docs/documentation/app/home/intro#menu-principal) de l'application. Elles regroupent les réglages de l'application, carte par carte. Ce tableau suit l'ordre de l'écran :

| Carte | Contenu | Documentation |
|---|---|---|
| **Connexion et données** | Jeedom connectés, sessions, données téléchargées, images perso | [Connexions et sessions](/docs/documentation/app/preferences/connectionData/connection), [Gestion des données](/docs/documentation/app/preferences/connectionData/dataManagement) |
| **Thème et interface** | Couleurs, fond d'écran, barre du haut, apparence des menus et des widgets, orientation | [Thème et couleurs](/docs/documentation/app/preferences/interface/theme), [Fond d'écran](/docs/documentation/app/preferences/interface/pref-background), [Barre du haut](/docs/documentation/app/preferences/interface/headerBar), [Options des menus](/docs/documentation/app/preferences/interface/menuOptions), [Options des widgets](/docs/documentation/app/preferences/interface/widgetOptions), [Apparence des widgets](/docs/documentation/app/preferences/interface/widgetStyle), [Écran](/docs/documentation/app/preferences/interface/display) |
| **Menus et widgets** | Créer et modifier les menus, les widgets et les composants, grille avancée | [Menus et pages](/docs/documentation/app/preferences/menusWidgets/menus), [Widgets et composants](/docs/documentation/app/preferences/menusWidgets/widgets), [Grille avancée](/docs/documentation/app/preferences/menusWidgets/advancedGrid) |
| **Comportement** | Vibration, appui sur les icônes, session au démarrage | [Comportement](/docs/documentation/app/preferences/behavior) |
| **Sécurité** | Authentification, sessions protégées, verrouillage de l'interface | [Sécurité](/docs/documentation/app/preferences/security) |
| **Pièces et résumés** | Pièces et résumés visibles dans l'application | [Pièces et résumés](/docs/documentation/app/preferences/roomsSummaries) |
| **Historique** | Affichage des courbes | [Historique](/docs/documentation/app/preferences/history) |
| **Géolocalisation** | Zones et suivi de la position | [Géolocalisation](/docs/documentation/integration/geoloc) |
| **Notifications** | Types de notifications, canaux | [Notifications](/docs/documentation/integration/notifications) |
| **Service et actions** | Service Android, actions autorisées | [Service](/docs/documentation/integration/service) |
| | Reconnaissance vocale | [Reconnaissance vocale](/docs/documentation/integration/speechRecognition) |
| | Caméras hors LAN | [Caméra hors LAN](/docs/documentation/integration/cameraTurn) |
| | Raccourcis d'application, raccourcis rapides | [Raccourcis](/docs/documentation/app/preferences/shortcuts) |
| | Voiture | [Voiture](/docs/documentation/integration/car) |
| **Sauvegarde et restauration** | Sauvegarder les réglages dans Jeedom | [Sauvegarde et restauration](/docs/documentation/app/preferences/backup) |
| **Mises à jour** *(version APK)*, **Langue**, **Debug** | Mise à jour de l'application, langue, logs | [Langue, mises à jour et debug](/docs/documentation/app/preferences/misc) |

:::info Ce qui s'applique à cet appareil, ce qui est partagé
- Les réglages de l'application (thème, comportement, sécurité, raccourcis...) sont enregistrés **sur l'appareil**. La [sauvegarde](/docs/documentation/app/preferences/backup) permet d'en garder une copie dans Jeedom.
- Les menus, le contenu des pages, les pièces, les résumés et les notifications sont enregistrés **dans le plugin**, dans l'équipement de l'appareil. Vous pouvez aussi les modifier depuis l'[assistant du plugin](/docs/documentation/plugin/equipment/deviceConfig).
- Les widgets et les composants sont **communs à tous les appareils**.
:::

Selon l'appareil et votre configuration, certaines lignes n'apparaissent pas : elles sont réservées à Android, à la version APK, aux administrateurs Jeedom, ou n'ont de sens qu'avec plusieurs sessions.
