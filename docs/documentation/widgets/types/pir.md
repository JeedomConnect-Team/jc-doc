---
title: "PIR"
hide_title: true
description: "Un capteur de mouvement : au repos ou en alerte, et depuis quand."
keywords: ["mouvement", "détecteur", "présence"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="pir" name="PIR" summary="Un capteur de mouvement : au repos ou en alerte, et depuis quand." family="Sécurité et présence" familyId="securite" />

<WidgetShots type="pir" name="PIR" />

<AtGlance view="L'état et, si la commande est historisée, la liste des dernières détections." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Statut" type="Commande info binaire" required generic="PRESENCE">

État du capteur (0 / 1)

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#value#` | Valeur de la commande de statut |

<!-- AUTO:CONFIG:END -->
