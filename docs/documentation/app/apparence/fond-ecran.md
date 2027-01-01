---
title: Fond d'écran
description: "Une image ou des couleurs derrière vos pages, qui peuvent changer toutes seules."
keywords: ["image de fond", "wallpaper", "photo en arrière-plan"]
---

`Préférences` → **Fond d'écran** choisit ce qui est affiché derrière toutes les pages.

<Figures>
  <Figure src="/img/app/background.png" alt="Réglages du fond d'écran" width="400px" />
</Figures>

:::info
Ces réglages sont enregistrés dans le plugin, avec la [configuration de l'appareil](/docs/documentation/plugin/equipment/deviceConfig) : vous pouvez aussi les modifier là-bas.
:::

<Options>
<Option name="Fond d'écran">

Le fond habituel, montré en grand. Touchez **Modifier** pour le choisir avec l'outil [Arrière-plan](./arriere-plans.md) : aucun, une image ou des couleurs.

</Option>
<Option name="Fond d'écran sous conditions" id="fond-décran-sous-conditions">

D'autres fonds, affichés quand leur condition est vraie. L'application les teste de haut en bas et garde **le premier dont la condition est vraie**. Si aucun ne convient, elle affiche le fond habituel.

**+** en ajoute un, avec son fond et sa [condition](#écrire-une-condition). Touchez une ligne pour la modifier, déplacez-la avec sa **poignée** pour changer l'ordre, glissez-la sur le côté pour la supprimer.

</Option>
<Option name="Animations de l'arrière-plan" id="animations">

De petites animations pendant les fêtes : des flocons de neige à Noël (du 20 au 31 décembre), des cloches à Pâques (le dimanche et le lundi). Elles sont désactivées par défaut.

</Option>
</Options>

Enregistrez avec la **disquette** de la barre du haut.

Un [menu](../mise-en-page/menus.md) peut aussi avoir son propre fond : sur sa page, il remplace ceux-ci.

## Écrire une condition

Une condition compare une ou plusieurs valeurs : une commande info de Jeedom, ou l'une de ces variables.

| Variable | Valeur |
|---|---|
| `#bottomTabId#` | Numéro du menu du bas affiché |
| `#topTabId#` | Numéro du menu du haut affiché |
| `#roomId#` | Numéro de la pièce affichée dans la page Pièces (`0` pour le premier onglet) |
| `#screenId#` | Numéro de la page affichée, voir ci-dessous |

Le numéro d'un menu s'affiche dans le plugin, quand vous passez la souris sur ce menu.

<details>
<summary>Les numéros des pages (`#screenId#`)</summary>

| Numéro | Page |
|---|---|
| 1 | Page principale (vos menus) |
| 2 | Pièces |
| 3 | Notifications |
| 4 | Scénarios |
| 5 | Préférences |
| 6 | Lanceur d'applications |
| 7 | Batteries |
| 8 | Santé |
| 9 | Plugins |
| 10 | Page de détails d'un widget |
| 11 | Messages |
| 12 | Timeline |

</details>

Quelques exemples :

- `#[Maison][Alarme][Etat]# == 1` : un fond rouge quand l'alarme est active ;
- `#screenId# == 5` : un fond sobre dans les préférences ;
- `#screenId# == 1 && #bottomTabId# == 12` : un fond pour une seule de vos pages.
