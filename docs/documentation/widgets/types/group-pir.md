---
title: "Groupe de PIR"
hide_title: true
description: "Plusieurs capteurs de mouvement en un seul widget : combien sont en alerte, et lesquels."
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="group-pir" name="Groupe de PIR" summary="Plusieurs capteurs de mouvement en un seul widget : combien sont en alerte, et lesquels." family="Sécurité et présence" familyId="securite" />

<WidgetShots type="group-pir" name="Groupe de PIR" />

<AtGlance view="La liste des capteurs, ceux qui sont en alerte en premier." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Réglages

<Options>

<Option name="Widgets" type="Liste de widgets" required>

Liste des capteurs à gérer

Widgets acceptés : [PIR](./pir.md)

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#alertNb#` | Nombre de PIR en alerte |
| `#normalNb#` | Nombre de PIR au repos |
| `#total#` | Nombre de PIR |

<!-- AUTO:CONFIG:END -->
