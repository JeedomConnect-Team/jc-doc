---
title: "Vanne / arrosage"
hide_title: true
description: "Une vanne d'eau, de gaz ou d'arrosage : ouverture, durée, débit et humidité du sol."
keywords: ["eau", "arrosage", "gaz"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="valve" name="Vanne / arrosage" summary="Une vanne d'eau, de gaz ou d'arrosage : ouverture, durée, débit et humidité du sol." family="Chauffage, air et eau" familyId="climat" since="2.0.0" />

<WidgetShots type="valve" name="Vanne / arrosage" />

<AtGlance tap="Ouvre ou ferme la vanne." drag="Vers la gauche ou la droite : règle l'ouverture, si votre vanne le permet." view="L'eau qui circule dans la canalisation, l'ouverture, les durées et les mesures." />
<!-- AUTO:HEADER:END -->

## Choisir les commandes

Choisissez d'abord le **Type de vanne** (arrosage, eau ou gaz) : il change l'icône et la couleur du widget.

| Votre vanne | Commandes à choisir |
|---|---|
| Ouverte ou fermée | **Etat**, **Ouvrir**, **Fermer** |
| Avec une ouverture réglable | **Etat** (l'ouverture en %), **Régler l'ouverture** |
| Programmateur d'arrosage | En plus : **Ouvrir pendant** et **Temps restant** |

- **Ouvrir pendant** est un curseur **en minutes**. Le widget propose alors plusieurs durées, choisies entre le minimum et le maximum de la commande
- **Temps restant** est lu en minutes, ou en secondes si c'est l'unité de la commande. Le widget décompte ensuite tout seul entre deux valeurs reçues

:::caution
Le widget ne referme pas la vanne lui-même : la durée est gérée par votre équipement ou par un scénario. Avant de compter dessus, vérifiez que l'eau s'arrête bien toute seule, même si Jeedom ou le réseau est coupé.
:::

La **Création automatique** ne propose pas ce type : Jeedom n'a pas de type générique pour les vannes.

## Utilisation

- Toucher l'icône ouvre ou ferme la vanne. Si vous voulez éviter une ouverture par erreur, demandez une confirmation ou un code dans les réglages de la commande
- **Carte** : l'état et les durées d'ouverture. Avec une ouverture réglable, glissez sur le widget en style Dynamique
- **Grand widget** et page de détails : l'eau qui circule dans la canalisation, l'ouverture, les durées, le débit, le volume, l'humidité du sol et la batterie

Dans la voiture et dans les contrôles d'appareils Android, le widget ouvre et ferme la vanne. Les durées restent dans l'application. Une commande avec confirmation la demande aussi à cet endroit.

En style Dynamique, plusieurs éléments peuvent être masqués (les boutons, les durées et les mesures) dans la [personnalisation du widget](/docs/documentation/widgets/apparence#personnaliser).

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Etat" type="Commande info" required>

Etat de la vanne (Ouverte=1, Fermée=0), ou son ouverture en %

</Option>

<Option name="Ouvrir" type="Commande action">

Commande pour ouvrir la vanne

</Option>

<Option name="Fermer" type="Commande action">

Commande pour fermer la vanne

</Option>

<Option name="Arrêter" type="Commande action">

Arrête la vanne en cours de mouvement

</Option>

<Option name="Régler l'ouverture" type="Commande action curseur">

Curseur d'ouverture, pour une vanne dont l'état donne l'ouverture en %

</Option>

<Option name="Ouvrir pendant" type="Commande action curseur">

Curseur qui ouvre la vanne pour une durée, en minutes

</Option>

<Option name="Temps restant" type="Commande info">

Temps restant avant la fermeture, en minutes (ou en secondes si c'est l'unité de la commande)

</Option>

<Option name="Débit d'eau" type="Commande info numérique">

Débit en cours

</Option>

<Option name="Volume d'eau" type="Commande info numérique">

Volume d'eau du jour ou du dernier arrosage

</Option>

<Option name="Humidité du sol" type="Commande info numérique">

Humidité du sol, en %

</Option>

<Option name="Batterie" type="Commande info">

Niveau de batterie en %

</Option>

</Options>

### Réglages

<Options>

<Option name="Type de vanne" type="Liste de choix">

Arrosage si vide

Choix : Arrosage, Eau, Gaz

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil, Contrôle depuis l'écran de verrouillage. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Etat affiché par le widget |
| `#remaining#` | Temps restant |
| `#flow#` | Débit d'eau |
| `#volume#` | Volume d'eau |
| `#moisture#` | Humidité du sol |
| `#battery#` | Niveau de batterie |
| `#power#` | Puissance |

<!-- AUTO:CONFIG:END -->
