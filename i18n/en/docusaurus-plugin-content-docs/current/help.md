---
title: Need help?
description: "Find the answer to a common problem, or ask for it on the forum with the information about your installation."
keywords: ["contact", "support", "forum", "report a bug", "ask a question", "problem", "assistance"]
---

Most problems already have their answer here. And if yours is missing, the forum will answer you.

<SearchLink>Search the documentation</SearchLink>

## What is happening? {#problemes}

<LinkCards>
  <LinkCard to="/docs/documentation/plugin/outils#depannage" icon="connection" title="I can't connect">At home, or only away from home</LinkCard>
  <LinkCard to="/docs/documentation/faq#qConnexion" icon="clock-outline" title="The states don't change">The values shown lag behind Jeedom</LinkCard>
  <LinkCard to="/docs/documentation/faq#qVersion" icon="package-variant" title="A newer version is required">The plugin or the app needs an update</LinkCard>
  <LinkCard to="/docs/documentation/plugin/equipment/add-equipment#changer" icon="cellphone" title="I changed phones">Getting your pages back on the new one</LinkCard>
  <LinkCard to="/docs/documentation/plugin/outils#corriger" icon="widgets" title="Some widgets are in error">A command is gone, an equipment is disabled</LinkCard>
  <LinkCard to="/docs/documentation/integration/notifications#premiere" icon="bell-outline" title="I don't receive the notifications">Check the permissions and run a test</LinkCard>
  <LinkCard to="/docs/documentation/faq#qCamera" icon="cctv" title="My camera doesn't show">The right setting, at home and elsewhere</LinkCard>
  <LinkCard to="/docs/documentation/faq#qGeofenceDelay" icon="map-marker-radius-outline" title="My arrival is detected late">Why, and how to make it faster</LinkCard>
</LinkCards>

Nothing like your case? Go through the whole [FAQ](/docs/documentation/faq), or the [Something doesn't work](/docs/documentation/plugin/outils#depannage) table.

## Before asking {#avant}

<Checks>
  <Check>The plugin **and** the app are [up to date](/docs/documentation/intro#version-table)</Check>
  <Check>The problem comes back after closing and reopening the app</Check>
  <Check>The command works in Jeedom itself</Check>
  <Check>The topic doesn't already exist on the [forum](https://community.jeedom.com/tag/plugin-jeedomconnect)</Check>
</Checks>

## Asking on the forum {#forum}

Go through the plugin or the app: the message is **already prepared**, with the information we need to answer you. The forum is mostly in French, but you can write in English.

<Tabs>
<TabItem value="plugin" label="From Jeedom" default>

<Steps>

1. Open the page of the JeeConnect plugin.
2. On the right, click **Créer un post Community** (Create a Community post).
3. The forum opens on a draft: write your request **above** the information, then publish.

</Steps>

<Figures>
  <Figure src="/img/plugin/management.webp" alt="The page of the plugin, with the Créer un post Community button on the right" width="760px" />
</Figures>

</TabItem>
<TabItem value="app" label="From the app">

<Steps>

1. In the main menu, open **About**.
2. Tap **Request help**, then **Create a post on Community**.
3. The forum opens on a draft: write your request **above** the information, then publish.

</Steps>

<Figures>
  <Figure src="/img/app/about.webp" alt="The About window and its Request help button" width="280px" />
</Figures>

</TabItem>
</Tabs>

<details>
<summary>What does this information contain?</summary>

The versions of Jeedom, the plugin and the app, the state of the daemon, Jeedom's Health page, and the list of your JeeConnect equipment with their name, their device and their type of connection. No API key, no password. Leave it in place: without it, we can't answer you.

</details>

## To get a quick answer {#conseils}

**One topic per problem**, with:

<Options>
<Option name="A precise title">“The living room shutter stays open in the app” rather than “It doesn't work”.</Option>
<Option name="What happens">What you did, what you expected, and what happened.</Option>
<Option name="Where and when">The device concerned, at home or away, and since when.</Option>
<Option name="A screenshot">Of the app, or of the setting in Jeedom.</Option>
<Option name="The log">That of the [plugin](/docs/documentation/plugin/outils#logs) if the problem comes from Jeedom, or that of [the app](/docs/documentation/app/pages/logs#les-logs-de-lapplication).</Option>
</Options>

:::warning Read it again before publishing
The forum is public. Never show an **API key** or a **QR code**, which give access to your Jeedom, and hide the addresses and names in the screenshots and logs.
:::

## An idea, want to take part? {#participer}

<LinkCards>
  <LinkCard to="https://community.jeedom.com/tag/plugin-jeedomconnect" icon="forum-outline" title="The forum">Suggest an idea, show your pages, help others</LinkCard>
  <LinkCard to="/docs/tutorials" icon="format-list-checks" title="The tutorials">Guides, and the community examples</LinkCard>
  <LinkCard to="/docs/donate" icon="heart-outline" title="Support us">Buy a coffee, or help another way</LinkCard>
</LinkCards>
