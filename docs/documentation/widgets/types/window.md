---
title: "Fenêtre"
hide_title: true
description: "Le contact d'une fenêtre : ouverte ou fermée, et depuis quand."
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="window" name="Fenêtre" summary="Le contact d'une fenêtre : ouverte ou fermée, et depuis quand." family="Volets, portes et fenêtres" familyId="ouvrants" />

<WidgetShots type="window" name="Fenêtre" />

<AtGlance view="L'état et, si la commande est historisée, la liste des dernières ouvertures." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Statut" type="Commande info" required generic="OPENING_WINDOW">

Contact de la fenêtre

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
