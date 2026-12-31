---
title: Connections and sessions
keywords: ["websocket", "polling", "http", "disconnect", "log out", "sign out"]
---

`Preferences` → **Connections and sessions** shows which Jeedoms the app is connected to, and lets you choose the session shown.

<Figures>
  <Figure src="/img/app/connections.png" alt="Connections and sessions" width="360px" />
</Figures>

## Connected Jeedoms {#jeedom-connectés}

Each Jeedom is shown with the name of its equipment and the state of its connection:

| Dot | State |
|---|---|
| Green | Connected |
| Orange | Connecting |
| Red | Disconnected, or unreachable (the app tries again by itself) |
| Gray | Idle: this Jeedom isn't used by the session shown |

For the Jeedom shown, the state gives the connection mode: `WebSocket`, `SSE` or `Polling` ([see below](#connexion-par-websocket)).

- **Tapping a Jeedom** opens its [information and settings](#détails-dun-jeedom).
- **Add a Jeedom** connects to another Jeedom, or to another equipment of the same Jeedom, without leaving the current one ([details](/docs/documentation/app/multiJeedom#ajouter-un-jeedom)).
- **Device's Jeedom** chooses, with several Jeedoms, the one that receives the position and the information of the device ([the role of each Jeedom](/docs/documentation/app/multiJeedom#le-rôle-de-chaque-jeedom)).
- **To sign in again**: Jeedom found in a [backup](/docs/documentation/app/multiJeedom#sauvegarde-et-restauration), but without usable credentials. Tap it to connect again, or tap the cross to forget it.

## Sessions {#sessions}

A [session](/docs/documentation/app/multiJeedom#les-sessions) is a complete layout (menus, pages, widgets) of the equipment. Tap a session to show it.

- The **pencil** renames it and the **trash can** deletes it. The main session can't be deleted.
- **Add a session** creates an empty one, or a copy of an existing session.
- A **padlock** marks a [protected session](/docs/documentation/app/multiJeedom#sessions-protégées).

Only a Jeedom administrator can add, rename or delete sessions.

## Details of a Jeedom {#détails-dun-jeedom}

### Information about the connection {#informations-sur-la-connexion}

<Figures>
  <Figure src="/img/app/connection1.png" alt="The information about the connection" width="360px" />
</Figures>

The <img src="https://fonts.gstatic.com/s/i/materialicons/qr_code/v12/24px.svg" width="20" zoom="false" /> button downloads the QR code to connect to the equipment on your device. It gives access to your Jeedom: don't share it.

| Row | Content |
|---|---|
| **Jeedom** | Name of the server, set in Jeedom (`Configuration` / `Général` / `Nom de votre Jeedom`, that is Configuration / General / Name of your Jeedom) |
| **Connection Type** | `WebSocket` or `Http` |
| **Address** | Address used at the moment (internal or external) |
| **Equipment** | [Equipment](/docs/documentation/plugin/equipment/add-equipment) the app is connected to |
| **User** | Jeedom user attached to the equipment |

### Connection settings {#paramètres-de-connexion}

<Figures>
  <Figure src="/img/app/connection2.png" alt="The settings of the connection" width="360px" />
</Figures>

For a Jeedom that isn't shown, the page also offers **Show this Jeedom**, but not *Change equipment*.

#### Disconnect {#se-déconnecter}

Disconnects the app from the equipment. If other Jeedoms are connected, the app shows the next one; otherwise it goes back to the connection screen.  
`Erase data` also erases the Jeedom data kept on the device.  
To use another Jeedom, there is no need to disconnect: [add it](/docs/documentation/app/multiJeedom#ajouter-un-jeedom).

#### Change equipment {#changer-déquipement}

Connects the app to another equipment of the same Jeedom, instead of this one. If this equipment is already used by another device, the app offers to detach it.  
To keep both, use [Add a Jeedom](/docs/documentation/app/multiJeedom#ajouter-un-jeedom) instead.

#### Connect with websocket {#connexion-par-websocket}

Uses the websocket to receive the changes of state. The plugin's daemon must be running. When it is off, the app uses an ordinary http connection (SSE), which is fine in most cases.

#### Polling connection {#connexion-par-polling}

Asks Jeedom at regular intervals instead of waiting for its messages. To be turned on if the states don't update in the app. The websocket must be off.
