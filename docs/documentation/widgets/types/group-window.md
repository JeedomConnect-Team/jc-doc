---
title: "Groupe de fenêtres"
hide_title: true
description: "Plusieurs fenêtres en un seul widget : combien sont ouvertes, et lesquelles."
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="group-window" name="Groupe de fenêtres" summary="Plusieurs fenêtres en un seul widget : combien sont ouvertes, et lesquelles." family="Volets, portes et fenêtres" familyId="ouvrants" />

<WidgetShots type="group-window" name="Groupe de fenêtres" />

<AtGlance view="La liste des fenêtres, celles qui sont ouvertes en premier." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Réglages

<Options>

<Option name="Widgets" type="Liste de widgets" required>

Liste des fenêtres à gérer

Widgets acceptés : [Fenêtre](./window.md)

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#openNb#` | Nombre de fenêtres ouvertes |
| `#closedNb#` | Nombre de fenêtres fermées |
| `#total#` | Nombre de fenêtres |

<!-- AUTO:CONFIG:END -->
