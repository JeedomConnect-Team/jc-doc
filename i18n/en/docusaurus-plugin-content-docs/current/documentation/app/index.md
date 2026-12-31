---
title: The app
sidebar_label: Overview
pagination_label: The app
description: "Connecting, organizing your pages, changing the look and setting up the JeeConnect app."
---

**JeeConnect** shows your home and controls it, from a phone, a tablet, a computer or a [car](/docs/documentation/integration/car). You choose the pages, what they contain and how they look.

## Where to start {#par-où-commencer}

<Steps>

1. **[Connect the app](./connexion.md)** to Jeedom, with the QR code of your equipment.
2. **[Create your menus](./mise-en-page/menus.md)**: each menu is a page.
3. **[Fill your pages](./mise-en-page/contenu.md)** with widgets, components and groups.
4. **[Choose the grid](./mise-en-page/grilles.md)**: the app places the widgets for you, or you place them yourself.
5. **[Change the look](./apparence/index.md)**: colors, background, bars and menus.

</Steps>

## The whole section {#toute-la-rubrique}

<LinkCards>
  <LinkCard to="/docs/documentation/app/connexion" icon="login" title="First connection">QR code or address, choice of the equipment</LinkCard>
  <LinkCard to="/docs/documentation/app/interface" icon="cellphone" title="Getting to know the screen">Header bar, menus, gestures and keyboard shortcuts</LinkCard>
  <LinkCard to="/docs/documentation/app/mise-en-page" icon="grid" title="Organizing your pages">Menus, content of the pages, standard grid and advanced grid</LinkCard>
  <LinkCard to="/docs/documentation/app/apparence" icon="palette-outline" title="Changing the look">Theme, background, header bar, menus</LinkCard>
  <LinkCard to="/docs/documentation/app/pages/overview" icon="file-document-multiple-outline" title="The ready-made pages">Notifications, rooms, scenarios, batteries, health...</LinkCard>
  <LinkCard to="/docs/documentation/app/preferences/overview" icon="cog-outline" title="Preferences">All the settings, in the order of the screen</LinkCard>
  <LinkCard to="/docs/documentation/app/multiJeedom" icon="account-switch" title="Sessions and several Jeedoms">Several layouts, several Jeedoms</LinkCard>
  <LinkCard to="/docs/documentation/widgets" icon="widgets" title="Widgets">Creating, using and customizing them</LinkCard>
</LinkCards>

## What is shared, what isn't {#partage}

| | Saved | Who is concerned |
|---|---|---|
| The **widgets** and the **components** | In the plugin | All your devices |
| The **menus** and the **content of the pages** | In the plugin, with the [equipment](/docs/documentation/plugin/equipment) of the device | This device, for the [session](./multiJeedom.md#les-sessions) shown |
| The **advanced grid**: place and size of the items | In the app | This device, for the session shown |
| The **theme** and the other **preferences** | In the app | This device |

What is in the app can be copied to Jeedom with a [backup](./preferences/backup.md), to get it back on a new phone.
