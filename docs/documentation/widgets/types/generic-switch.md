---
title: "Générique switch"
hide_title: true
description: "Tout ce qui a une commande pour allumer, une pour éteindre et un état."
keywords: ["interrupteur", "on off", "bascule"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="generic-switch" name="Générique switch" summary="Tout ce qui a une commande pour allumer, une pour éteindre et un état." family="Génériques" familyId="generiques" />

<WidgetShots type="generic-switch" name="Générique switch" />

<AtGlance tap="Allume ou éteint." view="Un grand interrupteur, à toucher ou à faire glisser." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Action ON" type="Commande action" required>

Commande pour allumer

</Option>

<Option name="Action OFF" type="Commande action" required>

Commande pour éteindre

</Option>

<Option name="Statut" type="Commande info binaire" required>

État en cours (0 / 1)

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

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil, Contrôle depuis l'écran de verrouillage. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#value#` | Valeur de la commande de statut |

<!-- AUTO:CONFIG:END -->
