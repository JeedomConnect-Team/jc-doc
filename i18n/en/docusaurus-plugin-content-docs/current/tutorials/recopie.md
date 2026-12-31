---
id: recopie
title: Copying your settings to another device
description: "Getting the same menus, the same widgets and the same grid layout on several devices."
---

You have set up a phone, and you want the same thing on the others. Everything can be copied, but not in the same place:

| To copy | How |
|---|---|
| Menus, pages, widgets and their customizations | The plugin's [**Copier vers**](#copier) (Copy to) button |
| Place and size of the widgets of an [advanced grid](/docs/documentation/app/mise-en-page/grille-avancee) | [A scenario](#grilles), between screens of the **same size** |
| Theme, look and other preferences | To be done again on each device |

To **replace** a device with another one, don't copy anything: [keep the same equipment](/docs/documentation/plugin/equipment/add-equipment#changer) and use a [backup of the app](/docs/documentation/app/preferences/backup).

## Copying the menus and the widgets {#copier}

<Steps>

1. In the plugin, open the equipment used as the **model**.
2. On the **Configuration de l'équipement** (Configuration of the equipment) row, click **Copier vers** (Copy to).
3. Check the equipment to fill.
4. **Inclure les perso** (Include the customizations): leave **Oui** (Yes) to also copy the customizations of the widgets.
5. Confirm.

</Steps>

<Figures>
  <Figure src="/img/plugin/equipment-copy.webp" alt="The Copier vers window, with the list of the equipment" width="420px" />
</Figures>

If the chosen equipment already has a session with the same name, it is **replaced** after you agree; otherwise, a session is added. With the [standard grid](/docs/documentation/app/mise-en-page/grille-standard), that's it: the widgets arrange themselves on each screen.

## Copying the layout of the advanced grids {#grilles}

The layout of an advanced grid is specific to each screen: on a smaller screen, the widgets wouldn't fit. So the plugin doesn't copy it. Between **identical** devices, you can do it with a scenario.

:::warning Only if the screens have the same size
This method isn't meant for different screens, and there is **no support** in that case.
:::

### 1. On the model device {#modele}

In the app, open `Preferences` → **Backup and restore** → **Backup**, leaving **Grid layouts** checked.

The scenario reads the **last** backup of this device: so it must contain the grids.

### 2. In Jeedom {#scenario}

<Steps>

1. First [**copy**](#copier) the model equipment to the others, even if you had already done it: the pages must be the same.
2. Write down the **API key** of each equipment, shown on [its page](/docs/documentation/plugin/equipment/reglages#informations).
3. Create a scenario, add a **code block** to it, and paste the text below into it.
4. Replace the keys with yours. For several equipment to fill, separate their keys with a comma, without a space.
5. Save, then run the scenario once.

</Steps>

```php
require_once dirname(__FILE__) . '/../../plugins/JeedomConnect/core/class/JeedomConnect.class.php';

$model = 'api_key_of_the_model';                         // to be changed
$targets = 'api_key_of_device_2,api_key_of_device_3';    // to be changed

JeedomConnectUtils::copyGridLayout($model, $targets);
```

The `JeedomConnect` log of the plugin (at **Info** level at least) says `SUCCESS` for each equipment filled.

### 3. On the other devices {#restaurer}

In the app, open `Preferences` → **Backup and restore** → **Restore and edit backups**. Choose the backup whose name starts with `GridLayout`, then **Restore**: only the layout of the grids changes.

### If it doesn't work {#problemes}

| Problem | Cause |
|---|---|
| No `GridLayout` backup | Look at the `JeedomConnect` log: `No backup found` = no backup on the model; `no "gridLayout" property` = the last one doesn't contain the grids; `does not match` = an API key is wrong |
| Some widgets overlap or change places | The screens don't have the same size: [reset the grids](/docs/documentation/app/mise-en-page/grille-avancee#réinitialiser) |
