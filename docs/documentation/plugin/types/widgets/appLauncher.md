---
title: "Lanceur d'application"
sidebar_label: "Lanceur d'application"
sidebar_position: 34
description: "Permet de lancer une application. !! Uniquement compatible Android !!"
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetIcon type="appLauncher" name="Lanceur d'application" size={80} />

> Permet de lancer une application. !! Uniquement compatible Android !!

<WidgetShots type="appLauncher" name="Lanceur d'application" />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration

Options communes à tous les widgets (voir [Gestion des widgets](./index.md#gestionWidget)) : **Nom**, **Nom d'affichage**, **Sous-titre**, **Image**, **Images sous conditions**, **Affichage forcé**.

| Option | Type | Obligatoire | Description |
|---|---|:---:|---|
| **Nom du package** | Texte | Oui | Nom du package Android de l'application (visible avec l'app Package Name Viewer 2.0) |
| **Widgets supplémentaires** | Liste de widgets |  | Widgets supplémentaires affichés dans la vue détails |

## Variables pour textes dynamiques

Utilisables dans le nom, le sous-titre et les conditions (voir [Textes dynamiques](./index.md#textes-dynamiques)).

| Variable | Description |
|---|---|
| `#room#` | Pièce |

<!-- AUTO:CONFIG:END -->
