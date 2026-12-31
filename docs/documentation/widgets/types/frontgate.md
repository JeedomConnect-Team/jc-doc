---
title: "Portail coulissant"
hide_title: true
description: "Un portail coulissant, avec une ouverture partielle pour les piétons s'il en a une."
keywords: ["portail", "portillon"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="frontgate" name="Portail coulissant" summary="Un portail coulissant, avec une ouverture partielle pour les piétons s'il en a une." family="Volets, portes et fenêtres" familyId="ouvrants" />

<WidgetShots type="frontgate" name="Portail coulissant" />

<AtGlance tap="Ferme le portail s'il est ouvert, l'ouvre s'il est fermé." view="L'état du portail et ses boutons : ouvrir, piéton, fermer." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Statut" type="Commande info" generic="BARRIER_STATE">

Etat du portail (Fermé=0, Ouvert=1, Piéton=2 [optionnel])

</Option>

<Option name="Ouvrir" type="Commande action" required generic="GB_OPEN">

Ouverture totale du portail

</Option>

<Option name="Fermer" type="Commande action" required generic="GB_CLOSE">

Fermeture du portail

</Option>

<Option name="Piéton" type="Commande action">

Ouverture partielle, pour les piétons

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil, Contrôle depuis l'écran de verrouillage. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Statut 'Ouvert', 'Fermé' ou 'Piéton' |

<!-- AUTO:CONFIG:END -->
