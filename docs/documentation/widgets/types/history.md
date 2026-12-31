---
title: "Historique"
hide_title: true
description: "La courbe d'une commande historisée, avec ses statistiques et ses valeurs."
keywords: ["graphique", "courbe"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="history" name="Historique" summary="La courbe d'une commande historisée, avec ses statistiques et ses valeurs." family="Résumés, courbes et cartes" familyId="synthese" />

<WidgetShots type="history" name="Historique" />

<AtGlance page="La courbe en grand, avec le choix de la période." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Commandes infos" type="Commande info" required>

La commande historisée à afficher

</Option>

</Options>

### Réglages

<Options>

<Option name="Dates dans le futur" type="Case à cocher">

Les dates historisées sont dans le futur

</Option>

<Option name="Intervalle historique" type="Texte">

Nombre de jours d'affichage de l'historique

</Option>

<Option name="Type de graphique" type="Liste de choix">

Courbe ou barres

Choix : Ligne (par défaut), Barre

</Option>

<Option name="Onglets" type="Liste de choix">

Affiche la courbe, le tableau des valeurs, ou les deux

Choix : Graphique (par défaut), Table, Graphique + table

</Option>

<Option name="Interpolation" type="Liste de choix">

Forme de la courbe entre deux valeurs. « Pallier » convient aux états et aux consignes

Choix : Linéaire, Pallier, Bezier cubique, Bezier horizontal

</Option>

<Option name="Afficher sélecteur de zoom" type="Case à cocher">

Ajoute des boutons pour choisir la période affichée

</Option>

<Option name="Couleur du graphe" type="Couleur">

Couleur de la courbe

</Option>

<Option name="Afficher statistiques" type="Case à cocher">

Affiche les statistiques pour les commandes numériques

</Option>

<Option name="Afficher les points" type="Case à cocher">

Affiche les points (mode ligne)

</Option>

<Option name="Masquer la grille (vertical)" type="Case à cocher">

Enlève les lignes verticales du graphique

</Option>

<Option name="Masquer la grille (horizontal)" type="Case à cocher">

Enlève les lignes horizontales du graphique

</Option>

<Option name="Valeur min (axe vertical)" type="Texte">

Laisser vide pour le mode auto

</Option>

<Option name="Valeur max (axe vertical)" type="Texte">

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
