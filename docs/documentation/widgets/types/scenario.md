---
title: "Scénario"
hide_title: true
description: "Un scénario Jeedom : le lancer, et savoir quand il a tourné pour la dernière fois."
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="scenario" name="Scénario" summary="Un scénario Jeedom : le lancer, et savoir quand il a tourné pour la dernière fois." family="Au quotidien" familyId="quotidien" />

<WidgetShots type="scenario" name="Scénario" />

<AtGlance tap="Lance le scénario." view="Un bouton pour lancer ou arrêter le scénario. La page de détails permet de l'activer, de le désactiver et de lire ses logs." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Scénario" type="Scénario" required>

Le scénario à lancer

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil, Contrôle depuis l'écran de verrouillage. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#active#` | Scénario actif (0 ou 1) |
| `#running#` | En cours d'exécution (0 ou 1) |

<!-- AUTO:CONFIG:END -->
