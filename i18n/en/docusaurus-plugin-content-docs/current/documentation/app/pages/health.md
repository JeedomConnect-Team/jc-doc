---
title: Health
---

The **Health** page answers one question: are Jeedom and its plugins working well? It takes the tests of Jeedom's `Santé` (Health) page and first shows what is wrong.

<Figures>
  <Figure src="/img/app/pageHealth.png" alt="The Health page" width="300px">The Health page</Figure>
  <Figure src="/img/app/pageHealth2.png" alt="The rest of the Health page" width="300px">The rest of the Health page</Figure>
</Figures>

## The summary {#le-résumé}

The card at the top tells how many points need checking, the version of Jeedom and the date it started. The ring shows the share of the tests that pass (green), that need watching (orange) and that fail (red).

Its chips act as a filter:

- **Jeedom** or **Plugins** only shows that part;
- **updates** opens the [Plugins](/docs/documentation/app/pages/plugins) page.

## The parts of the page {#les-parties-de-la-page}

| Part | Content |
|---|---|
| **To check** | The Jeedom tests that fail, with Jeedom's advice when there is some, and the plugins that have a problem: daemon stopped, missing dependencies, failed test... |
| **Resources** | The disk space, the memory and the swap still **available**: an almost empty bar is a bad sign |
| **Plugins** | The plugins that work, with the state of their daemon |
| **Jeedom** | The other tests of Jeedom: cron, scenarios, versions, load... |

If everything is fine, the **To check** part doesn't appear.

## Checking a plugin and its daemon {#vérifier-un-plugin-et-son-démon}

Tap a plugin to see the state of its daemon, its last start, its dependencies, its port and the result of its tests.

<Figures>
  <Figure src="/img/app/pageHealthPlugin.png" alt="The details of a plugin" width="300px" />
</Figures>

An administrator can act on the daemon:

- **Start**, when it is stopped. The button is also on the card of the plugin;
- **Restart**, when it is running;
- **Stop**, only if its automatic management is disabled in Jeedom. Otherwise, Jeedom would start it again at once.

:::note
“Daemon not used” for the JeeConnect plugin is normal: its daemon is only useful if an equipment uses the websocket.
:::
