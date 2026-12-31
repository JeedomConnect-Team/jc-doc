---
title: Rooms
---

The **Rooms** page sorts your widgets by Jeedom room (its objects), with nothing to configure. Swipe left or right to go from one room to another.

<Figures>
  <Figure src="/img/app/pageRooms.png" alt="All the rooms" width="300px">All the rooms</Figure>
  <Figure src="/img/app/pageRoom.png" alt="A room" width="300px">A room</Figure>
</Figures>

## The whole house {#toute-la-maison}

The first tab shows Jeedom's global summary, then one card per room: temperature, humidity, lights on, shutters open, motion... Tap a card to open the room.

## A room {#une-pièce}

- **The card at the top** shows the temperature, the humidity and the state of the room. This information comes from the summary of the Jeedom object. If it has none, the app works it out from your widgets.
- **Turn all off / Turn all on** acts on all the lights of the room, **Close all / Open all** on all its shutters. The plugs and the gates are never concerned. If one of the commands asks for a confirmation, a slider replaces the buttons.
- **The widgets** are then sorted by family: lighting, openings, climate, plugs and switches, security...

In [Classic](/docs/documentation/widgets/apparence) style, the first tab only shows Jeedom's summaries, and the widgets of a room aren't sorted by family.

## Choosing the rooms and the summaries {#choisir-les-pièces-et-les-résumés}

`Preferences` → `Rooms and summaries` lets you hide some rooms or summaries and change their order.

:::tip
A widget is in the wrong room, or doesn't appear anywhere? Check the room chosen for this widget in the plugin.
:::
