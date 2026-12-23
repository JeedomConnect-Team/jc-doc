---
title: "Météo"
sidebar_label: "Météo"
sidebar_position: 40
description: "Affiche la météo actuelle et les prévisions des 4 prochains jours"
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<img src={require('@site/static/img/widgets/weather.webp').default} alt="Météo" width="80" zoom="false" />

> Affiche la météo actuelle et les prévisions des 4 prochains jours
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration

Options communes à tous les widgets (voir [Gestion des widgets](./index.md#gestionWidget)) : **Nom**, **Nom d'affichage**, **Sous-titre**, **Image**, **Images sous conditions**, **Affichage forcé**.

| Option | Type | Obligatoire | Description |
|---|---|:---:|---|
| **Conditions** | Commande info | Oui | Conditions météo actuelles, en toutes lettres (Ensoleillé, Couvert, Averses...)<br/>Type générique : `WEATHER_CONDITION` |
| **Température** | Commande info numérique | Oui | Température extérieure actuelle<br/>Type générique : `WEATHER_TEMPERATURE` |
| **Code des conditions** | Commande info |  | Code des conditions (OpenWeatherMap, WeatherAPI ou Météo-France), utilisé pour choisir l'icône. Sans lui, l'icône est choisie d'après le texte des conditions<br/>Type générique : `WEATHER_CONDITION_ID` |
| **Température minimale** | Commande info numérique |  | Température minimale du jour<br/>Type générique : `WEATHER_TEMPERATURE_MIN` |
| **Température maximale** | Commande info numérique |  | Température maximale du jour<br/>Type générique : `WEATHER_TEMPERATURE_MAX` |
| **Humidité** | Commande info numérique |  | Humidité extérieure en %<br/>Type générique : `WEATHER_HUMIDITY` |
| **Vent** | Commande info numérique |  | Vitesse du vent<br/>Type générique : `WEATHER_WIND_SPEED` |
| **Direction du vent** | Commande info |  | Direction du vent en degrés (0 = nord) ou en points cardinaux<br/>Type générique : `WEATHER_WIND_DIRECTION` |
| **Pluie** | Commande info numérique |  | Quantité de pluie, ou probabilité de pluie en %<br/>Type générique : `WEATHER_RAIN` |
| **Pression** | Commande info numérique |  | Pression atmosphérique<br/>Type générique : `WEATHER_PRESSURE` |
| **Lever du soleil** | Commande info |  | Heure de lever du soleil (0745, 07:45 ou horodatage). Avec le coucher, affiche les icônes de nuit<br/>Type générique : `WEATHER_SUNRISE` |
| **Coucher du soleil** | Commande info |  | Heure de coucher du soleil (1830, 18:30 ou horodatage)<br/>Type générique : `WEATHER_SUNSET` |
| **Conditions J+1** | Commande info |  | Conditions prévues à J+1, en toutes lettres<br/>Type générique : `WEATHER_CONDITION_1` |
| **Code des conditions J+1** | Commande info |  | Code des conditions prévues à J+1, utilisé pour choisir l'icône<br/>Type générique : `WEATHER_CONDITION_ID_1` |
| **Température minimale J+1** | Commande info numérique |  | Température minimale prévue à J+1<br/>Type générique : `WEATHER_TEMPERATURE_MIN_1` |
| **Température maximale J+1** | Commande info numérique |  | Température maximale prévue à J+1<br/>Type générique : `WEATHER_TEMPERATURE_MAX_1` |
| **Pluie J+1** | Commande info numérique |  | Pluie prévue à J+1 (quantité, ou probabilité en %)<br/>Type générique : `WEATHER_RAIN_1` |
| **Conditions J+2** | Commande info |  | Conditions prévues à J+2, en toutes lettres<br/>Type générique : `WEATHER_CONDITION_2` |
| **Code des conditions J+2** | Commande info |  | Code des conditions prévues à J+2, utilisé pour choisir l'icône<br/>Type générique : `WEATHER_CONDITION_ID_2` |
| **Température minimale J+2** | Commande info numérique |  | Température minimale prévue à J+2<br/>Type générique : `WEATHER_TEMPERATURE_MIN_2` |
| **Température maximale J+2** | Commande info numérique |  | Température maximale prévue à J+2<br/>Type générique : `WEATHER_TEMPERATURE_MAX_2` |
| **Pluie J+2** | Commande info numérique |  | Pluie prévue à J+2 (quantité, ou probabilité en %)<br/>Type générique : `WEATHER_RAIN_2` |
| **Conditions J+3** | Commande info |  | Conditions prévues à J+3, en toutes lettres<br/>Type générique : `WEATHER_CONDITION_3` |
| **Code des conditions J+3** | Commande info |  | Code des conditions prévues à J+3, utilisé pour choisir l'icône<br/>Type générique : `WEATHER_CONDITION_ID_3` |
| **Température minimale J+3** | Commande info numérique |  | Température minimale prévue à J+3<br/>Type générique : `WEATHER_TEMPERATURE_MIN_3` |
| **Température maximale J+3** | Commande info numérique |  | Température maximale prévue à J+3<br/>Type générique : `WEATHER_TEMPERATURE_MAX_3` |
| **Pluie J+3** | Commande info numérique |  | Pluie prévue à J+3 (quantité, ou probabilité en %)<br/>Type générique : `WEATHER_RAIN_3` |
| **Conditions J+4** | Commande info |  | Conditions prévues à J+4, en toutes lettres<br/>Type générique : `WEATHER_CONDITION_4` |
| **Code des conditions J+4** | Commande info |  | Code des conditions prévues à J+4, utilisé pour choisir l'icône<br/>Type générique : `WEATHER_CONDITION_ID_4` |
| **Température minimale J+4** | Commande info numérique |  | Température minimale prévue à J+4<br/>Type générique : `WEATHER_TEMPERATURE_MIN_4` |
| **Température maximale J+4** | Commande info numérique |  | Température maximale prévue à J+4<br/>Type générique : `WEATHER_TEMPERATURE_MAX_4` |
| **Pluie J+4** | Commande info numérique |  | Pluie prévue à J+4 (quantité, ou probabilité en %)<br/>Type générique : `WEATHER_RAIN_4` |
| **Widgets supplémentaires** | Liste de widgets |  | Widgets supplémentaires affichés dans la vue détails |
| **Masquer l'appareil** | Case à cocher |  | [Android 11+] Ne pas remonter ce widget dans les appareils contrôlés par Android |

## Variables pour textes dynamiques

Utilisables dans le nom, le sous-titre et les conditions (voir [Textes dynamiques](./index.md#textes-dynamiques)).

| Variable | Description |
|---|---|
| `#room#` | Pièce |
| `#value#` | Température |
| `#conditions#` | Conditions météo |
| `#min#` | Température minimale du jour |
| `#max#` | Température maximale du jour |

<!-- AUTO:CONFIG:END -->

## Remplir le widget depuis un plugin météo

Il n'est pas nécessaire de choisir les commandes une à une. Dans la fenêtre d'ajout d'un widget du plugin, choisissez le type « Météo », cliquez sur **Création automatique** puis choisissez votre équipement météo : si ses commandes ont les types génériques du tableau ci-dessus, le widget est rempli d'un coup, prévisions comprises.

- Les commandes **Conditions** et **Température** sont nécessaires pour que l'équipement soit proposé
- Les autres sont facultatives : une information sans commande n'est pas affichée, et un jour sans conditions ni température n'apparaît pas dans les prévisions
- Si une commande manque après le remplissage, vérifiez son type générique sur l'équipement météo, ou choisissez-la à la main

## Icône

Tant qu'aucune **Image** n'est choisie, l'icône suit les conditions : soleil, éclaircies, nuages, brouillard, pluie, forte pluie, neige, grêle, orage, vent. Elle vient du code des conditions s'il est reconnu (OpenWeatherMap, WeatherAPI), sinon du texte, en français, anglais, espagnol ou catalan.

Avec les heures de lever et de coucher du soleil, l'icône devient une lune la nuit.

## Utilisation

- **Vignette** : l'icône, la température et les conditions
- **Carte** : en plus, les températures minimale et maximale du jour, et les prévisions des prochains jours (style Dynamique)
- **Grand widget** et page de détails : humidité, vent (la flèche montre où il va), pluie, pression, lever et coucher du soleil, puis les prévisions. Pour chaque jour, la barre situe les températures par rapport à celles des autres jours
- La page de détails contient aussi l'historique de la température, si la commande est historisée

En style Dynamique, les prévisions et les informations (humidité, vent...) peuvent être masquées dans la [personnalisation du widget](/docs/documentation/app/preferences/interface/widgetStyle#personnaliser).
