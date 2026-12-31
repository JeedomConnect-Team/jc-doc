---
title: "Web View"
hide_title: true
description: "Une page web dans l'application : un design ou le dashboard de Jeedom, ou n'importe quel site."
keywords: ["page web", "site internet", "iframe", "url"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="webview" name="Web View" summary="Une page web dans l'application : un design ou le dashboard de Jeedom, ou n'importe quel site." family="Caméras et multimédia" familyId="multimedia" />

<WidgetShots type="webview" name="Web View" />

<AtGlance page="La page web en plein écran." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Commande URL" type="Commande info texte">

Commande info qui donne l'adresse à afficher

</Option>

</Options>

### Réglages

<Options>

<Option name="URL" type="Texte">

Une adresse web, le numéro d'un design Jeedom, ou le mot `dashboard`

</Option>

<Option name="URL locale" type="Texte">

URL utilisée lorsque l'appareil est sur le même réseau que Jeedom

</Option>

<Option name="Afficher dans la grille" type="Case à cocher">

Affiche la page web directement dans le widget

</Option>

<Option name="Hauteur" type="Texte">

Hauteur de la carte (200 par défaut)

</Option>

<Option name="Cacher la barre du haut en vue détail" type="Case à cocher">

Masque la barre du haut de la page de détails, pour laisser plus de place à la page web

</Option>

<Option name="Injection JS" type="Texte">

Code JavaScript à exécuter une fois la page chargée

</Option>

<Option name="Désactiver l'accélération matérielle" type="Case à cocher">

À cocher si la page reste noire ou clignote (Android)

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |

<!-- AUTO:CONFIG:END -->
