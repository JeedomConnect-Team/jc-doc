---
title: Replacing commands
description: "Finding the widgets that use a Jeedom command, and replacing an equipment without redoing its widgets."
---

## Knowing which widgets use a command {#utilise-par}

Jeedom shows the JeeConnect widgets in its **Utilisé par** (Used by) lists:

- the advanced configuration of a command;
- the confirmation when an equipment is deleted;
- the graph of links.

A widget is listed there for all the commands, scenarios and equipment it uses, including in the customizations made in the app. The link directly opens the widget.

## Replacing an equipment or a command {#remplacer}

You changed a bulb or a module? No need to redo the widgets.

:::warning
Jeedom's **Remplacer** (Replace) tool (Outils → Remplacer) doesn't change the JeeConnect widgets. Use the plugin's one.
:::

<Steps>

1. Open the page of the plugin, then **Plus d'options → Remplacer des commandes** (More options → Replace commands).
2. Say what replaces what, in one of the three ways below.
3. Click **Aperçu** (Preview): it lists the widgets that will be changed, and reports impossible or doubtful matches.
4. Click **Remplacer** (Replace). The widgets and their customizations are changed for all the equipment, and your devices receive the new configuration.

</Steps>

| To... | Use |
|---|---|
| Replace **a whole equipment** | **Associer leurs commandes** (Match their commands): choose the old one and the new one. The plugin matches their commands two by two. Check them, and complete those that didn't find their equivalent |
| Repair widgets after a **deletion** | **Commandes supprimées utilisées par les widgets** (Deleted commands used by the widgets): choose a replacement for each missing command |
| Replace **a single command** | **Ajouter une commande** (Add a command) |

The plugin matches commands of the same type (info or action) by their logical id, otherwise their name, otherwise their generic type.

To undo it, do the opposite replacement.
