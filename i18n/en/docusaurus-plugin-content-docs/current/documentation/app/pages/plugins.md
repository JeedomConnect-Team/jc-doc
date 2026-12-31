---
title: Plugins
---

The **Plugins** page lists the plugins installed in Jeedom, with those to update first.

<Figures>
  <Figure src="/img/app/pagePlugins.png" alt="The Plugins page" width="300px">The Plugins page</Figure>
  <Figure src="/img/app/pagePlugin.png" alt="The details of a plugin" width="300px">The details of a plugin</Figure>
</Figures>

## The summary {#le-résumé}

The card at the top tells how many updates are available and how many plugins are installed. Tap `updates`, `in beta` or `disabled` to only show these plugins.

## Updating {#mettre-à-jour}

The updates are reserved for administrators.

- **A single plugin**: tap the download button of its card, then slide the slider.
- **All the plugins**: tap **Update all** in the card at the top, then slide the slider. The button appears when there are at least two plugins to update.

An update can take several minutes. You can leave the page in the meantime: the card of the plugin shows “Updating...” until the end.

If an update fails, the plugin is shown in red. Tap it to read the reason given by Jeedom.

:::caution To be done from Jeedom
The update of Jeedom itself (**Jeedom Core**) and that of the plugins whose updates are blocked are mentioned here, but must be done from Jeedom's interface.
:::

## The details of a plugin {#le-détail-dun-plugin}

Tap a plugin to see:

- its installed version and the available version;
- its type (stable, beta...) and its state;
- buttons to its **documentation**, its **changelog** and its [logs](/docs/documentation/app/pages/logs).
