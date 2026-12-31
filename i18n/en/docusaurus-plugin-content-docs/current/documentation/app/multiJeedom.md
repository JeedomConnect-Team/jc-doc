---
title: Sessions and several Jeedoms
keywords: ["several Jeedoms", "multiple Jeedoms", "several users", "children", "switch Jeedom"]
---

JeeConnect can:

- show **several layouts** (*sessions*) on the same phone, and switch from one to another in two taps: a session for every day, one for the holidays, a simpler one to lend to the children...
- connect to **several Jeedoms**: the house, the cottage, the office, a test Jeedom...
- **mix the widgets of several Jeedoms** on the same page: the boiler of the cottage next to the lights of the house.

:::info Requirements
- Plugin and app in version **1.31.0** or newer: update both.
- Creating, renaming or deleting a session is reserved for the **Jeedom administrators** (the user of the equipment must have the administrator profile).
:::

## The concepts {#les-notions}

![A phone linked to two Jeedoms, with their equipment and their sessions](/img/multiJeedom/concepts.svg)

| Concept | What it is |
|---|---|
| **Jeedom** | A Jeedom server: the house, the cottage... |
| **Equipment** | The JeeConnect equipment created in the plugin for your phone. One equipment = one device: on each Jeedom where you connect the phone, it has its own equipment. |
| **Session** | A layout of the equipment: bottom and top menus, pages, widgets placed on them, customizations. Each equipment has at least its **main session** (“Principale” by default) and can have others. |

The phone shows **one Jeedom and one of its sessions at a time**. The widgets themselves (their name, their commands, their options) are defined once in the plugin: a session only places them on its pages. So the same widget can appear in several sessions, and editing it changes it everywhere.

:::tip Example
Paul has a “Paul's phone” equipment on the Jeedom of the house, with three sessions:

- **Main**, for every day;
- **Holidays**, with the alarm, the cameras and the presence simulation on the first page;
- **Children**, reduced to a few lights and shutters, to lend his phone.

He also has an equipment on the Jeedom of the cottage, and added the widget of the cottage's boiler to his Main session.
:::

## Sessions {#les-sessions}

### Creating, renaming, deleting a session {#créer-renommer-supprimer-une-session}

**In the plugin**: page of the equipment, *Paramètres* (Settings) part, **Sessions** row:

