---
title: Les widgets
sidebar_label: Vue d'ensemble
pagination_label: Les widgets
description: "Ce qu'est un widget, où le créer, et par où commencer."
---

import MovedAnchors from '@site/src/components/Widgets/MovedAnchors';

<MovedAnchors to={{
  gestionWidget: 'reglages',
  'textes-dynamiques': 'textes-dynamiques',
  momentjs: 'textes-dynamiques#fonctions',
  'utilise-par': 'commandes-jeedom#utilise-par',
  remplacer: 'commandes-jeedom#remplacer',
}} />

Un **widget** représente quelque chose de votre maison : une lampe, un volet, une température, un scénario, une caméra... Il montre son état et permet de le commander.

Les widgets sont enregistrés dans le plugin et affichés par l'application. Vous pouvez les créer et les régler **des deux côtés** : c'est la même liste.

<LinkCards>
  <LinkCard to="/docs/documentation/widgets/catalogue" icon="view-grid" title="Catalogue">Tous les types, avec leurs captures et leurs réglages</LinkCard>
  <LinkCard to="/docs/documentation/widgets/creer" icon="plus-circle" title="Créer un widget">À la main, en copiant un autre, ou automatiquement</LinkCard>
  <LinkCard to="/docs/documentation/widgets/utiliser" icon="gesture-tap" title="Utiliser les widgets">Toucher, glisser, appui long, grande vue</LinkCard>
  <LinkCard to="/docs/documentation/widgets/apparence" icon="palette" title="Changer l'apparence">Style Dynamique ou Classique, couleurs, personnalisation</LinkCard>
  <LinkCard to="/docs/documentation/widgets/reglages" icon="tune-variant" title="Réglages communs">Nom, image, condition d'affichage, confirmation...</LinkCard>
  <LinkCard to="/docs/documentation/widgets/textes-dynamiques" icon="code-braces" title="Textes dynamiques">Afficher des valeurs de Jeedom dans un nom ou un sous-titre</LinkCard>
  <LinkCard to="/docs/documentation/widgets/composants" icon="puzzle" title="Composants">Des éléments bruts pour dessiner vos propres pages</LinkCard>
  <LinkCard to="/docs/documentation/widgets/commandes-jeedom" icon="swap-horizontal" title="Remplacer des commandes">Changer un équipement Jeedom sans refaire ses widgets</LinkCard>
</LinkCards>

## Du widget à l'écran

<Steps>

1. **Créez le widget** et choisissez ses commandes Jeedom. Il rejoint la liste commune à tous vos appareils.
2. **Ajoutez-le à une page** d'un ou de plusieurs appareils. Tant qu'il n'est sur aucune page, il n'est pas affiché.
3. **Personnalisez-le** si vous le souhaitez, sur chaque appareil.

</Steps>

Ce que vous changez ne concerne donc pas toujours tous vos appareils :

| Vous voulez... | Où | Qui est concerné |
|---|---|---|
| Changer le nom, l'image ou les commandes d'un widget | `Editer ce widget` dans l'application, ou la page du plugin | **Tous** les appareils qui l'utilisent |
| Changer ses couleurs, ses tailles, ce qu'il montre | `Personnaliser ce widget` dans l'application | **Cet appareil** seulement |
| L'ajouter à une page ou l'en retirer | Le menu de la page dans l'application, ou **Configurer l'appareil** dans le plugin | **Cet appareil** seulement |
| Le supprimer | La liste des widgets, dans l'application ou le plugin | **Tous** les appareils qui l'utilisent |

## Les affichages d'un widget {#affichages}

Le même widget peut prendre plusieurs formes sur une page.

<Figures>
  <Figure src="/img/widgets/displays/vignette.webp" alt="Une lampe en vignette" width="139px">**Vignette**</Figure>
  <Figure src="/img/widgets/displays/card.webp" alt="Une lampe en carte" width="385px">**Carte**</Figure>
</Figures>

<Figures>
  <Figure src="/img/widgets/displays/big.webp" alt="Un thermostat en grand widget" width="292px">**Grand widget**</Figure>
  <Figure src="/img/widgets/displays/wide.webp" alt="Le widget Énergie en pleine largeur" width="532px">**Pleine largeur**</Figure>
</Figures>

- **Vignette** et **Carte** : la version compacte, et celle qui montre plus de détails. Un bouton de la barre du haut passe toute la page de l'une à l'autre.
- **Grand widget** (toutes les commandes sur la page) et **Pleine largeur** (une carte sur toute la ligne) se choisissent widget par widget, avec le réglage [Affichage forcé](./reglages.md#affichage-force).
- **Combien par ligne ?** Voir la [grille standard](/docs/documentation/app/mise-en-page/grille-standard#nombre-par-ligne).
- Avec la [grille avancée](/docs/documentation/app/mise-en-page/grille-avancee), vous donnez à chaque widget la taille et la place que vous voulez.

Deux autres vues s'ouvrent en touchant le widget :

- la **[grande vue](./utiliser.md#grande-vue)**, par-dessus la page, avec toutes les commandes (style Dynamique) ;
- la **[page de détails](/docs/documentation/app/pages/details)**, avec les informations, l'historique et les widgets liés.

## Widget, composant ou groupe ?

Une page peut contenir trois sortes d'éléments :

| | À quoi ça sert |
|---|---|
| **Widget** | Un appareil ou une fonction, déjà mis en forme : icône, nom, état, commandes, page de détails |
| **[Composant](./composants.md)** | Un élément brut : un texte, une image, un bouton... À vous de le placer et de l'habiller |
| **Groupe** | Un bloc dépliable qui en contient d'autres, à créer dans [le contenu d'une page](/docs/documentation/app/mise-en-page/contenu) |

:::note
Ne confondez pas le **groupe** d'une page, qui range des éléments, et les widgets de groupe comme [Groupe lumières](./types/group-light.md), qui commandent plusieurs appareils ensemble.
:::
