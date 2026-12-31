---
title: "Siren"
hide_title: true
description: "A siren: see whether it is sounding, stop it, trigger it or test it."
------
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="siren" name="Siren" plugin="Sirène" summary="A siren: see whether it is sounding, stop it, trigger it or test it." family="Security and presence" familyId="securite" since="2.0.0" />

<WidgetShots type="siren" name="Siren" />

<AtGlance tap="Stops the siren if it is sounding. Otherwise opens the large view: it is never triggered from the page." view="The state of the siren and its buttons: trigger, stop and test." />
<!-- AUTO:HEADER:END -->

## Using it {#utilisation}

- **Trigger**: this button is never directly on the grid. It is in the details page of the widget and, with the Dynamic style, in its large view. To avoid triggering it by mistake, you can also ask for a confirmation or a code in the settings of the command.
- **Stop**: while the siren is sounding, a tap on its icon stops it, and a stop button appears on the card.
- **Test**: to be filled in only if your siren has its own test command. JeeConnect doesn't trigger the siren then stop it by itself.

With the Dynamic style, the page of a room shows a red “Siren” badge as long as one of its sirens is sounding.

In the car and in Android device controls, only stopping is offered.

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commands {#commandes}

<Options>

<Option name="Status" plugin="Statut" type="Info command" required generic="SIREN_STATE">

State of the siren (Sounding=1, Ready=0)

</Option>

<Option name="Trigger" plugin="Déclencher" type="Action command" generic="SIREN_ON">

Command to trigger the siren

</Option>

<Option name="Stop" plugin="Arrêter" type="Action command" required generic="SIREN_OFF">

Command to stop the siren

</Option>

<Option name="Test" plugin="Tester" type="Action command">

Test command of the siren, if it has one

</Option>

<Option name="Battery" plugin="Batterie" type="Info command" generic="BATTERY">

Battery level in %

</Option>

</Options>

And as for all widgets: Name, Display name, Subtitle, Picture, Pictures under conditions, Forced display, Additional widgets, Hide the device, Control from the lock screen. See the [common settings](../reglages.md).

## Variables {#variables}

To be written in the name, the subtitle or a condition: the app replaces them with their value. See the [dynamic texts](../textes-dynamiques.md).

| Variable | Value |
|---|---|
| `#room#` | Room |
| `#statusText#` | Status 'Ready' or 'Sounding' |
| `#battery#` | Battery level |

<!-- AUTO:CONFIG:END -->
