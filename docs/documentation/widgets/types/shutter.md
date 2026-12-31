---
title: "Volet"
hide_title: true
description: "Un volet roulant ou un store, avec sa position et ses lamelles s'il en a."
keywords: ["store", "volet roulant", "BSO", "lamelles", "persienne"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="shutter" name="Volet" summary="Un volet roulant ou un store, avec sa position et ses lamelles s'il en a." family="Volets, portes et fenêtres" familyId="ouvrants" />

<WidgetShots type="shutter" name="Volet" />

<AtGlance tap="Ferme le volet s'il est ouvert, l'ouvre s'il est fermé." drag="Vers le haut ou le bas : règle la position, si votre volet a une commande de position." view="Une fenêtre avec le volet à la bonne hauteur, les boutons ouvrir, arrêter et fermer, et des positions toutes prêtes." />
<!-- AUTO:HEADER:END -->

## Store à lamelles

<WidgetShots type="shutter" only="tilt" name="Store à lamelles" label="Grande vue d'un store à lamelles" />

À partir de la version 2.0.0, un volet peut aussi piloter les lamelles d'un store (brise-soleil orientable). Toutes ces commandes sont facultatives : renseignez celles que propose votre équipement.

- **Lamelles** donne l'inclinaison. Avec une commande numérique, la valeur minimale correspond aux lamelles fermées et la maximale aux lamelles ouvertes ; si c'est l'inverse chez vous, cochez l'option « Inverser » de la commande.
- **Incliner les lamelles** ajoute un curseur, **Ouvrir les lamelles** et **Fermer les lamelles** deux boutons.

Ces réglages se trouvent dans la vue détails du widget et, avec le style Dynamique, dans sa grande vue, où les lamelles dessinées suivent leur inclinaison. Sur la grille, glisser sur le widget règle toujours la position du store.

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Statut" type="Commande info" generic="FLAP_STATE">

Position du volet (un nombre), ou ouvert / fermé (0 / 1)

</Option>

<Option name="Monter" type="Commande action" required generic="FLAP_UP">

Commande pour ouvrir le volet

</Option>

<Option name="Descendre" type="Commande action" required generic="FLAP_DOWN">

Commande pour fermer le volet

</Option>

<Option name="Stop" type="Commande action" generic="FLAP_STOP">

Commande pour arrêter le volet en route

</Option>

<Option name="Position" type="Commande action curseur" generic="FLAP_SLIDER">

Curseur qui règle la position. Nécessaire pour glisser le doigt sur le widget

</Option>

<Option name="Lamelles" type="Commande info" generic="FLAP_BSO_STATE">

Store à lamelles : inclinaison des lamelles (numérique : 0 = fermées, maximum = ouvertes, ou binaire)

</Option>

<Option name="Incliner les lamelles" type="Commande action curseur">

Store à lamelles : commande d'inclinaison (curseur). Nécessite l'état numérique des lamelles

</Option>

<Option name="Ouvrir les lamelles" type="Commande action" generic="FLAP_BSO_UP">

Store à lamelles : commande pour ouvrir les lamelles

</Option>

<Option name="Fermer les lamelles" type="Commande action" generic="FLAP_BSO_DOWN">

Store à lamelles : commande pour fermer les lamelles

</Option>

<Option name="Puissance" type="Commande info numérique" generic="POWER">

Puissance consommée, en watts

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil, Contrôle depuis l'écran de verrouillage. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Statut 'Ouvert' ou 'Fermé' |
| `#value#` | Pourcentage d'ouverture |

<!-- AUTO:CONFIG:END -->
