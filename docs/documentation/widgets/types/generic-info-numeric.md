---
title: "Générique numérique"
hide_title: true
description: "N'importe quel nombre : niveau, débit, pression, consommation..."
keywords: ["nombre", "valeur", "afficher une valeur", "capteur"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="generic-info-numeric" name="Générique numérique" summary="N'importe quel nombre : niveau, débit, pression, consommation..." family="Génériques" familyId="generiques" />

<WidgetShots type="generic-info-numeric" name="Générique numérique" />

<AtGlance view="La valeur en grand et sa courbe, si la commande est historisée." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Statut" type="Commande info numérique" required>

La commande à afficher

</Option>

</Options>

### Réglages

<Options>

<Option name="Afficher la jauge" type="Case à cocher">

Affiche une jauge avec la valeur (style Classique)

</Option>

<Option name="Afficher historique" type="Case à cocher">

Affiche la courbe derrière le widget

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#value#` | Valeur de la commande de statut |

<!-- AUTO:CONFIG:END -->
