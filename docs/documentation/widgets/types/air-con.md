---
title: "Climatiseur"
hide_title: true
description: "Un climatiseur : marche, consigne, modes, ventilation et oscillation."
keywords: ["clim", "climatisation", "pompe à chaleur", "chauffage"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="air-con" name="Climatiseur" summary="Un climatiseur : marche, consigne, modes, ventilation et oscillation." family="Chauffage, air et eau" familyId="climat" />

<WidgetShots type="air-con" name="Climatiseur" />

<AtGlance tap="Allume ou éteint le climatiseur." view="Un cadran pour régler la consigne, et les modes. La ventilation et l'oscillation se règlent dans la page de détails." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Action ON" type="Commande action" required generic="AC_ON">

Commande pour allumer

</Option>

<Option name="Action OFF" type="Commande action" required generic="AC_OFF">

Commande pour éteindre

</Option>

<Option name="Statut" type="Commande info" required generic="AC_STATE">

État du climatiseur (0 / 1, ou un nombre)

</Option>

<Option name="Consigne" type="Commande action curseur" required generic="AC_SET_TEMPERATURE">

Curseur qui règle la consigne

</Option>

<Option name="Info Consigne" type="Commande info numérique" required generic="AC_TEMPERATURE">

Consigne en cours

</Option>

<Option name="Température" type="Commande info numérique" generic="AC_INDOOR_TEMPERATURE">

Température de la pièce

</Option>

<Option name="Info Mode" type="Commande info texte" generic="AC_MODE">

Mode en cours : le nom de l'une des actions de Modes

</Option>

<Option name="Modes" type="Liste de commandes" generic="AC_SET_MODE">

Une action par mode : Froid, Chaud, Déshumidification...

</Option>

<Option name="Choix de mode" type="Commande action liste" generic="AC_SET_MODE">

Commande de type liste qui choisit le mode, à la place de Modes

</Option>

<Option name="Info Ventilation" type="Commande info" generic="AC_FAN_MODE">

Vitesse de la ventilation, en nombre ou en texte

</Option>

<Option name="Ventilation" type="Commande action" generic="AC_SET_FAN_MODE">

Règle la ventilation : un curseur si l'info est un nombre, une liste si c'est un texte

</Option>

<Option name="Info Oscillation" type="Commande info texte">

Oscillation verticale en cours (un texte)

</Option>

<Option name="Oscillation" type="Commande action liste">

Commande de type liste qui règle l'oscillation verticale

</Option>

<Option name="Info Oscillation horizontale" type="Commande info texte">

Oscillation horizontale en cours (un texte)

</Option>

<Option name="Oscillation horizontale" type="Commande action liste">

Commande de type liste qui règle l'oscillation horizontale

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

<!-- AUTO:CONFIG:END -->
