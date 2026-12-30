---
title: "Humidificateur"
hide_title: true
description: "Un humidificateur ou un déshumidificateur : humidité, consigne, réservoir et modes."
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="humidifier" name="Humidificateur" summary="Un humidificateur ou un déshumidificateur : humidité, consigne, réservoir et modes." family="Chauffage, air et eau" familyId="climat" since="2.0.0" />

<WidgetShots type="humidifier" name="Humidificateur" />

<AtGlance tap="Allume ou éteint l'appareil." view="Un cadran avec l'humidité et la consigne, le niveau du réservoir et les modes." />
<!-- AUTO:HEADER:END -->

## Choisir les commandes

Le même widget sert pour un **humidificateur** et un **déshumidificateur** : choisissez le vôtre dans **Type d'appareil**.

Aucune commande n'est obligatoire, mais le widget est surtout utile avec **Etat** et **Humidité mesurée**. Si votre appareil ne mesure pas l'humidité, vous pouvez choisir la commande d'un autre capteur de la pièce.

Sans **Consigne**, le widget montre l'humidité mesurée sur un cadran. Avec une consigne, le cadran sert à la régler.

La **Création automatique** ne remplit que la consigne : Jeedom n'a pas de type générique pour le reste de l'appareil.

## Réservoir

La commande **Réservoir** peut être :

- un niveau d'eau en % : le widget prévient sous 5 % pour un humidificateur, au-dessus de 95 % pour un déshumidificateur
- une alerte : 1 quand le réservoir est vide (humidificateur) ou plein (déshumidificateur). Si votre appareil fait l'inverse, cochez **Inverser** dans les réglages de la commande

## Modes

Ajoutez une action par mode dans **Modes**, avec un nom et si vous voulez une image. Pour que le mode en cours soit mis en avant, choisissez aussi l'info **Mode** : sa valeur doit être **le nom de l'un des modes** du widget (majuscules et accents ne comptent pas). Si votre équipement donne une autre valeur (`1`, `eco_plus`...), renommez les modes comme elle.

## Utilisation

- Toucher l'icône allume ou éteint l'appareil
- **Carte** : l'humidité, l'état, la consigne avec les touches - et +, et les modes. « Réservoir vide » ou « Réservoir plein » remplace l'état quand il faut intervenir
- **Grand widget** et page de détails : le cadran, le niveau du réservoir, la puissance, les modes et l'historique de l'humidité

Dans la voiture et dans les contrôles d'appareils Android, le widget allume et éteint. La consigne et les modes se règlent dans l'application.

En style Dynamique, plusieurs éléments peuvent être masqués (l'humidité, la consigne, le réservoir, les modes et l'historique) dans la [personnalisation du widget](/docs/documentation/widgets/apparence#personnaliser).

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Etat" type="Commande info">

Etat de l'appareil (En marche=1, Arrêt=0)

</Option>

<Option name="Humidité mesurée" type="Commande info numérique">

Humidité de la pièce en %

</Option>

<Option name="Info Consigne" type="Commande info numérique" generic="HUMIDITY_SETPOINT">

Consigne en cours

</Option>

<Option name="Consigne" type="Commande action curseur" generic="HUMIDITY_SET_SETPOINT">

Curseur qui règle la consigne

</Option>

<Option name="Allumer" type="Commande action">

Commande pour allumer

</Option>

<Option name="Eteindre" type="Commande action">

Commande pour éteindre

</Option>

<Option name="Réservoir" type="Commande info">

Niveau d'eau en %, ou alerte (1 = réservoir vide pour un humidificateur, plein pour un déshumidificateur)

</Option>

<Option name="Mode" type="Commande info">

Mode en cours : le nom de l'un des modes ci-dessous, tel que votre équipement le donne

</Option>

<Option name="Modes" type="Liste de commandes">

Liste d'actions, une par mode (Auto, Nuit, Turbo...)

</Option>

<Option name="Puissance" type="Commande info numérique">

Puissance consommée, en watts

</Option>

</Options>

### Réglages

<Options>

<Option name="Type d'appareil" type="Liste de choix">

Humidificateur si vide

Choix : Humidificateur, Déshumidificateur

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil, Contrôle depuis l'écran de verrouillage. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Etat affiché par le widget |
| `#value#` | Humidité mesurée |
| `#setpoint#` | Consigne |
| `#level#` | Niveau du réservoir |
| `#mode#` | Mode en cours |
| `#power#` | Puissance |

<!-- AUTO:CONFIG:END -->
