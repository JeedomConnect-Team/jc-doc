---
title: Data management
description: "Reloading the configuration and the data of Jeedom, managing your pictures, clearing the cache."
---

The app keeps a copy of what it receives from Jeedom, to open faster. `Preferences` → **Data management** lets you update it or erase it.

<Figures>
  <Figure src="/img/app/dataManagement.png" alt="Data management" width="360px" />
</Figures>

:::tip A change made in Jeedom doesn't appear?
- A menu, a page or a widget: **Reload configuration**.
- An object, an equipment, a command or a scenario: **Reload data**.
:::

<Options>
<Option name="Reload configuration">

Reads again the menus, the pages and the widgets of the [equipment](/docs/documentation/plugin/equipment/deviceConfig). Tapping the logo, at the top of the main menu, does the same thing.

</Option>
<Option name="Reload data">

Reads again the list of Jeedom's objects, equipment, commands and scenarios.

</Option>
<Option name="Auto reload">

Reloads the data every X days, weeks or months, or never. It is done when the app opens, when the time has elapsed.

</Option>
<Option name="Pictures management">

Your own pictures, those you choose for the widgets, the menus and the backgrounds. **+** adds one from your device, the trash can deletes those you select.

</Option>
<Option name="Clear cache">

Erases the temporary files, including the copy of your pictures. Your settings are kept, and the pictures are downloaded again when needed.

</Option>
<Option name="System settings">

Opens the page of JeeConnect in the settings of the device: permissions, notifications, battery...

</Option>
</Options>
