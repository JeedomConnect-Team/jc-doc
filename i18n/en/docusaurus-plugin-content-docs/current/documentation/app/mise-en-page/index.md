---
title: Organizing your pages
sidebar_label: Overview
pagination_label: Organizing your pages
description: "Menus, pages, groups and grids: how everything fits together, and what is specific to each device."
---

A page is built from top to bottom: a **menu** opens a **page**, which contains **items**, placed on a **grid**.

<Figures>
  <Figure src="/img/app/grids/layout.webp" alt="A page, with its menus, a widget and groups" width="320px" />
</Figures>

| | What it is | Find out more |
|---|---|---|
| **1. Bottom menu** | A main page of the app | [Menus](./menus.md) |
| **2. Top menu** | A tab, to split a busy page | [Menus](./menus.md#menus-du-haut) |
| **3. Item** | A widget, a component or a group | [The content of a page](./contenu.md) |
| **4. Group** | A block that unfolds and contains other items | [Groups](./contenu.md#groupes) |

The **grid** decides the place and the size of the items. There are two of them, to be chosen page by page:

- the **[standard grid](./grille-standard.md)** arranges the items by itself, one after the other;
- the **[advanced grid](./grille-avancee.md)** lets you place and resize them freely.

<LinkCards>
  <LinkCard to="/docs/documentation/app/mise-en-page/menus" icon="page-layout-footer" title="Menus">Creating the pages and their tabs</LinkCard>
  <LinkCard to="/docs/documentation/app/mise-en-page/contenu" icon="widgets" title="The content of a page">Adding, arranging, moving and grouping items</LinkCard>
  <LinkCard to="/docs/documentation/app/mise-en-page/grilles" icon="view-grid-outline" title="Choosing your grid">Standard or advanced?</LinkCard>
  <LinkCard to="/docs/documentation/app/mise-en-page/grille-standard" icon="view-list" title="Standard grid">Cards, tiles, number per row</LinkCard>
  <LinkCard to="/docs/documentation/app/mise-en-page/grille-avancee" icon="resize" title="Advanced grid">Placing and resizing each item</LinkCard>
</LinkCards>

## In the app or in the plugin? {#application-ou-plugin}

The menus and the content of the pages can be changed **on both sides**: it is the same configuration.

| | In the app | In the plugin |
|---|---|---|
| **Where** | Long press on a menu, a group or a widget; or `Preferences` → `Menus and widgets` | Page of the equipment → [Configurer l'appareil](/docs/documentation/plugin/equipment/deviceConfig) (Configure the device) |
| **Handy for** | An adjustment, seeing the result at once | Building many pages, copying a device to another one |
| **Advanced grid** | ✅ | ❌ Only in the app |

:::info One device = one layout
Each equipment has its own menus and its own pages. It can even have several sets of them, and switch from one to another: these are the [sessions](../multiJeedom.md#les-sessions). To start from an existing layout, use **Copier vers** (Copy to) in the plugin.
:::
