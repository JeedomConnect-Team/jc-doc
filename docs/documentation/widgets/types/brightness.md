---
title: "Luminosité"
hide_title: true
description: "Une luminosité en lux, avec sa courbe des dernières 24 heures et ses extrêmes du jour."
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="brightness" name="Luminosité" summary="Une luminosité en lux, avec sa courbe des dernières 24 heures et ses extrêmes du jour." family="Capteurs" familyId="capteurs" />

<WidgetShots type="brightness" name="Luminosité" />

<AtGlance view="La valeur en grand et sa courbe, si la commande est historisée." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Statut" type="Commande info numérique" required generic="BRIGHTNESS">

La luminosité, en lux

</Option>

</Options>

### Réglages

<Options>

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
