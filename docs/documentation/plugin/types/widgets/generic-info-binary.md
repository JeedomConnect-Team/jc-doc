---
title: "Générique binaire"
sidebar_label: "Générique binaire"
sidebar_position: 13
description: "Widget générique pour afficher les infos d'une commande binaire"
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetIcon type="generic-info-binary" name="Générique binaire" size={80} />

> Widget générique pour afficher les infos d'une commande binaire

<WidgetShots type="generic-info-binary" name="Générique binaire" />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration

Options communes à tous les widgets (voir [Gestion des widgets](./index.md#gestionWidget)) : **Nom**, **Nom d'affichage**, **Sous-titre**, **Image**, **Images sous conditions**, **Affichage forcé**.

| Option | Type | Obligatoire | Description |
|---|---|:---:|---|
| **Statut** | Commande info binaire | Oui | Etat de la commande |
| **Texte 0** | Texte |  | Texte affiché lorsque la valeur est 0 |
| **Texte 1** | Texte |  | Texte affiché lorsque la valeur est 1 |
| **Widgets supplémentaires** | Liste de widgets |  | Widgets supplémentaires affichés dans la vue détails |
| **Masquer l'appareil** | Case à cocher |  | [Android 11+] Ne pas remonter ce widget dans les appareils contrôlés par Android |

## Variables pour textes dynamiques

Utilisables dans le nom, le sous-titre et les conditions (voir [Textes dynamiques](./index.md#textes-dynamiques)).

| Variable | Description |
|---|---|
| `#room#` | Pièce |
| `#value#` | Valeur de la commande de statut |

<!-- AUTO:CONFIG:END -->
