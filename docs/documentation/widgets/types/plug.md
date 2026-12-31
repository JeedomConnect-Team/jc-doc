---
title: "Prise"
hide_title: true
description: "Une prise commandée, avec la puissance de l'appareil branché dessus."
keywords: ["prise connectée", "multiprise"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="plug" name="Prise" summary="Une prise commandée, avec la puissance de l'appareil branché dessus." family="Éclairage et prises" familyId="eclairage" />

<WidgetShots type="plug" name="Prise" />

<AtGlance tap="Allume ou éteint la prise." view="Un grand interrupteur et la puissance en watts." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Allumer" type="Commande action" required generic="ENERGY_ON">

Commande pour allumer

</Option>

<Option name="Eteindre" type="Commande action" required generic="ENERGY_OFF">

Commande pour éteindre

</Option>

<Option name="Statut" type="Commande info binaire" required generic="ENERGY_STATE">

État de la prise (0 / 1)

</Option>

<Option name="Puissance" type="Commande info numérique" generic="POWER">

Puissance consommée, en watts

</Option>

</Options>

### Réglages

<Options>

<Option name="Afficher historique" type="Case à cocher">

Affiche la courbe derrière le widget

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
