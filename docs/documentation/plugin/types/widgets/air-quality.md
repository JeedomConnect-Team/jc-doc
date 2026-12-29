---
title: "Qualité de l'air"
sidebar_label: "Qualité de l'air"
sidebar_position: 51
description: "Qualité de l'air d'une pièce ou de l'extérieur : CO2, particules, COV, indice"
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetIcon type="air-quality" name="Qualité de l'air" size={80} />

> Qualité de l'air d'une pièce ou de l'extérieur : CO2, particules, COV, indice

<WidgetShots type="air-quality" name="Qualité de l'air" />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration

Options communes à tous les widgets (voir [Gestion des widgets](./index.md#gestionWidget)) : **Nom**, **Nom d'affichage**, **Sous-titre**, **Image**, **Images sous conditions**, **Affichage forcé**.

| Option | Type | Obligatoire | Description |
|---|---|:---:|---|
| **CO2** | Commande info numérique |  | Concentration en CO2 (ppm)<br/>Type générique : `CO2` |
| **Indice de qualité de l'air** | Commande info |  | Indice donné par une station ou un service, voir Echelle de l'indice<br/>Type générique : `AIR_QUALITY` |
| **Particules fines PM2.5** | Commande info numérique |  | Concentration en PM2.5 (µg/m³) |
| **Particules PM10** | Commande info numérique |  | Concentration en PM10 (µg/m³) |
| **COV** | Commande info numérique |  | Composés organiques volatils, en µg/m³, mg/m³ ou ppb selon l'unité de la commande |
| **Monoxyde de carbone (CO)** | Commande info numérique |  | Concentration en CO (ppm). Ne remplace pas un détecteur de monoxyde de carbone<br/>Type générique : `CO` |
| **Température** | Commande info numérique |  |  |
| **Humidité** | Commande info numérique |  |  |
| **Bruit** | Commande info numérique |  | Niveau sonore (dB) |
| **Echelle de l'indice** | Liste de choix |  | Echelle de l'indice de qualité de l'air. Si vide, elle est choisie d'après la valeur<br/>Choix : ATMO (1 à 6), AQI (0 à 500) |
| **Widgets supplémentaires** | Liste de widgets |  | Widgets supplémentaires affichés dans la vue détails |
| **Masquer l'appareil** | Case à cocher |  | [Android 11+] Ne pas remonter ce widget dans les appareils contrôlés par Android |

## Variables pour textes dynamiques

Utilisables dans le nom, le sous-titre et les conditions (voir [Textes dynamiques](./index.md#textes-dynamiques)).

| Variable | Description |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Etat affiché par le widget |
| `#value#` | Valeur de la mesure principale |
| `#level#` | Niveau : bon, moyen, dégradé, mauvais ou très mauvais |
| `#measure#` | Mesure principale avec son nom et son unité |
| `#measures#` | Toutes les mesures |
| `#climate#` | Température et humidité |

<!-- AUTO:CONFIG:END -->

## Choisir les commandes

Ce widget est disponible à partir de la version 2.0.0.

Aucune commande n'est obligatoire, mais il en faut au moins une parmi **CO2**, **Indice de qualité de l'air**, **PM2.5**, **PM10**, **COV** et **CO**. La température, l'humidité et le bruit s'ajoutent à titre d'information.

Avec les types génériques de Jeedom, la **Création automatique** remplit le CO2, l'indice et le CO. Choisissez les autres mesures à la main.

## Niveaux

Chaque mesure reçoit un niveau. **Le niveau du widget est celui de la plus mauvaise mesure**, et c'est elle qui est affichée en grand. Le tableau donne la valeur maximale de chaque niveau.

| Mesure | Bon | Moyen | Dégradé | Mauvais | Très mauvais |
|---|---|---|---|---|---|
| **CO2** (ppm) | jusqu'à 800 | 1000 | 1500 | au-delà | - |
| **PM2.5** (µg/m³) | jusqu'à 5 | 15 | 50 | 90 | au-delà |
| **PM10** (µg/m³) | jusqu'à 15 | 45 | 120 | 195 | au-delà |
| **COV** (µg/m³) | jusqu'à 300 | 1000 | 3000 | 10000 | au-delà |
| **CO** (ppm) | jusqu'à 9 | - | - | 26 | au-delà |
| **Indice ATMO** | 1 | 2 | 3 | 4 | 5 et 6 |
| **Indice AQI** | jusqu'à 50 | 100 | 150 | 200 | au-delà |

- **CO2** : 800 et 1000 ppm sont les repères utilisés en France pour les écoles et les crèches. Le CO2 indique surtout si la pièce est assez aérée
- **PM2.5 et PM10** : seuils de l'indice européen de qualité de l'air. Ils valent pour une moyenne : un pic de quelques minutes (cuisine, bougie) est normal
- **COV** : niveaux de l'agence allemande de l'environnement (UBA). L'unité de la commande est utilisée : µg/m³, mg/m³, ppb ou ppm. En ppb et en ppm, la conversion est une estimation. Un indice sans unité est affiché sans niveau

:::danger Monoxyde de carbone
Le widget ne remplace pas un détecteur de monoxyde de carbone. Il dépend de votre capteur, de Jeedom et de votre réseau : il ne doit jamais être votre seule alerte.
:::

## Indice de qualité de l'air

Deux échelles très différentes existent : 5 est très mauvais avec l'indice **ATMO** français, et très bon avec un **AQI**. Choisissez la vôtre dans **Echelle de l'indice**.

Si vous ne choisissez rien, le widget utilise le maximum de la commande ou la valeur elle-même (au-dessus de 10, c'est un AQI). S'il ne peut pas savoir, l'indice est affiché sans niveau. Un indice donné en toutes lettres (« Moyen », « Dégradé », « Good »...) est reconnu directement.

## Utilisation

- **Vignette** et **carte** : la plus mauvaise mesure et le niveau. La carte ajoute une petite échelle pour les principales mesures
- **Grand widget** et page de détails : le niveau sur un cadran, puis chaque mesure sur son échelle de couleurs. Touchez une mesure pour la voir sur le cadran

En style Dynamique, la couleur du widget suit le niveau : elle ne change pas avec la palette choisie. En style Classique, c'est l'icône qui change de couleur.

En style Dynamique, plusieurs éléments peuvent être masqués (les autres mesures et l'historique) dans la [personnalisation du widget](/docs/documentation/app/preferences/interface/widgetStyle#personnaliser).
