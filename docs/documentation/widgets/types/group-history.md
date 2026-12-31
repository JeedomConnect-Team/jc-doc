---
title: "Groupe d'historiques"
hide_title: true
description: "Plusieurs courbes sur un même graphique, pour les comparer."
keywords: ["graphique", "courbe", "comparer"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="group-history" name="Groupe d'historiques" summary="Plusieurs courbes sur un même graphique, pour les comparer." family="Résumés, courbes et cartes" familyId="synthese" />

<WidgetShots type="group-history" name="Groupe d'historiques" />

<AtGlance page="Le graphique en grand, avec le choix de la période." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Réglages

<Options>

<Option name="Historiques" type="Liste de widgets" required>

Liste des historiques à gérer

Widgets acceptés : [Historique](./history.md)

</Option>

<Option name="Intervalle historique" type="Texte">

Nombre de jours d'affichage de l'historique

</Option>

<Option name="Onglets" type="Liste de choix">

Affiche la courbe, le tableau des valeurs, ou les deux

Choix : Graphique (par défaut), Table, Graphique + table

</Option>

<Option name="Afficher sélecteur de zoom" type="Case à cocher">

Ajoute des boutons pour choisir la période affichée

</Option>

<Option name="Afficher statistiques" type="Case à cocher">

Affiche les statistiques pour les commandes numériques

</Option>

<Option name="Afficher la légende" type="Case à cocher">

Affiche le nom de chaque courbe

</Option>

<Option name="Masquer la grille (vertical)" type="Case à cocher">

Enlève les lignes verticales du graphique

</Option>

<Option name="Masquer la grille (horizontal)" type="Case à cocher">

Enlève les lignes horizontales du graphique

</Option>

<Option name="Valeur min (axe vertical gauche)" type="Texte">

Laisser vide pour le mode auto

</Option>

<Option name="Valeur max (axe vertical gauche)" type="Texte">

Laisser vide pour le mode auto

</Option>

<Option name="Valeur min (axe vertical droite)" type="Texte">

Laisser vide pour le mode auto

</Option>

<Option name="Valeur max (axe vertical droite)" type="Texte">

Laisser vide pour le mode auto

</Option>

<Option name="Masquer légende verticale" type="Case à cocher">

Enlève les valeurs à côté du graphique

</Option>

<Option name="Masquer légende horizontale" type="Case à cocher">

Enlève les dates sous le graphique

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |

<!-- AUTO:CONFIG:END -->
