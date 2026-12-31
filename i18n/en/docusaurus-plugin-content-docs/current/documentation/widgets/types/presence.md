---
title: "Presence"
hide_title: true
description: "Who is at home, and where the others are."
keywords: ["who is home", "people", "occupancy"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="presence" name="Presence" plugin="Présence" summary="Who is at home, and where the others are." family="Security and presence" familyId="securite" since="2.0.0" />

<WidgetShots type="presence" name="Presence" />

<AtGlance view="One row per person, with the place and since when they have been there." />
<!-- AUTO:HEADER:END -->

## Adding people {#ajouter-les-personnes}

In **People**, add one info command per person (or per pet), then give each of them:

- a **name**: the initials are shown if there is no photo
- a **picture** if you like: a photo imported into the personal pictures, or an icon

The order of the list is that of the widget. Any source will do: phone (JeeConnect's geolocation, Wi-Fi), badge, presence plugin...

## Recognized values {#valeurs-reconnues}

| Value of the command | Shown as |
|---|---|
| 1, oui, home, maison, à la maison, présent | At home |
| 0, non, away, absent, parti, dehors | Away |
| Another text (“Work”, “School”...) | Away, with the name of the place |
| Empty, inconnu, unavailable | Unknown, the person isn't counted |

If your command is 1 when the person is **away**, check **Invert** in the settings of the command, from the app (**Edit this widget**).

**Automatic creation** doesn't offer this type: the commands usually come from several pieces of equipment.

## Using it {#utilisation}

- **Tile**: the number of people at home, everyone at home or **Nobody home**
- **Card**: in addition, one portrait per person, circled in green if they are at home, with a small symbol for the place
- **Big widget** and details page: one row per person, with the place and since when they have been there

The widget only shows information. In the car, it gives the names of the people at home.

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="People" plugin="Personnes" type="List of commands" required>

One info per person: 1 at home, 0 away, or the name of the place they are in. Give each one a name and, if you want, a picture

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#statusText#` | State shown by the widget |
| `#home#` | Names of the people at home |
| `#away#` | Names of the people away |
| `#count#` | Number of people at home |

<!-- AUTO:CONFIG:END -->
