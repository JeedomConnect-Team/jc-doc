---
title: "Lumière On/Off"
hide_title: true
description: "Une lampe qui s'allume et s'éteint, sans réglage d'intensité."
keywords: ["lampe", "ampoule", "éclairage", "interrupteur", "lumière"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="single-light-switch" name="Lumière On/Off" summary="Une lampe qui s'allume et s'éteint, sans réglage d'intensité." family="Éclairage et prises" familyId="eclairage" />

<WidgetShots type="single-light-switch" name="Lumière On/Off" />

<AtGlance tap="Allume ou éteint la lampe." view="Un grand interrupteur, à toucher ou à faire glisser, avec la puissance si elle est mesurée." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Action ON" type="Commande action" required generic="LIGHT_ON">

Commande pour allumer

</Option>

<Option name="Action OFF" type="Commande action" required generic="LIGHT_OFF">

Commande pour éteindre

</Option>

<Option name="Statut" type="Commande info" required generic="LIGHT_STATE">

État de la lampe (0 / 1, ou une intensité)

</Option>

<Option name="Puissance" type="Commande info numérique" generic="POWER">

Puissance consommée, en watts

</Option>

</Options>

### Réglages

<Options>

<Option name="Arrière plan automatique" type="Case à cocher">

Le fond du widget suit l'état ou la couleur de l'appareil (style Classique)

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil, Contrôle depuis l'écran de verrouillage. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Statut 'Eteint' ou 'Allumé' |
| `#value#` | Valeur de la commande de statut |

<!-- AUTO:CONFIG:END -->
