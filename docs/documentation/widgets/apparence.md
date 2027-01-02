---
title: Apparence des widgets
description: "Choisir entre les styles Dynamique et Classique, changer les couleurs, et personnaliser un widget sur un appareil."
keywords: ["changer la couleur", "couleur des widgets", "style", "Dynamique", "Classique", "personnaliser un widget"]
---

## Deux styles au choix

<Figures>
  <Figure src="/img/app/widgetStyleDynamic.png" alt="Des widgets en style Dynamique" width="290px">**Dynamique**</Figure>
  <Figure src="/img/app/widgetStyleClassic.png" alt="Les mêmes widgets en style Classique" width="290px">**Classique**</Figure>
</Figures>

- **Dynamique** : la couleur et le remplissage montrent l'état de l'appareil, et vous le commandez en [glissant le doigt](./utiliser.md) dessus. C'est le style par défaut depuis la version 2.0.0.
- **Classique** : l'affichage historique de JeeConnect.

Le style se choisit dans **Préférences → Thème et interface → Apparence des widgets**. Il s'applique tout de suite, et seulement à cet appareil. Vos widgets, vos menus et vos personnalisations sont conservés : vous pouvez changer d'avis à tout moment.

<Figures>
  <Figure src="/img/app/widgetStyle1.png" alt="Réglage de l'apparence des widgets" width="380px" />
</Figures>

**Aperçu avec vos widgets** montre quelques-uns de vos widgets dans les deux styles. Ils ne réagissent pas au toucher : aucune commande n'est envoyée.

## Couleurs {#couleurs}

En style Dynamique, un widget prend la couleur de sa famille quand l'appareil est actif (allumé, ouvert, armé...) et reste neutre sinon. Vous pouvez changer ces couleurs à trois niveaux :

<Steps>

1. **Toutes à la fois**, avec une palette : `Défaut`, `Douce` (couleurs atténuées) ou `Monochrome` (la couleur principale du thème partout, sauf les alertes, qui restent rouges).
2. **Une famille**, comme l'éclairage ou les ouvrants : touchez sa ligne. Un bouton permet ensuite de revenir à la couleur de la palette.
3. **Un seul widget** : appui long → **Personnaliser ce widget** → **Général** → **Couleur**.

</Steps>

<Figures>
  <Figure src="/img/app/widgetStyleColors.png" alt="Réglage des couleurs par famille" width="380px">Dans Apparence des widgets, la carte Couleurs</Figure>
</Figures>

La couleur d'un widget passe avant celle de sa famille.

:::caution
Choisir une palette efface les couleurs changées famille par famille.
:::

:::note Quelques widgets gardent leurs couleurs
Une lampe de couleur garde la couleur de la lampe, et une alarme déclenchée reste rouge. [Tarif Tempo](./types/tempo.md) et [Qualité de l'air](./types/air-quality.md) gardent les couleurs du tarif et des niveaux.
:::

## Personnaliser un widget {#personnaliser}

Appui long sur un widget (clic droit sur un ordinateur) → **Personnaliser ce widget**. Vous pouvez aussi toucher la **palette** à côté de son nom, dans la [liste des éléments](/docs/documentation/app/mise-en-page/contenu#listes) d'une page.

Ces réglages ne valent que **sur cet appareil** et passent avant ceux du widget. Un aperçu montre le résultat au fur et à mesure.

| Onglet | Ce que vous réglez |
|---|---|
| **Général** | Nom, image, couleur, fond, [pastille](/docs/documentation/app/mise-en-page/menus#pastille), action au toucher, condition d'affichage... |
| **Carte**, **Vignette**, **Grand widget** | Pour chaque [affichage](./index.md#affichages) : tailles et couleurs des textes et de l'icône, éléments à masquer |
| **Résumé** | L'apparence du widget dans un [Résumé](./types/widgets-summary.md) |
| **Historique** | L'apparence de sa courbe |

Le menu de la page permet de tout remettre à zéro avec **Réinitialiser**, ou de copier ces réglages vers d'autres widgets avec **Partager les paramètres**.

### Personnaliser un composant {#composants}

Un [composant](./composants.md) se personnalise de la même façon : **Personnaliser ce composant**, ou la palette. Vous retrouvez ses réglages d'apparence (texte, couleurs, tailles...), son fond, sa pastille et sa condition d'affichage. Ce qu'il fait, ses commandes et ses actions, reste le même sur tous vos appareils.

### Masquer des éléments {#masquer}

Dans **Carte** et **Grand widget**, **Eléments à masquer** enlève ce qui ne vous sert pas. La liste dépend du widget :

- **Carte** : courbe, tendance, modes, actions, prévisions météo, répartition de l'énergie, durées proposées...
- **Grand widget** : temps écoulé, historique, membres du groupe, préréglages, boutons, consigne, modes, volume, mesures...

Ce que vous masquez dans **Grand widget** l'est sur la page et dans la page de détails. La **grande vue**, elle, montre toujours tout.

Dans **Carte**, **Centrer le contenu** place au centre ce qui est sous le titre : boutons des modes, actions, résumé d'une pièce...

:::note Réglages du style Classique
Quelques réglages n'existent qu'en style Classique : `Slider`, `Jauge`, `Slider Intensité`, `Slider Temp. blanc`, et le [style des vignettes](/docs/documentation/app/apparence/widgets#style-des-widgets). Ils sont conservés si vous passez au style Dynamique, et inversement.
:::

## Les autres pages de l'application {#pages}

Le style choisi change aussi ces pages. En Dynamique, elles commencent par un résumé et montrent d'abord ce qui demande votre attention :

[Pièces](/docs/documentation/app/pages/rooms) · [Scénarios](/docs/documentation/app/pages/scenarios) · [Batteries](/docs/documentation/app/pages/batteries) · [Santé](/docs/documentation/app/pages/health) · [Plugins](/docs/documentation/app/pages/plugins) · [Messages](/docs/documentation/app/pages/messages) · [Timeline](/docs/documentation/app/pages/timeline) · [Page de détails](/docs/documentation/app/pages/details)

## Après la mise à jour vers la version 2.0.0 {#presentation}

Au premier lancement, une présentation vous montre vos widgets avant et après, vous laisse essayer les gestes sur une lampe fictive, puis vous demande de choisir entre **Dynamique** et **Classique**. Sur une nouvelle installation, l'application démarre directement en style Dynamique.

<Figures>
  <Figure src="/img/app/widgetStyleWelcome1.png" alt="Présentation : vos widgets avant et après" width="220px">Avant, après</Figure>
  <Figure src="/img/app/widgetStyleWelcome2.png" alt="Présentation : essai des gestes" width="220px">Essayer les gestes</Figure>
  <Figure src="/img/app/widgetStyleWelcome3.png" alt="Présentation : choix du style" width="220px">Choisir</Figure>
</Figures>

Pour la revoir : **Préférences → Thème et interface → Apparence des widgets → Revoir la présentation**.
