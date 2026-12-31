---
title: "Porte de garage"
hide_title: true
description: "Une porte de garage, avec une commande par sens ou une seule commande à impulsion."
keywords: ["porte de garage"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="garage" name="Porte de garage" summary="Une porte de garage, avec une commande par sens ou une seule commande à impulsion." family="Volets, portes et fenêtres" familyId="ouvrants" since="2.0.0" />

<WidgetShots type="garage" name="Porte de garage" />

<AtGlance tap="Ferme la porte si elle est ouverte, l'ouvre si elle est fermée." view="L'état de la porte et ses boutons : ouvrir, arrêter, fermer." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Statut" type="Commande info" required generic="GARAGE_STATE">

Etat de la porte : Fermé=0, Ouvert=1. Aussi reconnus : 252 fermeture en cours, 253 arrêtée, 254 ouverture en cours, 255 ouverte, une position de 2 à 99 %, ou les textes open, closed, opening, closing

</Option>

<Option name="Ouvrir" type="Commande action" generic="GB_OPEN">

Ouverture de la porte

</Option>

<Option name="Fermer" type="Commande action" generic="GB_CLOSE">

Fermeture de la porte

</Option>

<Option name="Arrêter" type="Commande action">

Arrêt de la porte en mouvement

</Option>

<Option name="Impulsion" type="Commande action" generic="GB_TOGGLE">

Commande unique qui ouvre, arrête ou ferme la porte. Utilisée lorsque Ouvrir ou Fermer n'est pas renseigné

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil, Contrôle depuis l'écran de verrouillage. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Statut 'Ouvert', 'Fermé', 'Ouverture...', 'Fermeture...' ou 'Entrouvert' |

<!-- AUTO:CONFIG:END -->
