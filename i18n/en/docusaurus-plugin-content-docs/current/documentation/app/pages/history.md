---
title: History
keywords: ["curve", "chart", "graph", "history of a command"]
---

The **history** shows how a value changes over time: temperature, consumption, opening of a door...

<Figures>
  <Figure src="/img/app/pageHistory.png" alt="The chart" width="300px">The chart</Figure>
  <Figure src="/img/app/pageHistoryTable.png" alt="The table of values" width="300px">The table of values</Figure>
</Figures>

It is shown at the bottom of the [details page](/docs/documentation/app/pages/details) of a widget. It also opens by tapping a value of this page, or an event of the [Timeline](/docs/documentation/app/pages/timeline).

:::info
The command must be **historized** in Jeedom, in its advanced configuration.
:::

## Choosing the period {#choisir-la-période}

- **30min**, **H**, **D**, **W** and **M** show the last half hour, hour, day, week or month. **All** shows the whole period loaded.
- The two dates let you choose a start and an end.

The period shown when opening is chosen in `Preferences` → `History`.

## Reading the values {#lire-les-valeurs}

- **Chart**: spread two fingers to zoom in (mouse wheel on a computer). Slide your finger on the curve to read a value.
- **Full screen**: the button at the top right of the chart enlarges it.
- **Statistics**: the average, the minimum and the maximum of the period shown. The arrow gives the trend, up or down.
- **Table**: the list of the values with their date.

:::tip
To keep a chart visible on a page, or to compare several curves, use the [History](/docs/documentation/widgets/types/history) and [History group](/docs/documentation/widgets/types/group-history) widgets.
:::
