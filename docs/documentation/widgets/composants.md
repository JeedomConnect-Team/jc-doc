---
title: Composants
description: "Des éléments bruts à placer et à superposer pour dessiner vos propres pages."
---

Un **composant** est un élément tout simple : un texte, une image, un bouton... Il n'a ni titre, ni icône, ni page de détails. Vous le placez où vous voulez, au besoin par-dessus un autre, pour dessiner exactement ce que vous avez en tête.

<Figures>
  <Figure src="/img/widgets/components/thermometer.webp" alt="Un thermomètre dessiné avec des composants" width="215px">Un thermomètre...</Figure>
  <Figure src="/img/widgets/components/thermometer-parts.webp" alt="Les six composants du thermomètre" width="396px">... fait de six composants superposés</Figure>
</Figures>

:::tip
Pour superposer des composants, passez la page en [grille avancée](/docs/documentation/app/mise-en-page/grille-avancee).
:::

Pour changer l'apparence d'un composant sur un seul appareil, utilisez [Personnaliser ce composant](./apparence.md#composants).

## Les 7 composants

<Gallery>

<GalleryItem title="Texte" src="/img/widgets/components/text.webp">

Un texte, avec sa couleur, sa taille et son alignement. Les [textes dynamiques](./textes-dynamiques.md) y affichent les valeurs de Jeedom.

</GalleryItem>

<GalleryItem title="Image" src="/img/widgets/components/image.webp">

Une image ou une icône, qui peut changer sous condition. Réglez sa transparence et sa façon de remplir la place disponible.

</GalleryItem>

<GalleryItem title="Séparateur" src="/img/widgets/components/separator.webp">

Un trait, avec ou sans titre, pour organiser une page. Choisissez sa couleur et son épaisseur (**Largeur**), et centrez le titre si vous le voulez.

</GalleryItem>

<GalleryItem title="Bouton" src="/img/widgets/components/button.webp">

Lance une ou plusieurs actions, l'une après l'autre : commande, scénario, ouverture d'une page ou d'une application. Vous choisissez sa forme, son texte, son icône et son fond, et vous pouvez demander une [confirmation](./reglages.md#securite).

</GalleryItem>

<GalleryItem title="Switch" src="/img/widgets/components/switch.webp">

Un interrupteur, avec une commande pour allumer, une pour éteindre et un état.

</GalleryItem>

<GalleryItem title="Slider" src="/img/widgets/components/slider.webp">

Un curseur, pour envoyer une valeur.

</GalleryItem>

<GalleryItem title="Jauge" src="/img/widgets/components/gauge.webp">

Une valeur sur un cadran, avec ses limites et ses couleurs.

</GalleryItem>

</Gallery>

## Créer un composant

Comme un widget : `Préférences` → `Menus et widgets` → **Gestion des composants** dans l'application, ou **Ajouter un Composant** sur la page du plugin. Ajoutez-le ensuite à une page, ou à l'intérieur d'un groupe.

**Actif**, **Visible sous condition**, **Pièce**, **Nom** et **Nom d'affichage** fonctionnent comme pour les widgets, voir les [réglages communs](./reglages.md). Le **Nom** n'est pas affiché : il sert à retrouver le composant dans les listes.
