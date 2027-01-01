---
title: Dynamic texts
description: "Showing values from Jeedom in the name or the subtitle of a widget, and writing conditions."
keywords: ["variable", "value of a command", "tag", "date format"]
---

The **Name** and the **Subtitle** of a widget can contain values that change by themselves. The same syntax is used for the **conditions**: pictures, display of the widget, colors...

| You write | The app shows |
|---|---|
| `#room#` | Living room |
| `It is #1234# °C` | It is 21.4 °C |
| `#1234# > 25 ? 'Too hot' : 'Nice'` | Nice |
| `Seen on date(#1234#)` | Seen on Dec 30 - 18:42 |

## Variables {#variables}

### Those of the widget {#celles-du-widget}

Each type of widget has its variables, written between two `#`: the room, the value, the state in words, the battery... The list is on the page of the widget, under **Variables**, and in its settings.

The most common ones:

| Variable | Value |
|---|---|
| `#room#` | The room of the widget |
| `#value#` | The main value |
| `#statusText#` | The state in words: On, Closed... |

### Your Jeedom commands {#commandes}

To use the value of another command:

<Steps>

1. Add it in **Add infos**, in the settings of the widget.
2. Insert it in your text. It is written with its number between two `#`, for example `#1234#`.

</Steps>

As long as the value isn't known, nothing is written in its place.

### In the subtitle {#mots}

The subtitle also accepts these words, **without** the `#`:

| Word | Replaced with |
|---|---|
| `formatedValue` | The state in words |
| `elapsedTime` | The time elapsed since the last change |
| `value` | The main value |
| `room` | The room |
| `power` | The power |

For example, `formatedValue for elapsedTime` shows “On for 1 h 12 min”.

## Conditions {#conditions}

:::tip
In the app, most conditions are [chosen in lists](/docs/documentation/app/apparence/fond-ecran#choisir-la-condition), without writing anything. What follows is for the plugin, and for more complex conditions.
:::

A condition compares values. It must be **true** or **false**:

| Condition | True when... |
|---|---|
| `#1234# == 1` | the command is 1 |
| `#1234# > 25` | it is above 25 |
| `#1234# == 'Away'` | it contains the text Away |
| `#1234# > 18 && #1235# == 0` | **both** are true |
| `#1234# > 28 \|\| #1235# == 1` | **at least one** is true |

Write the texts between single quotes, but not the variables: the app takes care of it.

:::note
A condition without any variable is considered true.
:::

## Calculations {#calculs}

A text that contains a variable can also be a calculation in JavaScript:

| You write | Result |
|---|---|
| `#1234# / 1000 + ' kW'` | 2.15 kW |
| `#1234# == 1 ? 'Open' : 'Closed'` | Open |
| `` `${#1234#} min left` `` | 12 min left |

The app tells by itself what is a calculation and what is a text: `Mode: #1234#` remains an ordinary text.

:::tip A calculation in the middle of a text
Put the whole text between backticks (`` ` ``) and each calculation between `${` and `}`, as in the last example.
:::

## Functions {#fonctions}

They are used with a command added to the widget, in a text or in a calculation.

| Function | Result |
|---|---|
| `time(#1234#)` | The time elapsed since the value last changed |
| `date(#1234#)` | The date and time of this change |
| `collect(#1234#)` | The date and time of the last reading, even if the value didn't change |

These ones need a command **historized in Jeedom**:

| Function | Result |
|---|---|
| `average(#1234#)` | The average |
| `min(#1234#)`, `max(#1234#)` | The minimum, the maximum |
| `tendance(#1234#)` | The trend: `up`, `down` or `stable` |

### Formatting a date {#momentjs}

`modifiedDate(#1234#)` and `collectDate(#1234#)` give the same dates as `date` and `collect`, but as a number, to be formatted with `moment`:

```js
`Idle since ${moment(modifiedDate(#1234#)).format('MMMM DD, HH:mm')}`
```

shows “Idle since September 30, 13:31”. The possible letters are in the [Moment.js documentation](https://momentjs.com/docs/#/displaying/format/).
