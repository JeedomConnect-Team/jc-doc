---
title: "Groupe de volets"
hide_title: true
description: "Plusieurs volets réunis, pour les ouvrir ou les fermer d'un geste."
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="group-shutter" name="Groupe de volets" summary="Plusieurs volets réunis, pour les ouvrir ou les fermer d'un geste." family="Volets, portes et fenêtres" familyId="ouvrants" />

<WidgetShots type="group-shutter" name="Groupe de volets" />

<AtGlance tap="Ferme tout si au moins un volet est ouvert, sinon ouvre tout." drag="Vers le haut ou le bas : règle la position de tous les volets." view="La commande de tout le groupe, puis la liste des volets, à commander un par un." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Réglages

<Options>

<Option name="Widgets" type="Liste de widgets" required>

Liste des volets à gérer

Widgets acceptés : [Volet](./shutter.md)

</Option>

<Option name="Sécuriser action Ouvrir" type="Sécurité">

Demande une confirmation, l'empreinte ou un code avant d'ouvrir tous les volets

</Option>

<Option name="Sécuriser action Fermer" type="Sécurité">

Demande une confirmation, l'empreinte ou un code avant de fermer tous les volets

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#openNb#` | Nombre de volets ouvertes |
| `#closedNb#` | Nombre de volets fermées |
| `#total#` | Nombre de volets |

<!-- AUTO:CONFIG:END -->
