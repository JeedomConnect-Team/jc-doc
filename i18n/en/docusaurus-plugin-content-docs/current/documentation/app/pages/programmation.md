---
title: Automations
slug: /documentation/integration/programmation
keywords: ["schedule", "cron", "time", "schedule an action", "alarm clock", "timer"]
---

An **automation** runs one or more actions at the time of your choice, or when an equipment changes state. It is created directly in the app, without a Jeedom scenario.

A few examples:

- opening the shutters at 7 a.m., from Monday to Friday;
- turning the heating back on Sunday at 6:30 p.m., before coming back from a weekend away;
- receiving a notification when the front door opens.

<Figures>
  <Figure src="/img/app/pageAutomations.png" alt="The list of automations" width="300px" />
</Figures>

:::info
This page requires the **Accès Programmations** (Access to automations) option in the [settings of the equipment](/docs/documentation/plugin/equipment/reglages#acces).
:::

## Good to know {#bon-à-savoir}

- **Jeedom takes care of everything.** Once saved, an automation runs even if the phone is off or offline.
- **Each equipment has its own.** The automations of a phone don't appear on another one.
- **For a more complex logic** (multiple conditions, waits, repetitions), create a scenario in Jeedom, then launch it from an automation.

## The list {#la-liste}

The card at the top tells how many automations are enabled and which one is next. Tap one of its chips to only show one group.

| Group | Content |
|---|---|
| **Upcoming** | Those with a time, the next one first |
| **On an event** | Those waiting for a change of state |
| **Date passed** | Those whose date has passed and that you chose to keep |
| **Turned off** | Those that are paused |

- **Editing**: tap an automation.
- **Pausing**: use its switch.
- **Deleting**: swipe it left or right. You have a few seconds to undo. The trash can in the header bar deletes them all, after a slider to slide.

## Creating an automation {#créer-une-programmation}

Tap **+** in the header bar. Give it a name if you want: without one, the list shows its actions.

### When: at a time {#quand--à-une-heure}

<Figures>
  <Figure src="/img/app/pageAutomationTime.png" alt="An automation at a time" width="300px" />
</Figures>

Choose **At a time**, then the repetition:

| Repeat | What to choose next |
|---|---|
| **Only once** | The date and the time |
| **Every minute**, **every 5, 10, 15 or 30 minutes** | Nothing |
| **Every hour** | The minute |
| **Everyday** | The time, or several times |
| **Every week** | The days and the time |
| **Every month** | The day of the month and the time |
| **Every year** | The day, the month and the time |
| **Custom** | A cron expression |

A sentence sums up your choice and gives the date of the next run: this is the easiest way to check that everything is right. **Cron expression** shows the matching expression, which you can also edit by hand.

:::tip A date that changes every time
An automation to be run only once is deleted afterwards. Turn on **Keep after run** to keep it: you will only have to change its date next time. Handy to start the heating again when coming back from a weekend away.
:::

### When: on an event {#quand--sur-événement}

<Figures>
  <Figure src="/img/app/pageAutomationEvent.png" alt="An automation on an event" width="300px" />
</Figures>

Choose **On an event**, then the command to watch with the button on the right of the **Condition** field.

- Without a condition, the actions run at each change of the command.
- Add a condition after the name of the command to be more precise: `== 1`, `> 20`...
- **Only once** deletes the automation after the first time it is triggered.

### Do {#faire}

Tap **Add an action**, as many times as needed. The actions run in the order of the list; the handle on the right of a row changes it. An action can be:

- a **command**: light, shutter, heating...;
- a **scenario**, with tags if needed;
- **Notify me**, to receive a notification on this device.

:::note
The text of **Notify me** can't be customized. To choose the title, the icon or the sound, add a [notification](/docs/documentation/integration/notifications) command of your equipment as an action instead.
:::

## Scheduling from a widget {#programmer-depuis-un-widget}

This is the fastest way for a simple action, such as turning a light off tonight at 11 p.m.

1. Long press the widget, then tap **Schedule**.
2. Choose the time or the event, then the action.
3. Tap **Save**.

<Figures>
  <Figure src="/img/app/pageAutomationWidget.png" alt="Scheduling from a widget" width="300px" />
</Figures>

**More options** opens the full screen, to repeat the automation or add other actions to it.
