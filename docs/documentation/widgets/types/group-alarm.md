---
title: "Groupe d'alarmes"
hide_title: true
description: "Plusieurs alarmes réunies, pour les armer ou les désarmer ensemble."
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="group-alarm" name="Groupe d'alarmes" summary="Plusieurs alarmes réunies, pour les armer ou les désarmer ensemble." family="Sécurité et présence" familyId="securite" />

<WidgetShots type="group-alarm" name="Groupe d'alarmes" />

<AtGlance tap="Désarme tout si au moins une alarme est armée, sinon arme tout." view="Les boutons « Tout armer » et « Tout désarmer », puis la liste des alarmes." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Réglages

<Options>

<Option name="Widgets" type="Liste de widgets" required>

Liste des alarmes à gérer

Widgets acceptés : [Alarme](./alarm.md)

</Option>

<Option name="Sécuriser action ON" type="Sécurité">

Demande une confirmation, l'empreinte ou un code avant de tout armer

</Option>

<Option name="Sécuriser action OFF" type="Sécurité">

Demande une confirmation, l'empreinte ou un code avant de tout désarmer

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#armedNb#` | Nombre d'alarmes armées' |
| `#alarmNb#` | Nombre d'alarme en alerte' |
| `#total#` | Nombre de'alarmes dans le groupe |

<!-- AUTO:CONFIG:END -->
