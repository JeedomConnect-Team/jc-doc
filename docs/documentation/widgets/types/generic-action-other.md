---
title: "Générique actions"
hide_title: true
description: "Un ou plusieurs boutons, un par commande Jeedom."
keywords: ["bouton", "lancer une action", "télécommande"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="generic-action-other" name="Générique actions" summary="Un ou plusieurs boutons, un par commande Jeedom." family="Génériques" familyId="generiques" />

<WidgetShots type="generic-action-other" name="Générique actions" />

<AtGlance tap="Avec une seule action, la lance. Avec plusieurs, ouvre la grande vue pour choisir." view="Une carte par action. Une coche confirme que Jeedom l'a reçue." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Actions" type="Liste de commandes" required>

Les commandes à lancer, chacune avec son nom et son icône

</Option>

</Options>

### Réglages

<Options>

<Option name="Contenu dans la carte" type="Case à cocher">

Place les boutons sous le titre de la carte plutôt qu'à droite

</Option>

<Option name="Mode en ligne" type="Case à cocher">

Affiche les actions sur une seule ligne défilante

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil, Contrôle depuis l'écran de verrouillage. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |

<!-- AUTO:CONFIG:END -->
