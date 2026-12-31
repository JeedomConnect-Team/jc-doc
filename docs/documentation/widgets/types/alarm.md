---
title: "Alarme"
hide_title: true
description: "Une alarme : armer, désarmer, choisir un mode, et voir si elle est déclenchée."
keywords: ["sécurité", "armer", "intrusion"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="alarm" name="Alarme" summary="Une alarme : armer, désarmer, choisir un mode, et voir si elle est déclenchée." family="Sécurité et présence" familyId="securite" />

<WidgetShots type="alarm" name="Alarme" />

<AtGlance tap="Arme ou désarme l'alarme." view="Un bouton par mode, et « Désarmé ». Toucher un mode choisit ce mode, puis arme l'alarme." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Actif" type="Commande info binaire" required generic="ALARM_ENABLE_STATE">

Alarme armée ou non (0 / 1)

</Option>

<Option name="Statut" type="Commande info binaire" generic="ALARM_STATE">

Alarme déclenchée ou non (0 / 1)

</Option>

<Option name="Action activer" type="Commande action" generic="ALARM_ARMED">

Commande pour armer l'alarme

</Option>

<Option name="Action désactiver" type="Commande action" generic="ALARM_RELEASED">

Commande pour désarmer l'alarme

</Option>

<Option name="Info mode" type="Commande info texte" generic="ALARM_MODE">

Mode en cours

</Option>

<Option name="Modes" type="Liste de commandes" generic="ALARM_SET_MODE">

Une action par mode : Nuit, Absent...

</Option>

<Option name="Statut immédiat" type="Commande info binaire">

Commande binaire pour le pré-armement / pré-alarme

</Option>

</Options>

### Réglages

<Options>

<Option name="Mode en ligne" type="Case à cocher">

Affiche les modes sur une seule ligne défilante

</Option>

<Option name="Délais d'activation" type="Texte">

Durée en minutes avant activation

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil, Contrôle depuis l'écran de verrouillage. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Statut de l'alarme |

<!-- AUTO:CONFIG:END -->
