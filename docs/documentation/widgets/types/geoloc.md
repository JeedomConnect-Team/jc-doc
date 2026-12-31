---
title: "Géolocalisation"
hide_title: true
description: "La position d'un téléphone, d'une voiture ou d'un traceur sur une carte."
keywords: ["carte", "GPS", "position"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="geoloc" name="Géolocalisation" summary="La position d'un téléphone, d'une voiture ou d'un traceur sur une carte." family="Résumés, courbes et cartes" familyId="synthese" />

<WidgetShots type="geoloc" name="Géolocalisation" />

<AtGlance page="La carte en plein écran, avec les zones et les trajets." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Position" type="Commande info texte" required generic="GEOLOCATION">

Commande chaîne sous la forme latitude,longitude

</Option>

</Options>

### Réglages

<Options>

<Option name="Titre" type="Texte">

Titre affiché au-dessus du repère

</Option>

<Option name="Repère" type="Image">

Personnalisez l'icone du repère sur la carte

</Option>

<Option name="Couleur" type="Couleur">

Personnalisez la couleur du tracé et du marqueur

</Option>

<Option name="Zoom" type="Texte">

Zoom initial de la carte en mètres (par défaut 4000)

</Option>

<Option name="Animer la carte" type="Case à cocher">

Déplace la carte à chaque nouvelle position

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |

<!-- AUTO:CONFIG:END -->