- the drop-down list chooses the session on which the following buttons act (see [Configuring a session](#configurer-une-session));
- each session is followed there by its number of widgets, as in the app's session picker and in `Preferences` → `Connections and sessions`;
- the **+** button adds a session: **empty**, or a **copy** of an existing session (menus, widgets and customizations);
- the **pencil** renames it;
- the **trash can** deletes it (the main session can't be deleted);
- with several sessions, the text « Affichée dans l'application » (Shown in the app) tells which one the phone is showing at the moment;
- the **Afficher** (Show) button, with a phone, makes the device show the chosen session, without touching it: see [Changing sessions from the plugin](#changer-de-session-depuis-le-plugin).

**In the app**: `Preferences` → `Connections and sessions`, **Sessions** card:

- **Add a session**: a name, then the content, *Empty* or *Copy of “...”*;
- the pencil renames the session, the trash can deletes it.

:::caution Deleting a session
Its menus, its layout and its customizations are deleted for good. The widgets themselves remain in the plugin. If it was the session shown, the app shows the main session.
:::

### Configuring a session {#configurer-une-session}

In the plugin, first choose the session in the **Sessions** list. The buttons of the page of the equipment then act on it:

- **Assistant**: the menus, pages and widgets of this session ([details of the assistant](/docs/documentation/plugin/equipment/deviceConfig)). Its title recalls the session: “Equipment > session”.
- **Exporter** (Export): the configuration file of this session.
- **Importer** (Import): asks in which session to import, an existing one or a new one.
- **Copier vers** (Copy to): copies the whole session to other equipment. It replaces, after confirmation, their session with the same name (ignoring upper case and spaces), or creates a new session with this name. The *Inclure les perso* (Include the customizations) option also copies the customizations.

In the app, everything you change (menus, pages, customizations, grids) concerns the session shown.

### Changing sessions {#changer-de-session}

The **session picker** lists the sessions of each connected Jeedom. It opens:

- from the **menu** (icon at the top left): with several sessions, the “Connected on” row shows the name of the session and opens the picker;
- from the **Sessions** button of the header bar, to be checked in `Preferences` → [Header bar buttons](/docs/documentation/app/apparence/barre-du-haut#boutons-de-la-barre-du-haut) (it only appears if there is a choice);
- from `Preferences` → `Connections and sessions`, by tapping a session.

After the change, the app goes back to the first page of the chosen session.

#### Changing sessions from the plugin {#changer-de-session-depuis-le-plugin}

On the page of the equipment, choose the session in the **Sessions** list, then click **Afficher** (Show). The button only appears if the equipment has several sessions and the chosen session isn't already shown.

- App open: it switches to this session within a few seconds, goes back to its first page and says so with a message: “Session “...” shown from Jeedom”.
- App closed or in the background: it will open on this session.
- A [protected session](#sessions-protégées) stays locked: the app asks to unlock it.
- A [startup session](#session-au-démarrage) chosen in the app still has priority the next time it starts.

To change sessions automatically (for example a tablet that switches to the “Night” session in the evening), use the **Session** action command of the equipment in a scenario. The **Session affichée** (Session shown) info command gives the name of the session shown. See [Info commands](/docs/documentation/plugin/equipment/commands).

### What changes with the session {#ce-qui-change-avec-la-session}

| Specific to each session | Common to all the sessions of the equipment |
|---|---|
| Bottom and top menus, pages | The widgets themselves (defined in the plugin) |
| Place of the widgets on the pages and in the groups | The commands of the equipment |
| Customizations of the widgets | The notifications |
| Layout of the [advanced grids](./mise-en-page/grille-avancee.md) (saved on the phone) | The geolocation and the zones |
| | The password of the equipment |

:::note
- **Android Auto, CarPlay and the Android device controls** always use the main session.
- The **Android shortcuts** to a page or a widget, and the setting of the default page, don't depend on the session yet.
:::

### Startup session {#session-au-démarrage}

`Preferences` → `Behaviour` → **Startup session**:

- **Last shown** (by default): the app opens on the last session shown;
- or a given session, of any connected Jeedom.

The setting only appears if there is a choice (several sessions or several Jeedoms).

### Protected sessions {#sessions-protégées}

`Preferences` → `Security` → **Protected sessions**: check the sessions that must ask for an authentication to be opened. It is the fingerprint, the face or the code of the phone when it has one, otherwise the **password of the equipment** on that Jeedom (set in the plugin). A session whose Jeedom has neither of them can't be protected.

- A protected session stays unlocked until the app is closed, or until it comes back after more than the *Security delay* in the background.
- If the app opens on a locked session, a screen offers **Unlock** or **Change session**.
- Changing the list of protected sessions also asks for an authentication.

:::caution Limits
- The protection is specific to the phone: it isn't saved in the plugin.
- It protects the opening of the session in the app, not the notifications, Android shortcuts, quick settings tiles or the display in the car that would come from this session.
:::

## Several Jeedoms {#multi-jeedom}

### Adding a Jeedom {#ajouter-un-jeedom}

First create, in the plugin of the new Jeedom, an [equipment](/docs/documentation/plugin/equipment/add-equipment) for your phone.

Then in the app: `Preferences` → `Connections and sessions` → **Add a Jeedom** (or from the session picker). The connection screen opens and offers:

- **Scan the QR code** of the equipment (shown on its page in the plugin), the easiest way: nothing to type. **QR code from a picture** reads a QR code saved in your photos;
- **Type the address**: address of Jeedom (the one in your browser), then user name and password, the two-factor authentication code if it is turned on, and finally the choice of the equipment;
- **Another equipment of “...”**, for an administrator of a Jeedom already connected: the list of its equipment, without typing anything (same address, same user).

**Cancel**, or the back button of the phone, takes you back where you were, on the Jeedom shown before.

:::note Choosing the equipment
- An equipment already connected on this phone is grayed.
- An equipment attached to another device is grayed for a simple user. For an administrator, it is detached from that device when connecting.
- An equipment already connected that you scan with its QR code is simply shown.
:::

### One Jeedom shown at a time {#un-jeedom-affiché-à-la-fois}

The app shows one Jeedom, and one of its sessions. Choosing a session of another Jeedom in the picker shows that other Jeedom. Each Jeedom keeps its own data on the phone (configuration, last values, settings that concern it): switching from one to another is quick and loses nothing.

### The role of each Jeedom {#le-rôle-de-chaque-jeedom}

The Jeedom shown changes when you decide it. Other features remain tied to a Jeedom chosen once and for all:

| Role | What it receives | Where to choose it |
|---|---|---|
| **Jeedom shown** | What you see and touch in the app | Session picker |
| **Device's Jeedom** | The position and the [geolocation](/docs/documentation/integration/geoloc) zones, the information of the phone (battery, network...), the step count, the text messages ([service](/docs/documentation/integration/service)) | `Preferences` → `Connections and sessions` → **Device's Jeedom**. By default, the first Jeedom connected. |
| **Car Jeedom** | The favorites shown in [Android Auto and CarPlay](/docs/documentation/integration/car) | `Preferences` → `Car` → **Car Jeedom**. By default, the device's Jeedom. |

The other features follow each Jeedom:

- **Notifications**: each Jeedom sends its own. A reply or an action goes to the Jeedom that sent the notification. A notification that opens a page first shows its Jeedom.
- **Quick settings tiles** (Android): each tile keeps the Jeedom shown at the time it was configured.
- **Device controls** (Android): they list the widgets of all the connected Jeedoms.
- **Android shortcuts**: each one keeps the Jeedom shown at the time it was created.

:::note Cars with Android built in
The app installed in the car (Android Automotive) connects by itself, to a single Jeedom: these settings don't concern it.
:::

### Disconnecting from a Jeedom {#se-déconnecter-dun-jeedom}

- **A Jeedom that isn't shown**: `Preferences` → `Connections and sessions` → tap this Jeedom → **Disconnect**. The Jeedom shown doesn't change.
- **The Jeedom shown**: `Preferences` → `Connections and sessions` → tap this Jeedom → **Disconnect**. The app shows the next Jeedom. Was it the last one? Back to the connection screen.

The data of this Jeedom on the phone is deleted. Its equipment remains in the plugin: detach it from the plugin if another device has to use it. If it was the device's Jeedom, the Jeedom shown takes this role.

## Widgets of another Jeedom on a page {#widgets-dun-autre-jeedom-dans-une-page}

A session can contain widgets of another Jeedom connected on the phone, mixed with its own.

![A session of the House Jeedom that contains the Boiler widget of the Cottage Jeedom](/img/multiJeedom/mixedSession.svg)

The session only contains a **reference** to the widget: the widget and its commands stay on their Jeedom. As long as the app is open, the phone keeps a connection with each Jeedom used by the session shown, in addition to that of the Jeedom shown. The states are updated in real time, and the commands go directly to the right Jeedom.

### Adding a widget of another Jeedom {#ajouter-un-widget-dun-autre-jeedom}

1. In the app, open [the content of the page](./mise-en-page/contenu.md#ajouter) or of the group, then tap **Widgets**.
2. At the top of the list, choose the **Jeedom**: “This Jeedom” or another connected Jeedom.
3. Check the widgets you want and confirm, then save with the floppy disk.

This Jeedom must be reachable at that moment. For a user who isn't an administrator, the list offers the widgets of the last layout of this Jeedom seen on this phone.

In the plugin's assistant, these widgets appear as a block **« Widget de ... »** (Widget from ...): you can move it or delete it, not edit it. To edit the widget itself, do it on its own Jeedom.

### When a Jeedom can't be reached {#quand-un-jeedom-est-injoignable}

Each Jeedom is reached separately: a Jeedom that can't be reached never blocks the others.

- Its widgets keep their last state, grayed, with a small crossed-out cloud.
- Their commands fail with “... can't be reached”.
- The “offline” bar only concerns the Jeedom shown.

At each change of network (Wi-Fi, mobile data), the app checks which address of each Jeedom to use, local or external.

## Conditions on the commands of another Jeedom {#conditions-sur-les-commandes-dun-autre-jeedom}

The conditions of the app can also test a command of another connected Jeedom:

- visibility of the widgets, menus and sections;
- badges (visibility and colors);
- conditional backgrounds of the app.

In the editor of the condition, the **Command** button first asks for the Jeedom, then the object, the equipment and the command. The command is then shown as `#Cottage:[Object][Equipment][Command]#`. A command without the name of a Jeedom, `#[Object][Equipment][Command]#`, is that of the Jeedom of the widget.

:::note
- These conditions are created in the app, not in the plugin.
- The state pictures, the backgrounds of widgets and the text formats only read the commands of the widget.
- As long as this Jeedom has never been reached, the condition is false. If it becomes unreachable, the last known value is kept.
:::

## Preferences → Connections and sessions {#préférences--connexions-et-sessions}

This screen sums up and manages the Jeedoms and the sessions of the phone.

**Connected Jeedoms card**: each Jeedom with its state.

| Dot | State |
|---|---|
| Green | Connected (Jeedom shown), or connected for the widgets of the session shown (other Jeedom) |
| Orange | Connecting |
| Red | Unreachable, trying again, or disconnected |
| Gray | Idle: Jeedom not used by the session shown |

With several Jeedoms, each row also gives its role: *Shown*, *Device's Jeedom*, *Car Jeedom*. Tapping a Jeedom opens its details:

- **Jeedom shown**: the [connection](/docs/documentation/app/preferences/connectionData/connection) page (address, type of connection, QR code, change equipment, disconnect...);
- **other Jeedom**: its information, **Show this Jeedom**, its *websocket* / *polling* settings and **Disconnect**.

Below: the Jeedoms **To sign in again** after a restoration (see below), **Add a Jeedom** and **Device's Jeedom**.

**Sessions card**: the sessions of each Jeedom. The radio button marks the session shown, and labels specify *Main session*, *Shown*, *Last shown* (other Jeedom), *At startup*. A padlock marks the protected sessions. For an administrator: add, rename, delete.

:::tip Type of connection changed in the plugin
If you turn the websocket or the polling of an equipment on or off in the plugin, the app notices it by itself within about a minute and connects again with the right type.
:::

## Backup and restore {#sauvegarde-et-restauration}

The backup of the app's preferences (`Preferences` → `Backup and restore` card → `Backup`) also contains the **list of the connected Jeedoms**, with their connection credentials, their own settings and the layouts of their grids. When restoring on a new phone, these Jeedoms are connected again at once.

:::caution Keep this file to yourself
It contains the API key of each equipment, which gives access to that Jeedom.
:::

- A Jeedom whose API key has been regenerated since the backup is refused by the plugin: disconnect from this Jeedom, then add it again.
- A Jeedom without usable credentials appears in **To sign in again** (session picker and `Connections and sessions`): a tap opens the connection screen with its address already typed, the cross forgets it.
- The sessions themselves (menus, widgets, customizations) are in the plugin: they are backed up with Jeedom, not with the phone.

## Current limits {#limites-actuelles}

- The Android shortcuts to a page or a widget and the default page don't depend on the session yet.
- The protected sessions don't protect the notifications, shortcuts, tiles or the display in the car.
- A widget of another Jeedom can only be added from the app, and can't have customizations specific to this page.
- The screens opened from a widget of another Jeedom (details, history...) don't tell when this Jeedom can't be reached, and a command sent in the meantime isn't put on hold.
- The *Notifications in the car* card (`Preferences` → `Car`) changes the notifications of the Jeedom shown.
- A geolocation zone changed on the device's Jeedom while another Jeedom is shown is only taken into account the next time it is shown.
