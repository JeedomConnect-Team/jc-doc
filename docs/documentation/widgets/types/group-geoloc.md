---
title: "Groupe de géolocalisation"
hide_title: true
description: "Plusieurs positions sur une même carte : toute la famille d'un coup d'œil."
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="group-geoloc" name="Groupe de géolocalisation" summary="Plusieurs positions sur une même carte : toute la famille d'un coup d'œil." family="Résumés, courbes et cartes" familyId="synthese" />

<WidgetShots type="group-geoloc" name="Groupe de géolocalisation" />

<AtGlance page="La carte en plein écran, avec tout le monde." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Réglages

<Options>

<Option name="Géolocalisation" type="Liste de widgets" required>

Liste des Géoloc à gérer

Widgets acceptés : [Géolocalisation](./geoloc.md)

</Option>

<Option name="Facteur de zoom" type="Texte">

Nombre positif indiquant le zoom calculé entre les points extrêmes (par défaut 1.2)

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |

<!-- AUTO:CONFIG:END -->
