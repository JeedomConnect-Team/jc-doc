---
title: "Lecteur multimedia"
hide_title: true
description: "Une enceinte, un ampli ou un lecteur : ce qui est joué, la pochette, la lecture et le volume."
keywords: ["musique", "son", "volume", "Sonos", "télévision", "enceinte"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="media-player" name="Lecteur multimedia" summary="Une enceinte, un ampli ou un lecteur : ce qui est joué, la pochette, la lecture et le volume." family="Caméras et multimédia" familyId="multimedia" />

<WidgetShots type="media-player" name="Lecteur multimedia" />

<AtGlance tap="Lance la lecture ou la met en pause." drag="Vers la gauche ou la droite : règle le volume." view="La pochette, le titre, les boutons de lecture, le volume et vos actions (playlists, sources...)." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Action ON" type="Commande action" generic="MEDIA_ON">

Commande pour allumer

</Option>

<Option name="Action OFF" type="Commande action" generic="MEDIA_OFF">

Commande pour éteindre

</Option>

<Option name="Statut" type="Commande info binaire">

Appareil allumé ou éteint (0 / 1)

</Option>

<Option name="Lecture" type="Commande action" generic="MEDIA_RESUME">

Lance la lecture

</Option>

<Option name="Pause" type="Commande action" generic="MEDIA_PAUSE">

Met en pause

</Option>

<Option name="Info lecture" type="Commande info binaire" generic="MEDIA_STATE">

Lecture en cours (0 / 1)

</Option>

<Option name="Suivant" type="Commande action" generic="MEDIA_NEXT">

Morceau suivant

</Option>

<Option name="Précédent" type="Commande action" generic="MEDIA_PREVIOUS">

Morceau précédent

</Option>

<Option name="Stop" type="Commande action" generic="MEDIA_STOP">

Arrête la lecture

</Option>

<Option name="Muet" type="Commande action" generic="MEDIA_MUTE">

Coupe le son

</Option>

<Option name="Non muet" type="Commande action" generic="MEDIA_UNMUTE">

Remet le son

</Option>

<Option name="Etat muet" type="Commande info binaire">

Son coupé (0 / 1). Nécessaire pour afficher le bouton

</Option>

<Option name="Volume" type="Commande action curseur" generic="SET_VOLUME">

Curseur qui règle le volume

</Option>

<Option name="Etat volume" type="Commande info numérique" generic="VOLUME">

Volume en cours

</Option>

<Option name="Aléatoire" type="Commande action">

Active la lecture aléatoire

</Option>

<Option name="Non aléatoire" type="Commande action">

Arrête la lecture aléatoire

</Option>

<Option name="Etat aléatoire" type="Commande info binaire">

Lecture aléatoire en cours (0 / 1). Nécessaire pour afficher le bouton

</Option>

<Option name="Répéter" type="Commande action">

Active la répétition

</Option>

<Option name="Non répéter" type="Commande action">

Arrête la répétition

</Option>

<Option name="Etat répéter" type="Commande info binaire">

Répétition en cours (0 / 1). Nécessaire pour afficher le bouton

</Option>

<Option name="Artiste" type="Commande info texte" generic="MEDIA_ARTIST">

Nom de l'artiste

</Option>

<Option name="Album" type="Commande info texte" generic="MEDIA_ALBUM">

Nom de l'album

</Option>

<Option name="Titre" type="Commande info texte" generic="MEDIA_TITLE">

Titre en cours

</Option>

<Option name="Jaquette" type="Commande info texte">

Commande qui donne l'adresse de la pochette

</Option>

<Option name="Info action" type="Commande info texte">

Action en cours, mise en avant dans la liste d'actions

</Option>

<Option name="Actions" type="Liste de commandes">

Vos autres actions : playlists, sources, enceintes à synchroniser...

</Option>

</Options>

### Réglages

<Options>

<Option name="Jaquette" type="Texte">

Adresse de la pochette, si elle ne change pas

</Option>

<Option name="Arrière plan automatique" type="Case à cocher">

Le fond du widget suit l'état du lecteur

</Option>

<Option name="Vue classique" type="Case à cocher">

En style Classique, affiche le lecteur comme les autres widgets, sans grande pochette

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Statut 'Eteint' ou 'Allumé' |

<!-- AUTO:CONFIG:END -->
