---
title: "Groupe de lumières"
hide_title: true
description: "Plusieurs lampes réunies, pour les commander ensemble ou une par une."
keywords: ["lampes", "éclairage", "tout éteindre"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="group-light" name="Groupe de lumières" summary="Plusieurs lampes réunies, pour les commander ensemble ou une par une." family="Éclairage et prises" familyId="eclairage" />

<WidgetShots type="group-light" name="Groupe de lumières" />

<AtGlance tap="Éteint tout si au moins une lampe est allumée, sinon allume tout." drag="Vers la gauche ou la droite : règle l'intensité des lampes variables." view="La commande de tout le groupe, puis la liste des lampes. Touchez une ligne pour ouvrir la lampe, son icône pour l'allumer ou l'éteindre." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Réglages

<Options>

<Option name="Widgets" type="Liste de widgets" required>

Liste des lumières à gérer

Widgets acceptés : [Lumière On/Off](./single-light-switch.md), [Lumière à variation](./single-light-dim.md), [Lumière de couleurs](./single-light-color.md)

</Option>

<Option name="Arrière plan automatique" type="Case à cocher">

Le fond du widget suit l'état ou la couleur de l'appareil (style Classique)

</Option>

<Option name="Sécuriser action ON" type="Sécurité">

Demande une confirmation, l'empreinte ou un code avant de tout allumer

</Option>

<Option name="Sécuriser action OFF" type="Sécurité">

Demande une confirmation, l'empreinte ou un code avant de tout éteindre

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Statut 'Eteint' ou 'Allumé' |
| `#onNb#` | Nombre de lumières allumées |
| `#offNb#` | Nombre de lumières éteintes |
| `#total#` | Nombre de lumières |

<!-- AUTO:CONFIG:END -->
