---
title: "Image"
hide_title: true
description: "Une image : fichier de Jeedom, adresse web, ou image donnée par une commande."
keywords: ["photo", "picto"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="image" name="Image" summary="Une image : fichier de Jeedom, adresse web, ou image donnée par une commande." family="Caméras et multimédia" familyId="multimedia" />

<WidgetShots type="image" name="Image" />

<AtGlance page="L'image en grand." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Commande image" type="Commande info texte">

Commande chaîne contenant l'URL ou le chemin de l'image

</Option>

</Options>

### Réglages

<Options>

<Option name="URL image" type="Texte">

URL ou chemin de l'image (si pas de commande)

</Option>

<Option name="Intervalle de rafraîchissement (s)" type="Texte">

Si l'image n'est pas statique, temps entre deux chargements (laisser vide sinon)

</Option>

<Option name="Mode de redimensionnement" type="Liste de choix">

Façon de remplir le widget : image entière, recadrée, étirée ou à sa taille

Choix : Contenu (par défaut), Couvert, Etire, Centre

</Option>

<Option name="Arrière plan automatique" type="Case à cocher">

Le fond du widget reprend les couleurs de l'image

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |

<!-- AUTO:CONFIG:END -->
