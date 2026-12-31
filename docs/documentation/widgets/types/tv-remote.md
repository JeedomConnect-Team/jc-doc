---
title: "Télécommande"
hide_title: true
description: "La télécommande d'un téléviseur ou d'une box : navigation, volume, chaînes, lecture et sources."
keywords: ["télévision", "TV", "box"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="tv-remote" name="Télécommande" summary="La télécommande d'un téléviseur ou d'une box : navigation, volume, chaînes, lecture et sources." family="Caméras et multimédia" familyId="multimedia" since="2.0.0" />

<WidgetShots type="tv-remote" name="Télécommande" />

<AtGlance tap="Allume ou éteint l'appareil." view="La télécommande complète, avec la croix de navigation." />
<!-- AUTO:HEADER:END -->

## Choisir les commandes

Ce widget convient à un téléviseur, une box, un ampli ou tout appareil commandé par infrarouge.

Aucune commande n'est obligatoire : choisissez celles que vous avez, **les touches sans commande ne sont pas affichées**.

- **Allumer / éteindre** : choisissez les deux commandes, ou une seule dans **Marche / arrêt** si votre télécommande n'a qu'une touche
- **Numéro de chaîne** : avec cette commande de type curseur, le widget affiche un clavier numérique
- **Sources et raccourcis** : une action par application, entrée HDMI ou chaîne favorite, avec un nom et une image

Pour afficher ce qui est écouté ou regardé (titre, pochette), utilisez plutôt le widget [Lecteur multimédia](./media-player.md).

La **Création automatique** ne propose pas ce type.

## Utilisation

- **Vignette** : la source ou la chaîne en cours. Toucher l'icône allume ou éteint
- **Carte** : les touches les plus utiles (volume, chaînes, lecture), autant que la largeur le permet
- **Grand widget** et page de détails : la télécommande complète, avec la croix de navigation

Dans la voiture et dans les contrôles d'appareils Android, le widget allume et éteint seulement.

En style Dynamique, plusieurs éléments peuvent être masqués (la croix de navigation, les touches et les raccourcis) dans la [personnalisation du widget](/docs/documentation/widgets/apparence#personnaliser).

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Etat" type="Commande info">

Etat de l'appareil (Allumé=1, Eteint=0)

</Option>

<Option name="Allumer" type="Commande action">

Commande pour allumer

</Option>

<Option name="Eteindre" type="Commande action">

Commande pour éteindre

</Option>

<Option name="Marche / arrêt" type="Commande action">

Une seule touche pour allumer et éteindre

</Option>

<Option name="Haut" type="Commande action">

Flèche haut

</Option>

<Option name="Bas" type="Commande action">

Flèche bas

</Option>

<Option name="Gauche" type="Commande action">

Flèche gauche

</Option>

<Option name="Droite" type="Commande action">

Flèche droite

</Option>

<Option name="OK" type="Commande action">

Bouton OK

</Option>

<Option name="Retour" type="Commande action">

Retour

</Option>

<Option name="Accueil" type="Commande action">

Accueil

</Option>

<Option name="Menu" type="Commande action">

Menu

</Option>

<Option name="Volume +" type="Commande action">

Monte le volume

</Option>

<Option name="Volume -" type="Commande action">

Baisse le volume

</Option>

<Option name="Muet" type="Commande action">

Coupe ou remet le son

</Option>

<Option name="Info Muet" type="Commande info">

Son coupé (0 / 1)

</Option>

<Option name="Chaîne suivante" type="Commande action">

Chaîne suivante

</Option>

<Option name="Chaîne précédente" type="Commande action">

Chaîne précédente

</Option>

<Option name="Numéro de chaîne" type="Commande action curseur">

Curseur qui change de chaîne : le widget affiche un clavier numérique

</Option>

<Option name="Info Chaîne" type="Commande info">

Chaîne en cours

</Option>

<Option name="Retour rapide" type="Commande action">

Retour rapide

</Option>

<Option name="Lecture" type="Commande action">

Lecture

</Option>

<Option name="Pause" type="Commande action">

Pause

</Option>

<Option name="Stop" type="Commande action">

Stop

</Option>

<Option name="Avance rapide" type="Commande action">

Avance rapide

</Option>

<Option name="Application ou source" type="Commande info">

Application ou source en cours

</Option>

<Option name="Sources et raccourcis" type="Liste de commandes">

Liste d'actions : applications, sources HDMI, chaînes favorites...

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil, Contrôle depuis l'écran de verrouillage. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Etat affiché par le widget |
| `#app#` | Application ou source en cours |
| `#channel#` | Chaîne |

<!-- AUTO:CONFIG:END -->
