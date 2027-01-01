---
title: Creating a widget
description: "Creating a widget by hand, by copying another one or automatically, in the app or in the plugin."
keywords: ["add a widget", "new widget", "widget creation"]
---

You can create a widget in the app or in the plugin. The result is the same.

:::note
In the app, managing widgets requires the user of the equipment to be a Jeedom **administrator**.
:::

## Opening the list of widgets {#ouvrir-la-liste-des-widgets}

<Tabs groupId="where">
<TabItem value="app" label="In the app" default>

Open `Preferences` → `Menus and widgets` → **Widgets management**.

<Figures>
  <Figure src="/img/app/widgetManager.png" alt="List of widgets in the app" width="300px">The list of widgets</Figure>
  <Figure src="/img/app/widgetCreate.png" alt="Creating a widget in the app" width="300px">Creating a widget</Figure>
</Figures>

- **+** creates a widget;
- **tapping** a widget opens its settings;
- **swiping** it sideways deletes it, after a confirmation;
- **pulling the list** down refreshes it.

</TabItem>
<TabItem value="plugin" label="In the plugin">

Open **Plugins → Communication → JeeConnect**. The page shows your equipment, then all your widgets and components. You can filter them by type and sort them by room, name or type.

- **Ajouter un Widget** (Add a widget) creates a widget;
- **clicking** a widget opens its settings;
- **Création de widgets en masse** (Bulk creation of widgets) creates several at once.

</TabItem>
</Tabs>

## Choosing the type {#choisir-le-type}

The type says what the widget stands for: [Dimmable light](./types/single-light-dim.md), [Shutter](./types/shutter.md), [Temperature](./types/temperature.md)... It can't be changed once the widget is created. The [catalog](./catalogue.md) shows them all.

None of them suits you? The [generic widgets](./catalogue.md#generiques) adapt to almost anything: a switch, a slider, a number, a text or buttons.

## Filling in the widget {#remplir-le-widget}

Three ways to do it:

### Automatically {#automatiquement}

JeeConnect recognizes your devices thanks to the **generic types** of the Jeedom commands, and fills in the widget for you.

<Tabs groupId="where">
<TabItem value="app" label="In the app" default>

1. Tap **+**, choose the type, then **Automatic creation**.
2. Check the suggestions you like, or **All widgets**. The gear lets you check a widget before creating it.
3. Tap **Create**.

</TabItem>
<TabItem value="plugin" label="In the plugin">

- For one widget: **Ajouter un Widget** (Add a widget), choose the type, then **Création automatique** (Automatic creation). With **Choisir un équipement JC** (Choose a JC equipment), the widgets created are also added to a page of this equipment.
- For all the widgets of a type: **Création de widgets en masse** (Bulk creation of widgets). Choose the type, keep the ones you want checked, then click **Créer** (Create).

</TabItem>
</Tabs>

The dot of each suggestion means:

| Dot | Meaning |
|---|---|
| Green | New widget available |
| Orange | A similar widget already exists |
| Red triangle | Incomplete widget: a required command is missing |

:::tip A command isn't found?
Check its generic type in Jeedom (**Outils → Types d'équipement**, Tools → Equipment types). The one expected by each option is given on the page of the widget. In the plugin, **Plus d'options → Config types génériques** (More options → Generic types config) chooses the equipment to search in.
:::

### By hand {#à-la-main}

Choose the commands yourself. The required options are marked with a star. The page of each type explains what each option expects.

In the app, the commands are sorted by **room**, then by **equipment**:

- **Search** with a few words, in any order: `shutter up`, `temperature garden`...;
- the **current value** of the infos is shown on the right, to recognize the right one;
- only the commands of the type expected by the option are offered. This type is given under the list when you search;
- if the command has [settings](/docs/documentation/widgets/reglages#commande), they are shown once it is chosen. Confirm with the check.

To take another one later, tap the option, then **Change the command**.

If your profile isn't administrator, only the commands already used by your widgets are offered.

### By copying another widget {#en-copiant-un-autre-widget}

- **In the app**: **Duplicate an existing widget** starts from a widget of the same type.
- **In the plugin**: open the widget to copy, then click **Dupliquer** (Duplicate).

The copy only exists once **saved**.

## Adding it to a page {#lajouter-à-une-page}

A widget you just created isn't shown yet. Add it to the [content of a page](/docs/documentation/app/mise-en-page/contenu) in the app, or to one of the locations of **Configurer l'appareil** (Configure the device) in the plugin.

## Editing or deleting {#supprimer}

:::danger Shared by all the devices
A widget is edited or deleted **for all the devices** that use it.

- To change its look on a single device: long press on the widget → **Customize this widget**.
- To remove it from a single page: long press → **Remove this widget**.
:::
