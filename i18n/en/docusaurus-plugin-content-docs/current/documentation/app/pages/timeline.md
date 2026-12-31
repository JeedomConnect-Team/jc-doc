---
title: Timeline
---

The **Timeline** page tells what happened in the house, day by day: a door opened, a light turned on, a scenario launched.

<Figures>
  <Figure src="/img/app/pageTimeline.png" alt="The Timeline page" width="300px">The Timeline page</Figure>
  <Figure src="/img/app/pageTimelineItem.png" alt="The details of an event" width="300px">The details of an event</Figure>
</Figures>

## Setting up the timeline {#mettre-la-timeline-en-place}

1. **In the plugin**, check **Accès à la timeline** (Access to the timeline) in the [settings of the equipment](/docs/documentation/plugin/equipment/reglages#acces).
2. **In Jeedom**, turn on the timeline in the configuration of each command or scenario to follow. That is also where you choose its folder.

Only the commands and the scenarios chosen in step 2 appear.

## Reading the page {#lire-la-page}

- The card at the top shows the activity of the last 24 hours, hour by hour.
- If a command is used by one of your widgets, the event takes its icon and its state in words: `Open` rather than `1`. Otherwise, the value sent by Jeedom is shown as it is.
- `× 9` under a value: 9 events in a row of the same command or the same scenario, gathered in one row that shows the most recent one.

Tap `Info`, `Actions` or `Scenarios`, or the name of a folder, to only show these events.

## The details of an event {#le-détail-dun-événement}

Tap an event to see everything the timeline keeps about this command or this scenario. Some buttons open:

- its **widget**;
- its [history](/docs/documentation/app/pages/history), if the command is historized;
- the [logs](/docs/documentation/app/pages/logs) of the scenario, for an administrator.
