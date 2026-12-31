---
title: "Qualité de l'air"
hide_title: true
description: "La qualité de l'air d'une pièce ou de l'extérieur : CO2, particules, COV, monoxyde de carbone ou indice."
keywords: ["CO2", "pollution", "particules", "COV"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="air-quality" name="Qualité de l'air" summary="La qualité de l'air d'une pièce ou de l'extérieur : CO2, particules, COV, monoxyde de carbone ou indice." family="Capteurs" familyId="capteurs" since="2.0.0" />

<WidgetShots type="air-quality" name="Qualité de l'air" />

<AtGlance view="Le niveau sur un cadran, puis chaque mesure sur son échelle de couleurs." />
<!-- AUTO:HEADER:END -->

## Choisir les commandes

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

En style Dynamique, plusieurs éléments peuvent être masqués (les autres mesures et l'historique) dans la [personnalisation du widget](/docs/documentation/widgets/apparence#personnaliser).

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="CO2" type="Commande info numérique" generic="CO2">

Concentration en CO2 (ppm)

</Option>

<Option name="Indice de qualité de l'air" type="Commande info" generic="AIR_QUALITY">

Indice donné par une station ou un service, voir Echelle de l'indice

</Option>

<Option name="Particules fines PM2.5" type="Commande info numérique">

Concentration en PM2.5 (µg/m³)

</Option>

<Option name="Particules PM10" type="Commande info numérique">

Concentration en PM10 (µg/m³)

</Option>

<Option name="COV" type="Commande info numérique">

Composés organiques volatils, en µg/m³, mg/m³ ou ppb selon l'unité de la commande

</Option>

<Option name="Monoxyde de carbone (CO)" type="Commande info numérique" generic="CO">

Concentration en CO (ppm). Ne remplace pas un détecteur de monoxyde de carbone

</Option>

<Option name="Température" type="Commande info numérique">

Température, à titre d'information

</Option>

<Option name="Humidité" type="Commande info numérique">

Humidité, à titre d'information

</Option>

<Option name="Bruit" type="Commande info numérique">

Niveau sonore (dB)

</Option>

</Options>

### Réglages

<Options>

<Option name="Echelle de l'indice" type="Liste de choix">

Echelle de l'indice de qualité de l'air. Si vide, elle est choisie d'après la valeur

Choix : ATMO (1 à 6), AQI (0 à 500)

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Etat affiché par le widget |
| `#value#` | Valeur de la mesure principale |
| `#level#` | Niveau : bon, moyen, dégradé, mauvais ou très mauvais |
| `#measure#` | Mesure principale avec son nom et son unité |
| `#measures#` | Toutes les mesures |
| `#climate#` | Température et humidité |

<!-- AUTO:CONFIG:END -->
