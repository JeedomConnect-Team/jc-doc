---
title: "Groupe de génériques binaires"
hide_title: true
description: "Plusieurs états en 0 ou 1 en un seul widget : combien sont actifs, et lesquels."
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="group-generic-info-binary" name="Groupe de génériques binaires" summary="Plusieurs états en 0 ou 1 en un seul widget : combien sont actifs, et lesquels." family="Génériques" familyId="generiques" />

<WidgetShots type="group-generic-info-binary" name="Groupe de génériques binaires" />

<AtGlance view="La liste des états, ceux qui sont actifs en premier." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Réglages

<Options>

<Option name="Widgets" type="Liste de widgets" required>

Liste des génériques binaires à gérer

Widgets acceptés : [Générique binaire](./generic-info-binary.md)

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#nb0#` | Nombre de binaires valant 0 |
| `#nb1#` | Nombre de binaires valant 1 |
| `#total#` | Nombre de binaires |

<!-- AUTO:CONFIG:END -->
