---
title: "Compteur"
hide_title: true
description: "Tout ce qui se compte : ajouter, enlever, remettre à zéro, et suivre un objectif."
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="counter" name="Compteur" summary="Tout ce qui se compte : ajouter, enlever, remettre à zéro, et suivre un objectif." family="Au quotidien" familyId="quotidien" since="2.0.0" />

<WidgetShots type="counter" name="Compteur" />

<AtGlance view="Un anneau qui se remplit jusqu'à l'objectif, les boutons, et l'historique si la commande est historisée." />
<!-- AUTO:HEADER:END -->

## Choisir les commandes

Ce widget convient à tout ce qui se compte : verres d'eau, cafés, passages, cycles de lave-linge...

- **Valeur** est la seule commande obligatoire
- **Ajouter**, **Enlever** et **Remettre à zéro** sont des actions de votre équipement. Le widget ne calcule rien lui-même : il les envoie, puis affiche la nouvelle valeur
- **Objectif** est un nombre que vous écrivez. Le widget montre alors la progression, ce qui reste, puis « Objectif atteint »

:::tip Créer un compteur avec un virtuel
Dans un équipement virtuel, créez une info numérique « Nombre », puis des actions qui la modifient, avec comme valeur `#[Pièce][Compteur][Nombre]# + 1`, `#[Pièce][Compteur][Nombre]# - 1` et `0`. Pour repartir de zéro chaque nuit, lancez la dernière depuis un scénario.
:::

La **Création automatique** ne propose pas ce type.

## Utilisation

- **Carte** : la valeur, les touches - et +, et la progression s'il y a un objectif
- **Grand widget** et page de détails : un anneau qui se remplit jusqu'à l'objectif, les trois boutons, et l'historique si la commande est historisée

Dans la voiture et dans les contrôles d'appareils Android, le widget affiche seulement la valeur.

En style Dynamique, plusieurs éléments peuvent être masqués (les boutons et l'historique) dans la [personnalisation du widget](/docs/documentation/widgets/apparence#personnaliser).

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Valeur" type="Commande info numérique" required>

Valeur du compteur

</Option>

<Option name="Ajouter" type="Commande action">

Commande qui ajoute 1

</Option>

<Option name="Enlever" type="Commande action">

Commande qui enlève 1

</Option>

<Option name="Remettre à zéro" type="Commande action">

Commande qui remet le compteur à zéro

</Option>

</Options>

### Réglages

<Options>

<Option name="Objectif" type="Texte">

Valeur à atteindre (un nombre) : le widget montre alors la progression

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil, Contrôle depuis l'écran de verrouillage. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Etat affiché par le widget |
| `#value#` | Valeur |
| `#goal#` | Objectif |

<!-- AUTO:CONFIG:END -->
