---
title: "Générique slider"
hide_title: true
description: "Tout ce qui se règle avec un curseur, ou une heure à choisir."
keywords: ["curseur", "slider"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="generic-slider" name="Générique slider" summary="Tout ce qui se règle avec un curseur, ou une heure à choisir." family="Génériques" familyId="generiques" />

<WidgetShots type="generic-slider" name="Générique slider" />

<AtGlance tap="Pour une heure seulement : ouvre le choix de l'heure." drag="Vers la gauche ou la droite : règle la valeur." view="Une grande barre à faire glisser." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Action" type="Commande action curseur" required>

Commande de type curseur à régler

</Option>

<Option name="Statut" type="Commande info numérique" required>

Valeur en cours

</Option>

</Options>

### Réglages

<Options>

<Option name="Heure au format Jeedom" type="Case à cocher">

La valeur est une heure au format de Jeedom, de 0 à 2359 (645 = 6 h 45). Le widget propose alors un choix d'heure

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil, Contrôle depuis l'écran de verrouillage. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#value#` | Valeur de la commande de statut |

<!-- AUTO:CONFIG:END -->
