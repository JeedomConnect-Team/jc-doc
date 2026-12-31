---
title: The widgets in the car
description: "What each widget shows on the car screen, and what a tap does."
---

A tap on a tile acts right away when there is only one thing to do. Otherwise, it opens the list of controls.

<Figures>
  <Figure src="/img/app/carShutter.png" alt="The controls of a shutter in the car" width="350px">A shutter</Figure>
  <Figure src="/img/app/carPanel.png" alt="The controls of a thermostat in the car" width="350px">A thermostat</Figure>
</Figures>

The icon is that of the widget in the app, with its [conditional pictures](../../widgets/apparence.md) and your own pictures. On CarPlay, each favorite is a row of a list, and the tap does the same thing.

## Lighting, plugs and openings {#eclairage}

| Widget | Shows | Tap |
|---|---|---|
| **Light, plug, switch** | ON or OFF | Turns on or off |
| **Dimmable or color light** | State and brightness: “ON · 60%” | On, off and brightness at 25, 50, 75 or 100% |
| **Shutter** | Position, or Open / Closed | Up, stop, down, and 0, 50 or 100% if the shutter knows its position |
| **Sliding gate** | Open / Closed | Opens or closes if the state is known, otherwise open, partial or close |
| **Garage door** | Open / Closed | Opens or closes if the state is known, otherwise open or close |
| **Valve, watering** | Open / Closed | Opens or closes \* |

## Security and presence {#securite}

| Widget | Shows | Tap |
|---|---|---|
| **Lock** | Locked / Unlocked | Locks or unlocks |
| **Alarm** | Armed, disarmed, or the mode | Arm, disarm, or list of the modes |
| **Siren** | Ready / Sounding | Stops it. It can't be triggered from the car |
| **Door, window, motion** | State | – |
| **Presence** | The people at home, or “Nobody home” | – |

## Climate and water {#climat}

| Widget | Shows | Tap |
|---|---|---|
| **Thermostat** | Temperature → setpoint · mode | Setpoint − / + and modes |
| **Air conditioner** | State · setpoint · mode | On, off, setpoint − / +, modes |
| **Ventilation** | Mode and speed, or Stopped | Turns on or off \* |
| **Humidifier** | Humidity and state, or the state of the tank | Turns on or off \* |
| **Water heater** | Temperature and state | Turns on or off \* |
| **Air quality** | Level and worst measurement | – |
| **Weather** | Temperature and current weather | – |

## Scenarios, modes and actions {#actions}

| Widget | Shows | Tap |
|---|---|---|
| **Scenario** | – | Launches it |
| **Mode, choice list** | The active choice | List of the choices, the active one checked |
| **Generic action** | – | Runs the action, or opens the list if there are several |
| **Slider** | Value | − / +, and minimum, middle and maximum values |
| **Robot** | What it is doing and its battery: “Cleaning · 74%” | Starts it, or sends it back to its base if it is working |
| **Button component** | The text of the button | Runs its commands and its scenarios. Its other actions, such as changing pages, only work in the app |

## Multimedia {#multimedia}

| Widget | Shows | Tap |
|---|---|---|
| **Media player** | Title and artist | Play, pause, previous, next, volume, mute, on, off |
| **Remote control** | Source and channel, or Off | Turns on or off \* |

## Measurements and information {#mesures}

These widgets are shown without controlling anything.

| Widget | Shows |
|---|---|
| **Temperature, humidity, brightness, power, numeric, text, event** | The value |
| **Energy** | Consumption of the house · solar production · exchange with the grid |
| **Tempo tariff** | Color of the day · off-peak or peak hours · color of tomorrow |
| **Calendar** | The event in progress and its end, or the next one |
| **Timer** | Running or paused, and the minutes left |
| **Counter** | The value and the goal |

## Groups {#groupes}

| Widget | Shows | Tap |
|---|---|---|
| **Group** of lights, plugs, shutters... | How many are on or open: “2/5” | Opens the group: turn all on, turn all off, all up or all down, then each item |
| **Summary, favorites** | Number of items | Opens the list of its widgets |

\* If the widget has a state and its two commands. Otherwise, it is display only.

## Confirmation and code {#confirmation}

- An action that asks for a **confirmation** in the app also asks for it in the car.
- An action protected by a **code** isn't available: there is no keyboard while driving. If all the actions of a widget are protected, it only shows its state.

## What isn't shown {#exclus}

- **Camera, Frigate, picture, web page, history**: no video, web page or chart in the car.
- **Generic message**: a text would have to be typed.
- **App launcher, JC, geolocation, room summary**, and the picture and divider components.
