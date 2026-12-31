---
title: Logs
---

The **logs** are the technical journals of Jeedom and the app. They are mostly used to understand a problem, or to give details on the forum.

<Figures>
  <Figure src="/img/app/pageLog.png" alt="A log" width="300px" />
</Figures>

## The logs of Jeedom {#les-logs-de-jeedom}

| Log | Where to open it |
|---|---|
| Of a **scenario** | [Details page](/docs/documentation/app/pages/details) of the scenario → **Execution logs**, or an event of the [Timeline](/docs/documentation/app/pages/timeline) |
| Of a **plugin** | View of a plugin in the [Plugins](/docs/documentation/app/pages/plugins) page, or a [message](/docs/documentation/app/pages/messages) of this plugin |

The log opens at its end, on the most recent lines. If a plugin has several logs, choose the file at the top of the page.

The buttons let you refresh the log, copy it or share it (save it, on a computer).

:::info
The logs of the plugins are reserved for the Jeedom users with the administrator profile.
:::

## The logs of the app {#les-logs-de-lapplication}

The app also has its own log: connections, errors, notifications... First turn it on in `Preferences` → [Debug](/docs/documentation/app/preferences/misc#debug), then reproduce your problem.

It opens at the same place, with **Log access**, or with the **Logs** button of the [header bar](/docs/documentation/app/apparence/barre-du-haut#boutons-de-la-barre-du-haut).

The most recent lines are at the top. The errors are in red and the warnings in yellow.

:::warning Before publishing a log
Read it again and erase what is personal: addresses, keys, names.
:::
