---
title: Organiser ses pages
sidebar_label: Vue d'ensemble
pagination_label: Organiser ses pages
description: "Menus, pages, groupes et grilles : comment tout s'emboîte, et ce qui est propre à chaque appareil."
---

Une page se construit de haut en bas : un **menu** ouvre une **page**, qui contient des **éléments**, placés sur une **grille**.

<Figures>
  <Figure src="/img/app/grids/layout.webp" alt="Une page, avec ses menus, un widget et des groupes" width="320px" />
</Figures>

| | Ce que c'est | Pour en savoir plus |
|---|---|---|
| **1. Menu du bas** | Une page principale de l'application | [Les menus](./menus.md) |
| **2. Menu du haut** | Un onglet, pour découper une page chargée | [Les menus](./menus.md#menus-du-haut) |
| **3. Élément** | Un widget, un composant ou un groupe | [Le contenu d'une page](./contenu.md) |
| **4. Groupe** | Un bloc dépliable qui contient d'autres éléments | [Les groupes](./contenu.md#groupes) |

La **grille** décide de la place et de la taille des éléments. Il y en a deux, à choisir page par page :

- la **[grille standard](./grille-standard.md)** range les éléments toute seule, les uns après les autres ;
- la **[grille avancée](./grille-avancee.md)** vous laisse les placer et les redimensionner librement.

<LinkCards>
  <LinkCard to="/docs/documentation/app/mise-en-page/menus" icon="page-layout-footer" title="Les menus">Créer les pages et leurs onglets</LinkCard>
  <LinkCard to="/docs/documentation/app/mise-en-page/contenu" icon="widgets" title="Le contenu d'une page">Ajouter, ranger, déplacer et grouper des éléments</LinkCard>
  <LinkCard to="/docs/documentation/app/mise-en-page/grilles" icon="view-grid-outline" title="Choisir sa grille">Standard ou avancée ?</LinkCard>
  <LinkCard to="/docs/documentation/app/mise-en-page/grille-standard" icon="view-list" title="Grille standard">Cartes, vignettes, nombre par ligne</LinkCard>
  <LinkCard to="/docs/documentation/app/mise-en-page/grille-avancee" icon="resize" title="Grille avancée">Placer et redimensionner chaque élément</LinkCard>
</LinkCards>

## Dans l'application ou dans le plugin ? {#application-ou-plugin}

Les menus et le contenu des pages se modifient **des deux côtés** : c'est la même configuration.

| | Dans l'application | Dans le plugin |
|---|---|---|
| **Où** | Appui long sur un menu, un groupe ou un widget ; ou `Préférences` → `Menus et widgets` | Page de l'équipement → [Configurer l'appareil](/docs/documentation/plugin/equipment/deviceConfig) |
| **Pratique pour** | Une retouche, en voyant le résultat tout de suite | Construire beaucoup de pages, copier un appareil vers un autre |
| **Grille avancée** | ✅ | ❌ Seulement dans l'application |

:::info Un appareil = une mise en page
Chaque équipement a ses propres menus et ses propres pages. Il peut même en avoir plusieurs, et passer de l'une à l'autre : ce sont les [sessions](../multiJeedom.md#les-sessions). Pour partir d'une mise en page existante, utilisez **Copier vers** dans le plugin.
:::
