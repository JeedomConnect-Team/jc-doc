---
title: Scenarios
---

The **Scenarios** page shows all the scenarios of Jeedom, sorted in their groups. You don't need to create a widget for each of them.

<Figures>
  <Figure src="/img/app/pageScenarios.png" alt="The groups of scenarios" width="300px">The groups of scenarios</Figure>
  <Figure src="/img/app/pageScenario.png" alt="The large view of a scenario" width="300px">The large view of a scenario</Figure>
</Figures>

:::info
This page requires the **Accès scénarios** (Access to scenarios) option in the [settings of the equipment](/docs/documentation/plugin/equipment/reglages#acces).
:::

## Using the page {#utiliser-la-page}

- **Opening a group**: tap it. A chip tells how many of its scenarios are running. If there is only one group, it is already open.
- **Launching a scenario**: tap its icon. A check mark confirms that Jeedom received it.
- **Seeing a scenario**: tap the rest of its card. The large view gives its state and its last launch, with a big button to launch it or stop it.
- **Cards or tiles**: the button of the header bar changes the display size.

In [Classic](/docs/documentation/widgets/apparence) style, the groups are panels to unfold and the scenarios look like the classic widgets.

## Disabling a scenario or reading its logs {#désactiver-un-scénario-ou-lire-ses-logs}

Double-tap the scenario to open its [details page](/docs/documentation/app/pages/details) (or use the button at the top right of the large view).

<Figures>
  <Figure src="/img/app/pageScenarioDetails.png" alt="The details page of a scenario" width="300px" />
</Figures>

The **Settings** part contains:

- **Enable**, to enable or disable the scenario (administrator profile). A disabled scenario is grayed and marked as “disabled”;
- **Execution logs**, to open its [log](/docs/documentation/app/pages/logs).

:::tip
To keep a scenario within reach on a page, create a [Scenario](/docs/documentation/widgets/types/scenario) widget. To launch it at a chosen time, use an [automation](/docs/documentation/integration/programmation).
:::
