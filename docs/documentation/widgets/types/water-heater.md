---
title: "Chauffe-eau"
hide_title: true
description: "Un chauffe-eau ou un ballon : température, eau chaude disponible, consigne, modes et consommation."
keywords: ["cumulus", "chauffe-eau", "eau chaude"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="water-heater" name="Chauffe-eau" summary="Un chauffe-eau ou un ballon : température, eau chaude disponible, consigne, modes et consommation." family="Chauffage, air et eau" familyId="climat" since="2.0.0" />

<WidgetShots type="water-heater" name="Chauffe-eau" />

<AtGlance tap="Allume ou éteint le chauffe-eau, s'il a ces commandes." view="Un ballon dont la partie chaude suit l'eau disponible, la consigne, les modes et la consommation." />
<!-- AUTO:HEADER:END -->

## Choisir les commandes

Seul l'**Etat** est obligatoire. Il peut être :

- un nombre : 1 quand le chauffe-eau chauffe, 0 à l'arrêt (l'état d'un contacteur, par exemple)
- un texte : « Chauffe », « Arrêt », ou tout autre mot (« Veille », « Attente »...), affiché comme « En veille »

**Eau chaude disponible** peut être en % ou en litres. En litres, indiquez la capacité du ballon dans le **maximum** de la commande : sans lui, le widget compte sur 100.

La **Création automatique** ne propose pas ce type : Jeedom n'a pas de type générique pour les chauffe-eau.

## Modes

Ajoutez une action par mode dans **Modes**, avec un nom et si vous voulez une image. Pour que le mode en cours soit mis en avant, choisissez aussi l'info **Mode** : sa valeur doit être **le nom de l'un des modes** du widget (majuscules et accents ne comptent pas). Si votre équipement donne une autre valeur (`1`, `eco_plus`...), renommez les modes comme elle.

## Utilisation

- **Vignette** : la température de l'eau
- **Carte** : l'état, la consigne avec les touches - et +, et les modes
- **Grand widget** et page de détails : un ballon dont la partie chaude suit l'eau disponible, la température, la consigne, la consommation, les modes et l'historique

Dans la voiture et dans les contrôles d'appareils Android, le widget allume et éteint. La consigne et les modes se règlent dans l'application.

:::note
Baisser la température d'un ballon favorise les légionelles. Suivez les réglages conseillés par votre fabricant.
:::

En style Dynamique, plusieurs éléments peuvent être masqués (la température, la consigne, les modes, la consommation et l'historique) dans la [personnalisation du widget](/docs/documentation/widgets/apparence#personnaliser).

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Etat" type="Commande info" required>

Etat du chauffe-eau (Chauffe=1, Arrêt=0), ou un texte (Chauffe, Veille, Arrêt...)

</Option>

<Option name="Température de l'eau" type="Commande info numérique">

Température de l'eau

</Option>

<Option name="Info Consigne" type="Commande info numérique">

Consigne en cours

</Option>

<Option name="Consigne" type="Commande action curseur">

Curseur qui règle la consigne

</Option>

<Option name="Allumer" type="Commande action">

Commande pour allumer

</Option>

<Option name="Eteindre" type="Commande action">

Commande pour éteindre

</Option>

<Option name="Eau chaude disponible" type="Commande info numérique">

Quantité d'eau chaude restante, en % ou en litres (indiquez alors le maximum de la commande)

</Option>

<Option name="Mode" type="Commande info">

Mode en cours : le nom de l'un des modes ci-dessous, tel que votre équipement le donne

</Option>

<Option name="Modes" type="Liste de commandes">

Liste d'actions, une par mode (Auto, Forcé, Absence...)

</Option>

<Option name="Puissance" type="Commande info numérique">

Puissance consommée, en watts

</Option>

<Option name="Consommation du jour" type="Commande info numérique">

Énergie consommée aujourd'hui

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil, Contrôle depuis l'écran de verrouillage. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Etat affiché par le widget |
| `#value#` | Température de l'eau |
| `#setpoint#` | Consigne |
| `#level#` | Eau chaude disponible |
| `#mode#` | Mode en cours |
| `#power#` | Puissance |
| `#energy#` | Consommation du jour |

<!-- AUTO:CONFIG:END -->
