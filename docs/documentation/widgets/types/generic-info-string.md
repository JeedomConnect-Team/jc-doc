---
title: "Générique texte"
hide_title: true
description: "N'importe quel texte donné par Jeedom."
keywords: ["texte", "afficher une valeur"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="generic-info-string" name="Générique texte" summary="N'importe quel texte donné par Jeedom." family="Génériques" familyId="generiques" />

<WidgetShots type="generic-info-string" name="Générique texte" />

<AtGlance view="Le texte et, si la commande est historisée, la liste des derniers textes." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Statut" type="Commande info texte" required>

La commande à afficher

</Option>

</Options>

### Réglages

<Options>

<Option name="Texte statut" type="Texte">

Texte affiché à la place de la valeur. Écrivez `#value#` à l'endroit où vous voulez la valeur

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
