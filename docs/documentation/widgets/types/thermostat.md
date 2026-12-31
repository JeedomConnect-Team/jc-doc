---
title: "Thermostat"
hide_title: true
description: "Un thermostat : température de la pièce, consigne et modes. Compatible avec le plugin Thermostat de Jeedom."
keywords: ["chauffage", "radiateur", "chaudière", "consigne"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="thermostat" name="Thermostat" summary="Un thermostat : température de la pièce, consigne et modes. Compatible avec le plugin Thermostat de Jeedom." family="Chauffage, air et eau" familyId="climat" />

<WidgetShots type="thermostat" name="Thermostat" />

<AtGlance tap="Ouvre la grande vue pour choisir un mode, si le thermostat en a." view="Un cadran pour régler la consigne, la température de la pièce et les modes." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Statut" type="Commande info" required generic="THERMOSTAT_STATE">

État du thermostat : un texte (Chauffage, Arrêté...) ou 0 / 1

</Option>

<Option name="Consigne" type="Commande action curseur" required generic="THERMOSTAT_SET_SETPOINT">

Curseur qui règle la consigne. Avec le plugin Thermostat, c'est la commande « Thermostat »

</Option>

<Option name="Info Consigne" type="Commande info numérique" required generic="THERMOSTAT_SETPOINT">

Consigne en cours

</Option>

<Option name="Température intérieure" type="Commande info numérique" required generic="THERMOSTAT_TEMPERATURE">

Température de la pièce

</Option>

<Option name="Température extérieure" type="Commande info numérique" generic="THERMOSTAT_TEMPERATURE_OUTDOOR">

Température dehors

</Option>

<Option name="Info Mode" type="Commande info texte" generic="THERMOSTAT_MODE">

Mode en cours

</Option>

<Option name="Modes" type="Liste de commandes" generic="THERMOSTAT_SET_MODE">

Une action par mode : Confort, Eco, Hors-gel...

</Option>

<Option name="Puissance" type="Commande info numérique">

Puissance de chauffe, en %

</Option>

<Option name="Info verrou" type="Commande info binaire" generic="THERMOSTAT_LOCK">

Dit si le thermostat est verrouillé (0 / 1). La consigne n'est alors plus réglable

</Option>

<Option name="Verrouillage" type="Commande action" generic="THERMOSTAT_SET_LOCK">

Commande pour verrouiller le thermostat

</Option>

<Option name="Déverrouillage" type="Commande action" generic="THERMOSTAT_SET_UNLOCK">

Commande pour déverrouiller le thermostat

</Option>

</Options>

### Réglages

<Options>

<Option name="Modes dans la carte" type="Case à cocher">

Affiche les modes sur la carte

</Option>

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
| `#lockText#` | Etat 'Vérouillé' ou 'Déverrouillé' |

<!-- AUTO:CONFIG:END -->
