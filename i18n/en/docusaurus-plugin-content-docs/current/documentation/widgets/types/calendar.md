---
title: "Calendar"
hide_title: true
description: "The events of one or more calendars of the Agenda plugin, to view and edit."
keywords: ["agenda", "schedule", "appointments", "planning"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="calendar" name="Calendar" plugin="Agenda" summary="The events of one or more calendars of the Agenda plugin, to view and edit." family="Everyday life" familyId="quotidien" since="2.0.0" />

<WidgetShots type="calendar" name="Calendar" />
<!-- AUTO:HEADER:END -->

## Choosing the calendars {#choisir-les-agendas}

This widget reads the calendars of Jeedom's **Agenda** plugin, which must be installed and enabled.

In **Calendars**, tap **+** and check one or more calendars. You can then give each of them:

- a **name**, if the one from Jeedom doesn't suit you
- a **color**: all its events take it. Without a color, each event keeps the one you gave it in the Agenda plugin

The order of the list is the order of the calendar's menu.

## On a page of widgets {#sur-une-page-de-widgets}

- **Tile**: the day, and the next event
- **Card**: the number of events today and the next events. The one in progress is highlighted, with its end time
- **Big widget**: the month, with a colored dot per event, and the list of the chosen day

Tapping the tile or the top of the card opens the calendar in full page. Tapping an event opens its details. In Classic style, the card also shows the next events, and the page is the same.

## The calendar in full page {#lagenda-en-pleine-page}

<img src="../../../../img/app/calendarPlanning.png"  width="240" /> <img src="../../../../img/app/calendarWeek.png"  width="240" /> <img src="../../../../img/app/calendarMonth.png"  width="240" />

- The button at the top right changes the view: **Schedule**, **Day**, **3 days**, **Week** or **Month**. If the widget has several calendars, you can uncheck those you don't want to see. Your choices are kept on this phone, for each widget
- Swipe left or right to change day, week or month. The schedule scrolls up and down
- Tap the name of the month to open a small calendar and go to a date
- Tap the button with today's date to come back to today
- The red line marks your Jeedom's time

Tapping an event shows its time, its place, its notes, how it repeats (“Every week: Tuesday”) and what Jeedom does **at the start** and **at the end**: commands and scenarios.

## Adding, editing or deleting an event {#edit}

<img src="../../../../img/app/calendarEdit.png"  width="240" />

These buttons only appear if the Jeedom user signed in to the app is an **administrator**.

- **Add**: tap **+** at the bottom of the calendar. In the Day, 3 days and Week views, you can also tap a free time, then the slot that appears
- **Edit**: tap the event, then **Edit**
- **Delete**: tap the event, then **Delete**, and slide to confirm

You can set the title, the calendar, the dates and times, the repetition and its end date, the place, the notes and the color.

For an event that repeats, the app asks what you want to change:

- **This event**: only the one on the chosen day
- **This one and the following**: the previous ones don't change
- **All events**

### Jeedom's actions {#les-actions-de-jeedom}

The commands and scenarios run at the start and at the end of an event are set in the Agenda plugin. The app shows them and keeps them when you edit the event. An event created in the app has none: add them afterwards in Jeedom.

If you delete a whole event while it is in progress, its end actions are not run.

### Limits {#limites}

- An event that repeats several times a day (every hour for example) can't be changed for a single occurrence
- “The first Monday of the month” isn't possible for an event that ends the next day
- “Every month” on a fixed date is offered up to the 28th
- The dates that an event takes from another calendar can only be changed in the Agenda plugin

## Good to know {#bon-à-savoir}

- An event from 00:00 to 23:59 is shown as an all-day event
- A change made in Jeedom appears when the page opens or, on a page of widgets, within 15 minutes at most
- Without a connection, the widget shows the last events received
- In the car and in Android device controls, the widget gives the event in progress, or the next one
- **Automatic creation** doesn't offer this type

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Calendars" plugin="Agendas" type="List of calendars" required>

One or more calendars of the Agenda plugin. The color is optional: without it, each event keeps the one it has in Jeedom

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Hide the device. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#inProgress#` | Current events |

<!-- AUTO:CONFIG:END -->
