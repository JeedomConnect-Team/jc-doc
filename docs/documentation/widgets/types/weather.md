---
title: "Météo"
hide_title: true
description: "La météo du moment et les prévisions des quatre prochains jours, à partir de votre plugin météo."
keywords: ["prévisions", "pluie"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="weather" name="Météo" summary="La météo du moment et les prévisions des quatre prochains jours, à partir de votre plugin météo." family="Au quotidien" familyId="quotidien" since="2.0.0" />

<WidgetShots type="weather" name="Météo" />

<AtGlance view="Les conditions, l'humidité, le vent, la pluie, le soleil, puis les prévisions jour par jour." />
<!-- AUTO:HEADER:END -->

## Remplir le widget depuis un plugin météo

Il n'est pas nécessaire de choisir les commandes une à une. Dans la fenêtre d'ajout d'un widget du plugin, choisissez le type « Météo », cliquez sur **Création automatique** puis choisissez votre équipement météo : si ses commandes ont les types génériques indiqués plus bas, le widget est rempli d'un coup, prévisions comprises.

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

En style Dynamique, les prévisions et les informations (humidité, vent...) peuvent être masquées dans la [personnalisation du widget](/docs/documentation/widgets/apparence#personnaliser).

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Conditions" type="Commande info" required generic="WEATHER_CONDITION">

Conditions météo actuelles, en toutes lettres (Ensoleillé, Couvert, Averses...)

</Option>

<Option name="Température" type="Commande info numérique" required generic="WEATHER_TEMPERATURE">

Température extérieure actuelle

</Option>

<Option name="Code des conditions" type="Commande info" generic="WEATHER_CONDITION_ID">

Code des conditions (OpenWeatherMap, WeatherAPI ou Météo-France), utilisé pour choisir l'icône. Sans lui, l'icône est choisie d'après le texte des conditions

</Option>

<Option name="Température minimale" type="Commande info numérique" generic="WEATHER_TEMPERATURE_MIN">

Température minimale du jour

</Option>

<Option name="Température maximale" type="Commande info numérique" generic="WEATHER_TEMPERATURE_MAX">

Température maximale du jour

</Option>

<Option name="Humidité" type="Commande info numérique" generic="WEATHER_HUMIDITY">

Humidité extérieure en %

</Option>

<Option name="Vent" type="Commande info numérique" generic="WEATHER_WIND_SPEED">

Vitesse du vent

</Option>

<Option name="Direction du vent" type="Commande info" generic="WEATHER_WIND_DIRECTION">

Direction du vent en degrés (0 = nord) ou en points cardinaux

</Option>

<Option name="Pluie" type="Commande info numérique" generic="WEATHER_RAIN">

Quantité de pluie, ou probabilité de pluie en %

</Option>

<Option name="Pression" type="Commande info numérique" generic="WEATHER_PRESSURE">

Pression atmosphérique

</Option>

<Option name="Lever du soleil" type="Commande info" generic="WEATHER_SUNRISE">

Heure de lever du soleil (0745, 07:45 ou horodatage). Avec le coucher, affiche les icônes de nuit

</Option>

<Option name="Coucher du soleil" type="Commande info" generic="WEATHER_SUNSET">

Heure de coucher du soleil (1830, 18:30 ou horodatage)

</Option>

</Options>

<details>
<summary>Prévisions des quatre prochains jours</summary>

<Options>

<Option name="Conditions J+1" type="Commande info" generic="WEATHER_CONDITION_1">

Conditions prévues à J+1, en toutes lettres

</Option>

<Option name="Code des conditions J+1" type="Commande info" generic="WEATHER_CONDITION_ID_1">

Code des conditions prévues à J+1, utilisé pour choisir l'icône

</Option>

<Option name="Température minimale J+1" type="Commande info numérique" generic="WEATHER_TEMPERATURE_MIN_1">

Température minimale prévue à J+1

</Option>

<Option name="Température maximale J+1" type="Commande info numérique" generic="WEATHER_TEMPERATURE_MAX_1">

Température maximale prévue à J+1

</Option>

<Option name="Pluie J+1" type="Commande info numérique" generic="WEATHER_RAIN_1">

Pluie prévue à J+1 (quantité, ou probabilité en %)

</Option>

<Option name="Conditions J+2" type="Commande info" generic="WEATHER_CONDITION_2">

Conditions prévues à J+2, en toutes lettres

</Option>

<Option name="Code des conditions J+2" type="Commande info" generic="WEATHER_CONDITION_ID_2">

Code des conditions prévues à J+2, utilisé pour choisir l'icône

</Option>

<Option name="Température minimale J+2" type="Commande info numérique" generic="WEATHER_TEMPERATURE_MIN_2">

Température minimale prévue à J+2

</Option>

<Option name="Température maximale J+2" type="Commande info numérique" generic="WEATHER_TEMPERATURE_MAX_2">

Température maximale prévue à J+2

</Option>

<Option name="Pluie J+2" type="Commande info numérique" generic="WEATHER_RAIN_2">

Pluie prévue à J+2 (quantité, ou probabilité en %)

</Option>

<Option name="Conditions J+3" type="Commande info" generic="WEATHER_CONDITION_3">

Conditions prévues à J+3, en toutes lettres

</Option>

<Option name="Code des conditions J+3" type="Commande info" generic="WEATHER_CONDITION_ID_3">

Code des conditions prévues à J+3, utilisé pour choisir l'icône

</Option>

<Option name="Température minimale J+3" type="Commande info numérique" generic="WEATHER_TEMPERATURE_MIN_3">

Température minimale prévue à J+3

</Option>

<Option name="Température maximale J+3" type="Commande info numérique" generic="WEATHER_TEMPERATURE_MAX_3">

Température maximale prévue à J+3

</Option>

<Option name="Pluie J+3" type="Commande info numérique" generic="WEATHER_RAIN_3">

Pluie prévue à J+3 (quantité, ou probabilité en %)

</Option>

<Option name="Conditions J+4" type="Commande info" generic="WEATHER_CONDITION_4">

Conditions prévues à J+4, en toutes lettres

</Option>

<Option name="Code des conditions J+4" type="Commande info" generic="WEATHER_CONDITION_ID_4">

Code des conditions prévues à J+4, utilisé pour choisir l'icône

</Option>

<Option name="Température minimale J+4" type="Commande info numérique" generic="WEATHER_TEMPERATURE_MIN_4">

Température minimale prévue à J+4

</Option>

<Option name="Température maximale J+4" type="Commande info numérique" generic="WEATHER_TEMPERATURE_MAX_4">

Température maximale prévue à J+4

</Option>

<Option name="Pluie J+4" type="Commande info numérique" generic="WEATHER_RAIN_4">

Pluie prévue à J+4 (quantité, ou probabilité en %)

</Option>

</Options>

</details>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#value#` | Température |
| `#conditions#` | Conditions météo |
| `#min#` | Température minimale du jour |
| `#max#` | Température maximale du jour |

<!-- AUTO:CONFIG:END -->
