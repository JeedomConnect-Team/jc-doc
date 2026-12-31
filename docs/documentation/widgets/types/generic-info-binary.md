---
title: "Générique binaire"
hide_title: true
description: "N'importe quel état en 0 ou 1, avec vos propres textes."
keywords: ["capteur", "vrai faux"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="generic-info-binary" name="Générique binaire" summary="N'importe quel état en 0 ou 1, avec vos propres textes." family="Génériques" familyId="generiques" />

<WidgetShots type="generic-info-binary" name="Générique binaire" />

<AtGlance view="L'état et, si la commande est historisée, la liste des derniers changements." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Statut" type="Commande info binaire" required>

La commande à afficher (0 / 1)

</Option>

</Options>

### Réglages

<Options>

<Option name="Texte 0" type="Texte">

Texte affiché lorsque la valeur est 0

</Option>

<Option name="Texte 1" type="Texte">

Texte affiché lorsque la valeur est 1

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
