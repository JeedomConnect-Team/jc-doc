---
title: "Lumière de couleurs"
hide_title: true
description: "Une lampe dont vous choisissez la couleur. Le widget prend la couleur de la lampe."
keywords: ["lampe", "ampoule", "éclairage", "RGB", "LED", "couleur", "lumière"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="single-light-color" name="Lumière de couleurs" summary="Une lampe dont vous choisissez la couleur. Le widget prend la couleur de la lampe." family="Éclairage et prises" familyId="eclairage" />

<WidgetShots type="single-light-color" name="Lumière de couleurs" />

<AtGlance tap="Allume ou éteint la lampe." drag="Vers la gauche ou la droite : règle l'intensité." view="L'intensité, le disque des couleurs, des couleurs toutes prêtes et le réglage du blanc." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Couleur action" type="Commande action couleur" required generic="LIGHT_SET_COLOR">

Commande qui choisit la couleur

</Option>

<Option name="Info Couleur" type="Commande info texte" required generic="LIGHT_COLOR">

Couleur de la lumière

</Option>

<Option name="Action ON" type="Commande action" generic="LIGHT_ON">

Commande pour allumer

</Option>

<Option name="Action OFF" type="Commande action" generic="LIGHT_OFF">

Commande pour éteindre

</Option>

<Option name="Statut" type="Commande info binaire" generic="LIGHT_STATE_BOOL">

État de la lampe (0 / 1). Sans lui, la lampe est allumée dès que son intensité dépasse 0

</Option>

<Option name="Intensité" type="Commande action curseur" generic="LIGHT_SLIDER">

Curseur qui règle l'intensité

</Option>

<Option name="Info Intensité" type="Commande info numérique" generic="LIGHT_STATE">

Intensité en cours

</Option>

<Option name="Température blanc" type="Commande action curseur" generic="LIGHT_SET_COLOR_TEMP">

Curseur qui règle la température du blanc (chaud ou froid)

</Option>

<Option name="Info Temp. blanc" type="Commande info numérique" generic="LIGHT_COLOR_TEMP">

Température du blanc en cours

</Option>

<Option name="Puissance" type="Commande info numérique" generic="POWER">

Puissance consommée, en watts

</Option>

</Options>

### Réglages

<Options>

<Option name="Arrière plan automatique" type="Case à cocher">

Le fond du widget suit l'état ou la couleur de l'appareil (style Classique)

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil, Contrôle depuis l'écran de verrouillage. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Statut 'Eteint' ou 'Allumé' |
| `#value#` | Valeur de la commande de statut |

<!-- AUTO:CONFIG:END -->
