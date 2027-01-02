---
title: The configuration assistant
description: "Creating the menus of a device, filling its pages, choosing its rooms, its summaries and its background."
---

The assistant decides **what a device shows**: its menus, its pages, its rooms, its summaries and its background.

To open it, click **Configurer l'appareil** (Configure the device) in the settings of the equipment, or the first green button under the device, on the page of the plugin.

<Figures>
  <Figure src="/img/plugin/assistant-bottom.webp" alt="The assistant, open on the bottom menu" width="760px">On the right, the assistant reminds you where in the app you will find what you are setting</Figure>
</Figures>

:::tip In the app too
The menus and the content of the pages can also be set [in the app](/docs/documentation/app/mise-en-page), with a long press. Both change the same configuration: the assistant is handier to prepare everything, the app to adjust.
:::

## Saving {#enregistrer}

**Nothing is saved until you click Sauvegarder (Save).** If the app is open, it then receives the new configuration at once.

- **You made a mistake?** Close the assistant without saving, then open it again.
- **Réinitialiser** (Reset) empties the whole configuration. Here too, nothing is lost until you save.
- If the device has several [sessions](/docs/documentation/app/multiJeedom#configurer-une-session), a list at the top of the window tells which one you are editing.

## Menu du bas (Bottom menu) {#menu-du-bas}

The bottom menus are the main parts of your app: *Home*, *Upstairs*, *Garden*... They are **optional**, and the bar only appears from **two menus**.

**Ajouter un menu** (Add a menu) opens its settings. Click an existing menu to edit it.

<Figures>
  <Figure src="/img/plugin/assistant-menu.webp" alt="The settings of a bottom menu" width="560px" />
</Figures>

| Setting | Effect |
|---|---|
| **Actif** (Enabled) | When unchecked, the menu disappears from the app without being deleted |
| **Visible sous condition** (Visible under condition) | Only shows the menu if a condition is true, for example when the alarm is on |
| **Nom** (Name), **Icône** (Icon) | What the bar shows. Prefer a short name |
| **Mode de grille** (Grid mode) | The [grid](/docs/documentation/app/mise-en-page/grilles) of its pages: standard or advanced |
| **Swipe Up**, **Swipe Down**, **Action** | What a swipe up, a swipe down or a tap on the menu does |

The blue double arrow changes the order, the red button deletes the menu. All the settings are detailed in [Menus](/docs/documentation/app/mise-en-page/menus).

### The id of a menu {#id}

Some commands and conditions ask for the `id` of a menu, for example [`Afficher page`](./actions.md#affichage) (Show page). It is shown when the mouse is over the menu, in the assistant.

## Menu du haut (Top menu) {#menu-du-haut}

The top menus split a bottom menu into several pages: *Entrance*, *Living room*, *Kitchen*... They are optional too.

<Figures>
  <Figure src="/img/plugin/assistant-top.webp" alt="The top menus, under the Accueil (Home) menu" width="760px" />
</Figures>

First choose the bottom menu in the **Sous menu de** (Submenu of) list, then add the pages. The green arrow moves a page to another bottom menu.

:::note
When you create the **first** top menu, the widgets already in the bottom menu move to this new page.
:::

## Pièces (Rooms) {#pièces}

Add here the Jeedom objects that must appear on the [Rooms](/docs/documentation/app/pages/rooms) page of the app, and put them in the order you want. A widget appears in its room if the room is in this list.

## Résumés (Summaries) {#résumés}

Jeedom's home automation summaries (lights on, shutters open, temperature...) that the app can show for the house and for each room.

<Figures>
  <Figure src="/img/plugin/assistant-summaries.webp" alt="The list of summaries" width="760px" />
</Figures>

**Ajouter ce résumé** (Add this summary) adds the one of the list, **Importer tous les résumés** (Import all the summaries) takes them all. Then click a summary to change its name and its pictures:

<Figures>
  <Figure src="/img/plugin/assistant-summary-edit.webp" alt="The settings of a summary" width="700px" />
</Figures>

**Images sous conditions** (Pictures under conditions) changes the picture depending on the state. Two variables are available:

| Variable | Value | Example |
|---|---|---|
| `#value#` | The value of the summary | The number of open shutters |
| `#total#` | The number of commands of the summary | The total number of shutters |

*Example*: `#value# == #total#` shows a special picture when **all** the shutters are open.

## Widgets et composants (Widgets and components) {#widgets}

This is where you fill the pages.

<Figures>
  <Figure src="/img/plugin/assistant-widgets.webp" alt="The content of the Salon (Living room) page, with a Volets (Shutters) group" width="760px" />
</Figures>

<Steps>

1. **Emplacement des widgets** (Location of the widgets): choose the page to fill.
2. **Élément** (Item): choose the widget or the component. **Pièce** (Room) and **Type d'élément** (Type of item) shorten the list, **Masquer les éléments déjà présents** (Hide the items already there) removes those already on the page.
3. Click **Ajouter cet élément** (Add this item), and start again.
4. Click **Sauvegarder** (Save).

</Steps>

The list contains the widgets already created. One is missing? See [Creating a widget](/docs/documentation/widgets/creer).

On the right of each item:

| Button | Effect |
|---|---|
| **Blue** double arrow | Drags the item to its place |
| **Orange** arrows | Move up or down one step, including to enter a group or leave it |
| **Red** minus | Removes the item from the page. The widget is **not** deleted from Jeedom |
| **Green** arrow | Moves it to another page |

Clicking the **name** of a widget opens its settings. A crossed-out eye marks a disabled widget. When the mouse is over it, you see its `id` and its `widgetId`, useful for the [commands](./actions.md#affichage).

With [several Jeedoms](/docs/documentation/app/multiJeedom#widgets-dun-autre-jeedom-dans-une-page), the widgets of another Jeedom are marked with a cloud. They are edited on their own Jeedom.

### Groups {#groupes}

**Ajouter un groupe** (Add a group) creates a block that unfolds, to sort several items under a title.

<Figures>
  <Figure src="/img/plugin/assistant-group.webp" alt="The settings of a group" width="420px" />
</Figures>

| Setting | Effect |
|---|---|
| **Actif** (Enabled) | Shows or hides the group |
| **Nom** (Name), **Couleur du titre** (Title color) | The title of the group, and its color |
| **Développé par défaut** (Expanded by default) | The group is open when the page is shown. No effect in an [advanced grid](/docs/documentation/app/mise-en-page/grille-avancee#groupes), where a group always stays open |

## Fond d'écran (Background) {#fond-décran}

The picture behind all the pages. It can change depending on the menu shown, the time or a value from Jeedom.

<Figures>
  <Figure src="/img/plugin/assistant-background.webp" alt="The background and its conditions" width="760px" />
</Figures>

**The first true condition, starting from the top, wins.** If none is, the picture at the top is used. The variables and some examples are in [Background](/docs/documentation/app/apparence/fond-ecran).

## Météo (Weather) {#météo}

Choose one of your [Weather](/docs/documentation/widgets/types/weather) widgets: the weather is shown with the [clock of the header bar](/docs/documentation/app/apparence/barre-du-haut#afficher-lhorloge). This widget doesn't need to be on a page. It can also be chosen [in the app](/docs/documentation/app/apparence/barre-du-haut#météo-de-lhorloge).

## Batteries

The picture of each equipment on the [Batteries](/docs/documentation/app/pages/batteries) page of the app.

<Figures>
  <Figure src="/img/plugin/assistant-batteries.webp" alt="The pictures of the batteries depending on conditions" width="760px" />
</Figures>

| Variable | Value |
|---|---|
| `#plugin#` | The id of the plugin of the equipment, for example `'zigbee'` |
| `#battery#` | The battery level, in % |
| `#level#` | The state of the battery: `'good'`, `'warning'` or `'critical'` |

## Writing a condition {#conditions}

The conditions of the assistant all use the same operators:

| | |
|---|---|
| `==` `!=` | equal, different |
| `<` `>` `<=` `>=` | smaller, greater |
| `&&` `\|\|` | and, or |

A text is written between single quotes: `#level# == 'critical'`. The buttons on the right of the field insert a Jeedom command or a variable.
