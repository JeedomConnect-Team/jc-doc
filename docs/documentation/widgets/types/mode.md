---
title: "Mode"
hide_title: true
description: "Le mode en cours (Jour, Nuit, Vacances...) et un bouton par mode, par exemple avec le plugin Mode."
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="mode" name="Mode" summary="Le mode en cours (Jour, Nuit, Vacances...) et un bouton par mode, par exemple avec le plugin Mode." family="Au quotidien" familyId="quotidien" />

<WidgetShots type="mode" name="Mode" />

<AtGlance tap="Ouvre la grande vue pour choisir un mode." view="Un bouton par mode, avec votre icône si vous en avez choisi une." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Info mode" type="Commande info texte" required generic="MODE_STATE">

Mode en cours

</Option>

<Option name="Modes" type="Liste de commandes" required generic="MODE_SET_STATE">

Une action par mode, chacune avec son nom et son icône

</Option>

</Options>

### Réglages

<Options>

<Option name="Contenu dans la carte" type="Case à cocher">

Place les boutons sous le titre de la carte plutôt qu'à droite

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#value#` | Valeur de la commande de statut |

<!-- AUTO:CONFIG:END -->
