---
title: "History group"
hide_title: true
description: "Several curves on the same chart, to compare them."
keywords: ["chart", "graph", "curve", "compare"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="group-history" name="History group" plugin="Groupe d'historiques" summary="Several curves on the same chart, to compare them." family="Summaries, curves and maps" familyId="synthese" />

<WidgetShots type="group-history" name="History group" />

<AtGlance page="The chart in full size, with the choice of the period." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Settings {#réglages}

<Options>

<Option name="Histories" plugin="Historiques" type="List of widgets" required>

List of histories to be managed

Accepted widgets: [History](./history.md)

</Option>

<Option name="History interval" plugin="Intervalle historique" type="Text">

Number of days history is displayed

</Option>

<Option name="Tabs" plugin="Onglets" type="List of choices">

Shows the curve, the table of values, or both

Choices: Chart (default), Table, Chart + table

</Option>

<Option name="Displays zoom selector" plugin="Afficher sélecteur de zoom" type="Checkbox">

Adds buttons to choose the period shown

</Option>

<Option name="Show statistics" plugin="Afficher statistiques" type="Checkbox">

Shows the statistics for numeric commands

</Option>

<Option name="Show the legend" plugin="Afficher la légende" type="Checkbox">

Shows the name of each curve

</Option>

<Option name="Hide grid (vertical)" plugin="Masquer la grille (vertical)" type="Checkbox">

Removes the vertical lines of the chart

</Option>

<Option name="Hide grid (horizontal)" plugin="Masquer la grille (horizontal)" type="Checkbox">

Removes the horizontal lines of the chart

</Option>

<Option name="Min value (left vertical axis)" plugin="Valeur min (axe vertical gauche)" type="Text">

Leave blank for auto mode

</Option>

<Option name="Max value (left vertical axis)" plugin="Valeur max (axe vertical gauche)" type="Text">

Leave blank for auto mode

</Option>

<Option name="Min value (right vertical axis)" plugin="Valeur min (axe vertical droite)" type="Text">

Leave blank for auto mode

</Option>

<Option name="Max value (right vertical axis)" plugin="Valeur max (axe vertical droite)" type="Text">

Leave blank for auto mode

</Option>

<Option name="Hide vertical legend" plugin="Masquer légende verticale" type="Checkbox">

Removes the values beside the chart

</Option>

<Option name="Hide horizontal legend" plugin="Masquer légende horizontale" type="Checkbox">

Removes the dates below the chart

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |

<!-- AUTO:CONFIG:END -->
