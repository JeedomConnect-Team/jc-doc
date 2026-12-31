---
title: Security
keywords: ["password", "PIN code", "fingerprint", "Face ID", "biometrics", "lock the app"]
---

<Figures>
  <Figure src="/img/app/prefSecurity.png" alt="The Security card" width="360px" />
</Figures>

These settings protect the app on this device. To protect a particular command (confirmation, password, fingerprint), use the options of the command in the configuration of the widget.

## Authentication methods {#méthodes-dauthentification}

The `Startup authentication`, `Secure preferences` and `Secure web interface` settings offer the same choices:

- **None**;
- **Biometric authentication**: fingerprint or face registered on the device, with its unlock code as a fallback. Grayed if no biometrics are available;
- **Password**: the password of the equipment, set in the [settings of the equipment](/docs/documentation/plugin/equipment/reglages#utilisateur) in the plugin. Grayed if it isn't set.

## Startup authentication {#authentification-au-démarrage}

Asks for an authentication when the app opens, and each time it comes back to the foreground once the [security delay](#délai-de-sécurisation) has passed. The row is grayed as long as the app isn't connected to Jeedom.

## Cancel security if authenticated {#annuler-sécurité-si-authentifié}

Once the startup authentication has succeeded, the commands protected by a fingerprint or a password run without asking for it again.  
The **confirmations** are still asked for. The option has no effect without a startup authentication.

## Secure preferences {#sécuriser-préférences}

Asks for an authentication to open the Preferences from the main menu.

## Secure web interface {#sécuriser-interface-web}

Asks for an authentication to open Jeedom's web interface from the main menu.

## Security delay {#délai-de-sécurisation}

Time, in **seconds**, during which an authentication remains valid:

- for the startup authentication and the [protected sessions](#sessions-protégées), the time spent in the background before it is asked for again;
- for the preferences and the web interface, the time since the last authentication.

With `0` (by default), the authentication is asked for every time.

## Protected sessions {#sessions-protégées}

Chooses the sessions that ask for an authentication to be opened. The row only appears if there are several sessions or several Jeedoms. See [Protected sessions](/docs/documentation/app/multiJeedom#sessions-protégées).

## Lock interface {#verrouiller-interface}

Turns off the long press on the menus, the groups and the widgets: they can no longer be edited, moved or removed by mistake. The widgets can still be used.  
The management screens of the Preferences remain accessible: to block them too, turn on `Secure preferences`.
