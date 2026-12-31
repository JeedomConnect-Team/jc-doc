---
title: "Ventilation"
hide_title: true
description: "Un ventilateur, une VMC, une hotte ou un purificateur : marche, vitesses, oscillation et modes."
keywords: ["VMC", "ventilation"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="fan" name="Ventilation" summary="Un ventilateur, une VMC, une hotte ou un purificateur : marche, vitesses, oscillation et modes." family="Chauffage, air et eau" familyId="climat" since="2.0.0" />

<WidgetShots type="fan" name="Ventilation" />

<AtGlance tap="Allume ou éteint l'appareil." drag="Vers la gauche ou la droite : règle la vitesse." view="Une hélice qui tourne selon la vitesse, l'oscillation, les modes et la puissance." />
<!-- AUTO:HEADER:END -->

## Choisir les commandes

Ce widget convient à un ventilateur, une VMC, une hotte ou un purificateur.

| Votre appareil | Commandes à choisir |
|---|---|
| Marche et arrêt seulement | **Etat**, **Allumer**, **Eteindre** |
| Vitesse réglable avec un curseur | **Etat** (ou **Vitesse**), **Régler la vitesse** |
| VMC avec une commande par vitesse | **Etat**, et une action par vitesse dans **Modes** (Petite vitesse, Grande vitesse...) |

- **Etat** peut être un simple 0 / 1, ou directement la vitesse. S'il ne dit pas la vitesse, ajoutez la commande **Vitesse**
- Sans commande **Allumer** ou **Eteindre**, le widget utilise le curseur : vitesse maximale pour allumer, minimale pour éteindre
- Un curseur avec peu de positions (par exemple de 0 à 3) donne une touche par vitesse : « Vitesse 1 », « Vitesse 2 »... Sinon la vitesse est en %. Vérifiez le **minimum** et le **maximum** de la commande

Avec les types génériques « Ventilateur » de Jeedom, la **Création automatique** remplit l'état et le curseur de vitesse. Les autres commandes sont à choisir à la main.

## Modes

Ajoutez une action par mode dans **Modes**, avec un nom et si vous voulez une image. Pour que le mode en cours soit mis en avant, choisissez aussi l'info **Mode** : sa valeur doit être **le nom de l'un des modes** du widget (majuscules et accents ne comptent pas). Si votre équipement donne une autre valeur (`1`, `eco_plus`...), renommez les modes comme elle.

## Utilisation

En style Dynamique :

- Toucher l'icône allume ou éteint, glisser sur le widget règle la vitesse
- **Carte** : les modes, sous forme de boutons
- **Grande vue** : l'hélice tourne d'autant plus vite que l'appareil souffle fort (sauf si votre téléphone est réglé pour réduire les animations), avec la vitesse, l'oscillation, les modes et la puissance

Dans la voiture et dans les contrôles d'appareils Android, le widget allume et éteint. La vitesse et les modes se règlent dans l'application.

En style Dynamique, plusieurs éléments peuvent être masqués (les vitesses, les boutons, les modes et la puissance) dans la [personnalisation du widget](/docs/documentation/widgets/apparence#personnaliser).

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Etat" type="Commande info" required generic="FAN_SPEED_STATE">

Etat du ventilateur (Arrêt=0), ou sa vitesse

</Option>

<Option name="Vitesse" type="Commande info numérique">

Vitesse en cours, si elle n'est pas donnée par l'état

</Option>

<Option name="Allumer" type="Commande action">

Commande pour allumer. Sans elle, le widget utilise le curseur de vitesse

</Option>

<Option name="Eteindre" type="Commande action">

Commande pour éteindre. Sans elle, le widget utilise le curseur de vitesse

</Option>

<Option name="Régler la vitesse" type="Commande action curseur" generic="FAN_SPEED">

Curseur de vitesse. Avec une plage de 2 à 6 valeurs (1, 2, 3...), le widget propose une touche par vitesse

</Option>

<Option name="Oscillation" type="Commande info">

Oscillation en cours (0 / 1)

</Option>

<Option name="Activer l'oscillation" type="Commande action">

Commande pour activer l'oscillation

</Option>

<Option name="Arrêter l'oscillation" type="Commande action">

Commande pour arrêter l'oscillation

</Option>

<Option name="Mode" type="Commande info">

Mode en cours : le nom de l'un des modes ci-dessous, tel que votre équipement le donne

</Option>

<Option name="Modes" type="Liste de commandes">

Liste d'actions, une par mode ou par vitesse (Petite vitesse, Grande vitesse, Auto...)

</Option>

<Option name="Puissance" type="Commande info numérique">

Puissance consommée, en watts

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil, Contrôle depuis l'écran de verrouillage. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Etat affiché par le widget |
| `#speed#` | Vitesse |
| `#mode#` | Mode en cours |
| `#power#` | Puissance |

<!-- AUTO:CONFIG:END -->
