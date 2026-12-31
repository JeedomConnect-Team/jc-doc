---
title: "History"
hide_title: true
description: "The curve of a historized command, with its statistics and values."
keywords: ["chart", "graph", "curve"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="history" name="History" plugin="Historique" summary="The curve of a historized command, with its statistics and values." family="Summaries, curves and maps" familyId="synthese" />

<WidgetShots type="history" name="History" />

<AtGlance page="The curve in full size, with the choice of the period." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Info command" plugin="Commandes infos" type="Info command" required>

The historized command to show

</Option>

</Options>

### Settings {#réglages}

<Options>

<Option name="Dates in the future" plugin="Dates dans le futur" type="Checkbox">

The dates in the history are in the future

</Option>

<Option name="History interval" plugin="Intervalle historique" type="Text">

Number of days history is displayed

</Option>

<Option name="Chart type" plugin="Type de graphique" type="List of choices">

Curve or bars

Choices: Line (default), Bar

</Option>

<Option name="Tabs" plugin="Onglets" type="List of choices">

Shows the curve, the table of values, or both

Choices: Chart (default), Table, Chart + table

</Option>

<Option name="Interpolation" type="List of choices">

Shape of the curve between two values. “Stepped” suits states and setpoints

Choices: Linear, Stepped, Cubic Bezier, Horizontal Bezier

</Option>

<Option name="Displays zoom selector" plugin="Afficher sélecteur de zoom" type="Checkbox">

Adds buttons to choose the period shown

</Option>

<Option name="Chart color" plugin="Couleur du graphe" type="Color">

Color of the curve

</Option>

<Option name="Show statistics" plugin="Afficher statistiques" type="Checkbox">

Shows the statistics for numeric commands

</Option>

<Option name="Show points" plugin="Afficher les points" type="Checkbox">

Shows the points (line mode)

</Option>

<Option name="Hide grid (vertical)" plugin="Masquer la grille (vertical)" type="Checkbox">

Removes the vertical lines of the chart

</Option>

<Option name="Hide grid (horizontal)" plugin="Masquer la grille (horizontal)" type="Checkbox">

Removes the horizontal lines of the chart

</Option>

<Option name="Min value (vertical axis)" plugin="Valeur min (axe vertical)" type="Text">

Leave blank for auto mode

</Option>

<Option name="Max value (vertical axis)" plugin="Valeur max (axe vertical)" type="Text">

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
