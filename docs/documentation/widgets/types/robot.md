---
title: "Robot"
hide_title: true
description: "Un robot aspirateur ou tondeuse : état, batterie, démarrage, retour à la base, pièces et programmes."
keywords: ["aspirateur", "tondeuse", "Roborock", "Landroid"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="robot" name="Robot" summary="Un robot aspirateur ou tondeuse : état, batterie, démarrage, retour à la base, pièces et programmes." family="Au quotidien" familyId="quotidien" since="2.0.0" />

<WidgetShots type="robot" name="Robot" />

<AtGlance tap="Démarre le robot, le met en pause, ou le fait repartir." view="Le robot en mouvement, ses commandes, la batterie, les pièces et les modes." />
<!-- AUTO:HEADER:END -->

## Choisir les commandes

Ce widget convient à un robot aspirateur ou laveur et, avec **Type d'appareil** sur « Robot tondeuse », à un robot tondeuse.

Seule la commande **Démarrer** est obligatoire. Les autres dépendent de votre robot :

| Votre robot | Commandes à choisir |
|---|---|
| Marche et arrêt seulement | **Démarrer**, **Retour à la base**, et si possible **Etat** et **Sur sa base** |
| Aspirateur connecté | **Etat**, **Batterie**, **Démarrer**, **Mettre en pause**, **Arrêter**, **Retour à la base** |
| Nettoyage par pièce | les mêmes, avec une action par pièce dans **Pièces et programmes** et l'info **Pièce en cours** |
| Tondeuse | **Etat**, **Batterie**, **Démarrer**, **Mettre en pause**, **Retour à la base** |

Jeedom n'a de type générique que pour la base et la batterie : les autres commandes sont à choisir à la main.

- **Reprendre** n'est utile que si votre robot a une commande différente de **Démarrer** pour repartir après une pause
- **Bac à poussière plein** et **Erreur** s'affichent en rouge dans la grande vue
- Pour l'usure des brosses, du filtre ou des lames, utilisez les **Widgets supplémentaires** : ils s'affichent dans la page de détails

## Etat du robot {#etat}

Chaque marque donne l'état à sa façon. Le widget reconnaît :

- un **texte** en français ou en anglais : `Nettoyage`, `En charge`, `Retour à la base`, `cleaning`, `docked`, `paused`...
- le **code** d'un aspirateur Roborock ou Xiaomi, ou celui d'une tondeuse Landroid (choisissez alors « Robot tondeuse » dans **Type d'appareil**)
- une commande **binaire** : 1 = en marche

Il en déduit l'un de ces états : nettoie (ou tond la pelouse), en pause, retourne à sa base, sur sa base, en charge, à l'arrêt, en erreur. Pour un aspirateur avec une station, il indique aussi quand elle vide le bac, lave ou sèche la serpillière.

Un texte qui n'est pas reconnu est affiché tel quel, et toutes les commandes restent proposées.

:::tip Un code d'une autre marque
Les codes d'une autre marque peuvent être mal interprétés. Créez une commande info **Autre** dans un équipement du plugin Virtuel, qui traduit le code en texte, et choisissez-la comme **Etat**. Par exemple, avec la commande qui donne le code à la place de `#1234#` :

`(#1234# == 3) ? "nettoyage" : ((#1234# == 5) ? "en charge" : "arret")`
:::

Si l'état ne dit pas que le robot est sur sa base ou en charge, ajoutez les commandes **Sur sa base** et **En charge**.

## Modes

Ajoutez une action par mode ou par puissance d'aspiration dans **Modes**. Pour que le mode en cours soit mis en avant, choisissez aussi l'info **Mode** : sa valeur doit être **le nom de l'un des modes** du widget (majuscules et accents ne comptent pas).

## Utilisation

En style Dynamique :

- **Vignette et carte** : l'état et la batterie. Toucher l'icône démarre le robot, le met en pause s'il travaille (ou l'arrête, s'il n'a pas de commande de pause), ou le fait repartir s'il est en pause
- **Carte** : les boutons démarrer / pause et retour à la base, puis les pièces et programmes
- **Grande vue** : le robot se déplace sur le sol ou la pelouse quand il travaille, et rejoint sa base quand il rentre (sauf si votre téléphone est réglé pour réduire les animations). Le dessin illustre son état, ce n'est pas sa position réelle. En dessous : les commandes, la batterie, la surface, la durée, les pièces et programmes, les modes

Le widget devient rouge quand le robot est en erreur, avec le texte ou le code de l'erreur.

Dans la voiture et dans les contrôles d'appareils Android, le widget démarre le robot ou le renvoie à sa base. Sans commande **Retour à la base**, il l'arrête ou le met en pause.

En style Dynamique, plusieurs éléments peuvent être masqués (les commandes, la batterie et les mesures, les pièces, programmes et modes) dans la [personnalisation du widget](/docs/documentation/widgets/apparence#personnaliser).

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Etat" type="Commande info">

Ce que fait le robot : un texte (Nettoyage, En charge, docked...), le code d'un Roborock, d'un Xiaomi ou d'un Landroid, ou En marche=1

</Option>

<Option name="Sur sa base" type="Commande info" generic="DOCK_STATE">

Sur sa base=1. Utile si l'état ne le dit pas

</Option>

<Option name="Batterie" type="Commande info numérique" generic="BATTERY">

Niveau de batterie en %

</Option>

<Option name="En charge" type="Commande info" generic="BATTERY_CHARGING">

En charge=1

</Option>

<Option name="Démarrer" type="Commande action" required>

Commande pour démarrer le robot

</Option>

<Option name="Reprendre" type="Commande action">

Reprendre après une pause, si ce n'est pas la même commande que Démarrer

</Option>

<Option name="Mettre en pause" type="Commande action">

Commande pour mettre le robot en pause

</Option>

<Option name="Arrêter" type="Commande action">

Commande pour arrêter le robot

</Option>

<Option name="Retour à la base" type="Commande action" generic="DOCK">

Commande pour renvoyer le robot à sa base

</Option>

<Option name="Localiser" type="Commande action">

Fait sonner ou parler le robot

</Option>

<Option name="Pièces et programmes" type="Liste de commandes">

Liste d'actions : nettoyer la cuisine, tout l'étage, tondre les bordures...

</Option>

<Option name="Mode" type="Commande info">

Mode en cours : le nom de l'un des modes ci-dessous, tel que votre équipement le donne

</Option>

<Option name="Modes" type="Liste de commandes">

Liste d'actions, une par mode ou par puissance d'aspiration (Silencieux, Standard, Turbo...)

</Option>

<Option name="Erreur" type="Commande info">

Texte de l'erreur, ou son code. Vide ou 0 sans erreur

</Option>

<Option name="Bac à poussière plein" type="Commande info">

Plein=1

</Option>

<Option name="Pièce en cours" type="Commande info">

Nom de la pièce où se trouve le robot

</Option>

<Option name="Surface" type="Commande info numérique">

Surface nettoyée ou tondue

</Option>

<Option name="Durée" type="Commande info">

Durée du nettoyage ou de la tonte, en minutes sauf si l'unité de la commande est s ou h

</Option>

</Options>

### Réglages

<Options>

<Option name="Type d'appareil" type="Liste de choix">

Robot aspirateur si vide

Choix : Robot aspirateur, Robot tondeuse

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil, Contrôle depuis l'écran de verrouillage. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Etat affiché par le widget |
| `#battery#` | Niveau de batterie |
| `#place#` | Pièce en cours de nettoyage |
| `#error#` | Erreur en cours |
| `#mode#` | Mode en cours |
| `#area#` | Surface nettoyée ou tondue |
| `#duration#` | Durée |

<!-- AUTO:CONFIG:END -->
