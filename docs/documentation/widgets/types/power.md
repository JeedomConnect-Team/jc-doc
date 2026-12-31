---
title: "Puissance"
hide_title: true
description: "Une puissance en watts, avec sa courbe des dernières 24 heures et ses extrêmes du jour."
keywords: ["consommation", "électricité", "watt"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="power" name="Puissance" summary="Une puissance en watts, avec sa courbe des dernières 24 heures et ses extrêmes du jour." family="Énergie" familyId="energie" />

<WidgetShots type="power" name="Puissance" />

<AtGlance view="La valeur en grand et sa courbe, si la commande est historisée." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Statut" type="Commande info numérique" required generic="POWER">

La puissance, en watts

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
