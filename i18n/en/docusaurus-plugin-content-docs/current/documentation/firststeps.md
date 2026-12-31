---
title: First steps
description: "From the installation to your first page: adding a device, connecting the app, creating widgets and showing them."
---

This guide takes you from the installation to a first page that controls your home. You will make it nicer afterwards, at your own pace.

<Figures>
  <Figure src="/img/app/grids/standard-phone.webp" alt="A Ground floor page: lights, shutter, radiator, speaker, temperature" width="260px">An example of a page</Figure>
</Figures>

:::info Before you start
- **Jeedom 4.2** or later, and an **administrator** account.
- The **JeeConnect plugin**, installed from the [Market](https://market.jeedom.com/index.php?v=d&p=market_display&id=4077) and enabled. Its configuration is already filled in.
- The **app**, on your phone, your tablet or your computer: [Download](/download).
:::

## 1. Add the device in Jeedom {#appareil}

Each phone, tablet or computer has its **equipment** in the plugin.

<Steps>

1. In Jeedom, open `Plugins` → `Communication` → `JeeConnect`, then click **Ajouter un Appareil** (Add a device).
2. Give it a **name**, for example “Lea's phone”.
3. Choose its **objet parent** (parent object) and its Jeedom **utilisateur** (user), then check **Activer** (Enable).
4. Click **Sauvegarder** (Save): a QR code appears.

</Steps>

<Figures>
  <Figure src="/img/plugin/equipment.webp" alt="The page of an equipment, with its settings and its QR code" width="760px">The equipment and its QR code. The other settings can wait</Figure>
</Figures>

:::tip Which user?
To follow this guide, choose an **administrator**: only administrators can create widgets in the app.
:::

## 2. Connect the app {#2-connecter-lapplication-à-léquipement}

<Steps>

1. Open the app and tap **Scan the QR code**.
2. Allow the camera, then point it at the QR code of the equipment.

</Steps>

<Figures>
  <Figure src="/img/app/login1.png" alt="The welcome screen: scan the QR code or type the address" width="300px" />
</Figures>

You are connected. No camera? **Type the address** asks for the address of Jeedom, your user name and your password, then the equipment: see [First connection](./app/connexion.md).

<details>
<summary>The connection doesn't work</summary>

- Put the phone on **Wi-Fi**, on the same network as Jeedom.
- Check the [addresses of Jeedom](/docs/documentation/plugin/plugin-config#adresses) in the plugin's configuration, then scan the QR code again.
- Check that the plugin and the app are [both up to date](./intro.md#version-table).

Still stuck? The [FAQ](./faq.md) and [the forum](/docs/help) are there for that.

</details>

## 3. Create your first widgets {#widgets}

A [widget](/docs/documentation/widgets) stands for something in your home: a light, a shutter, a temperature, a scenario... JeeConnect can fill them in by itself, thanks to the **generic types** of your Jeedom commands.

<Tabs groupId="where">
<TabItem value="app" label="In the app" default>

<Steps>

1. Open `Preferences` → `Menus and widgets` → **Widgets management**, then tap **+**.
2. Choose a type, for example **Dimmable light**, then **Automatic creation**.
3. Check the ones you want and tap **Create**.

</Steps>

<Figures>
  <Figure src="/img/app/widgetManager.png" alt="The list of widgets and the + button" width="280px">1. The list of widgets</Figure>
  <Figure src="/img/app/widgetCreate.png" alt="The widgets offered by the automatic creation" width="280px">2 and 3. The widgets offered</Figure>
</Figures>

</TabItem>
<TabItem value="plugin" label="In the plugin">

<Steps>

1. On the page of the plugin, click **Création de widgets en masse** (Bulk creation of widgets).
2. Choose a **type de widget** (type of widget): the ones JeeConnect found are listed.
3. Keep the ones you want checked, then click **Créer** (Create). Start again with another type.

</Steps>

To create a single one, use **Ajouter un Widget** (Add a widget).

</TabItem>
</Tabs>

**Nothing is offered?** The commands of this equipment have no generic type. Choose them yourself: see [Creating a widget](/docs/documentation/widgets/creer#à-la-main).

## 4. Show them on a page {#page}

A **bottom menu** is a page of the app: *Home*, *Upstairs*, *Garden*...

<Tabs groupId="where">
<TabItem value="app" label="In the app" default>

<Steps>

1. Go back to the home page, still empty, and tap **Add items**.
2. Tap **+**, then give the menu a **name** and a **picture**.
3. Tap **Elements** and accept to save the menu.
4. Tap **Widgets**, check the ones you just created and confirm with ✓.
5. Tap the **floppy disk** to save the page.

</Steps>

<Figures>
  <Figure src="/img/app/menuEdit.png" alt="The settings of a bottom menu" width="280px">2 and 3. The menu</Figure>
  <Figure src="/img/app/grids/elements.webp" alt="The list of the items of a page" width="280px">4 and 5. The content of its page</Figure>
</Figures>

</TabItem>
<TabItem value="plugin" label="In the plugin">

On the page of the equipment, click **Configurer l'appareil** (Configure the device).

<Steps>

1. In **Menu du bas** (Bottom menu), click **Ajouter un menu** (Add a menu). Give it a name and an icon.
2. In **Widgets/Composants** (Widgets/Components), choose this menu as **Emplacement des widgets** (Location of the widgets).
3. Choose a widget in **Élément** (Item) and click **Ajouter cet élément** (Add this item). Do the same for the others.
4. Click **Sauvegarder** (Save): the app updates if it is open.

</Steps>

<Figures>
  <Figure src="/img/plugin/assistant-widgets.webp" alt="The configuration assistant, with the content of a page" width="760px" />
</Figures>

</TabItem>
</Tabs>

:::info Add a second menu
The bottom bar only appears from **two menus**. With a single one, its page takes the whole screen.
:::

## 5. Try it {#essayer}

<Compare>

| Gesture | Effect |
|---|---|
| **Tap the icon** | Turns on, turns off, opens, starts... |
| **Tap the widget** | Opens a large view, with all its controls |
| **Slide on it** | Sets a light (sideways) or a shutter (up and down) |
| **Long press** | Opens the menu of the widget, to edit or move it |

</Compare>

On a computer, the **right click** replaces the long press. All the gestures are in [Using the widgets](/docs/documentation/widgets/utiliser).

## 6. Make the page your own {#gout}

- **Switch from cards to tiles**: the **Display** button in the header bar.
- **Change the order**: long press on a widget → **Move this widget**, then long press on the one to put it before.
- **Change a widget**: long press, then one of these two choices.

<Options>
<Option name="Edit this widget" type="For all devices">Its name, its picture, its commands, its [settings](/docs/documentation/widgets/reglages).</Option>
<Option name="Customize this widget" type="On this device only">Its [look](/docs/documentation/widgets/apparence#personnaliser): colors, sizes, items to hide.</Option>
</Options>

<Figures>
  <Figure src="/img/app/grids/standard-tiles.webp" alt="The same page as tiles" width="250px">As tiles</Figure>
  <Figure src="/img/app/grids/advanced-phone.webp" alt="The same widgets with the advanced grid" width="250px">With the advanced grid</Figure>
</Figures>

Would you rather choose the place and size of each widget yourself? That is the **advanced grid**: see [Choosing your grid](/docs/documentation/app/mise-en-page/grilles).

## Going further {#suite}

<LinkCards>
  <LinkCard to="/docs/documentation/app/mise-en-page" icon="grid" title="Organizing your pages">Menus, tabs, groups and grids</LinkCard>
  <LinkCard to="/docs/documentation/app/apparence" icon="palette-outline" title="Changing the look">Theme, background, header bar</LinkCard>
  <LinkCard to="/docs/documentation/integration/notifications" icon="bell-outline" title="Notifications">Be warned by Jeedom</LinkCard>
  <LinkCard to="/docs/documentation/integration/geoloc" icon="map-marker-radius-outline" title="Geolocation">Act when you leave or arrive</LinkCard>
  <LinkCard to="/docs/documentation/plugin/equipment/add-equipment" icon="tablet-cellphone" title="Another device">Add it, and copy your pages to it</LinkCard>
  <LinkCard to="/docs/documentation/widgets/catalogue" icon="view-grid" title="Catalog of widgets">All the types, with their screenshots</LinkCard>
</LinkCards>
