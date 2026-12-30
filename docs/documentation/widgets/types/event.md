---
title: "Evénement"
hide_title: true
description: "Un champ pour changer vous-même la valeur d'une commande info."
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="event" name="Evénement" summary="Un champ pour changer vous-même la valeur d'une commande info." family="Génériques" familyId="generiques" />

<WidgetShots type="event" name="Evénement" />

<AtGlance tap="Ouvre la grande vue pour écrire la valeur." view="La valeur à écrire ou à dicter, et les dernières valeurs si la commande est historisée." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Commande à mettre à jour" type="Commande info">

Commande info à mettre à jour

</Option>

</Options>

### Réglages

<Options>

<Option name="Image Envoyer" type="Image">

Icône du bouton d'envoi

</Option>

<Option name="Garder la dernière valeur" type="Case à cocher">

Conserver la dernière valeur pour ne pas avoir à le retaper

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#value#` | Valeur de la commande info |

<!-- AUTO:CONFIG:END -->
