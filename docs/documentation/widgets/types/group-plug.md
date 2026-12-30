---
title: "Groupe de prises"
hide_title: true
description: "Plusieurs prises réunies, pour les commander ensemble ou une par une."
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="group-plug" name="Groupe de prises" summary="Plusieurs prises réunies, pour les commander ensemble ou une par une." family="Éclairage et prises" familyId="eclairage" />

<WidgetShots type="group-plug" name="Groupe de prises" />

<AtGlance tap="Éteint tout si au moins une prise est allumée, sinon allume tout." view="La commande de tout le groupe, puis la liste des prises, chacune avec son interrupteur." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Réglages

<Options>

<Option name="Widgets" type="Liste de widgets" required>

Liste des prises à gérer

Widgets acceptés : [Prise](./plug.md)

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
| `#onNb#` | Nombre de prises allumées |
| `#offNb#` | Nombre de prises éteintes |
| `#total#` | Nombre de prises |
| `#power#` | Puissance totale |

<!-- AUTO:CONFIG:END -->
