---
title: "Groupe de portes"
hide_title: true
description: "Plusieurs portes en un seul widget : combien sont ouvertes, et lesquelles."
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="group-door" name="Groupe de portes" summary="Plusieurs portes en un seul widget : combien sont ouvertes, et lesquelles." family="Volets, portes et fenêtres" familyId="ouvrants" />

<WidgetShots type="group-door" name="Groupe de portes" />

<AtGlance view="La liste des portes, celles qui sont ouvertes en premier." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Réglages

<Options>

<Option name="Widgets" type="Liste de widgets" required>

Liste des portes à gérer

Widgets acceptés : [Porte](./door.md)

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#openNb#` | Nombre de portes ouvertes |
| `#closedNb#` | Nombre de portes fermées |
| `#total#` | Nombre de portes |

<!-- AUTO:CONFIG:END -->
