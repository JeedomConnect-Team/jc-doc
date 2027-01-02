---
title: Grille avancée
description: "Placer, redimensionner, superposer et verrouiller les éléments d'une page."
keywords: ["agrandir un widget", "taille des widgets", "plan de la maison", "disposition libre"]
---

Avec la grille avancée, vous choisissez la place et la taille de chaque élément. Elle convient bien à un écran qui ne change pas, comme une tablette murale.

<Figures>
  <Figure src="/img/app/grids/advanced-tablet.webp" alt="Une tablette murale avec la grille avancée" width="760px" />
</Figures>

Pour l'activer sur une page, ou partout, voir [Changer de grille](./grilles.md#changer).

## Modifier la grille {#modifier-la-grille}

<Steps>

1. Faites un **appui long sur le fond de la page**, en dehors d'un widget (clic droit sur ordinateur).
2. Choisissez **Editer la grille**. Les éléments rétrécissent un peu, tremblent et sont entourés de pointillés.
3. **Déplacez** un élément en le faisant glisser. Pour le **redimensionner**, touchez-le, puis tirez l'un de ses quatre coins.
4. Touchez le **fond de la page** pour terminer. Le bouton retour ou la touche `Échap` conviennent aussi.

</Steps>

<Figures>
  <Figure src="/img/app/grids/pageMenuAdvanced.webp" alt="Le menu de l'appui long sur le fond" width="225px">1. L'appui long</Figure>
  <Figure src="/img/app/grids/edit.webp" alt="La grille en cours de modification" width="225px">2. La grille à modifier</Figure>
  <Figure src="/img/app/grids/editSelected.webp" alt="Un widget sélectionné, avec ses quatre coins" width="225px">3. Un élément sélectionné</Figure>
</Figures>

Il n'y a rien à enregistrer : chaque changement est conservé aussitôt.

:::note
- Les éléments s'alignent sur un quadrillage invisible, pour faciliter les alignements.
- Les widgets masqués par leur condition d'affichage sont visibles pendant la modification, pour pouvoir les placer eux aussi.
- Approchez un élément du bord haut ou bas de l'écran : la page défile.
:::

### Les boutons d'un élément {#boutons-de-chaque-élément}

<Options>
<Option name="Cadenas">

Verrouille l'élément : il ne peut plus être déplacé ni redimensionné, et les autres peuvent passer par-dessus. C'est le moyen de poser des widgets **sur une image**, comme le plan d'un étage : placez l'image, puis verrouillez-la.

</Option>
<Option name="Calques">

Règle la **profondeur**, de 0 à 10. Quand deux éléments se superposent, celui qui a le nombre le plus grand est devant.

</Option>
</Options>

### Les boutons flottants {#boutons-flottants}

Ils se déplacent s'ils vous gênent.

<Options>
<Option name="Annuler">

Revient sur le dernier changement. Le bouton apparaît après le premier.

</Option>
<Option name="Taille et position">

Saisit la largeur, la hauteur et la position de l'élément sélectionné. Idéal pour donner exactement la même taille à plusieurs éléments.

</Option>
<Option name="Cadenas">

Décide de ce qui arrive aux voisins :

- **vert** : l'élément déplacé pousse les autres ;
- **rouge** : les autres ne bougent pas, et l'élément va à la place libre la plus proche.

</Option>
</Options>

<Figures>
  <Figure src="/img/app/grids/editDialog.webp" alt="La fenêtre Taille et position" width="300px">**Taille et position**</Figure>
</Figures>

### Au clavier {#clavier}

| Touche | Effet |
|---|---|
| `Tab` | Sélectionne l'élément suivant |
| Flèches | Déplacent l'élément |
| `Maj` + flèches | Le redimensionnent |
| `Entrée` | Ouvre **Taille et position** |
| `Ctrl` + `Z`, `Ctrl` + `Y` | Annule, rétablit |
| `Échap` | Termine |

Sur Mac, `⌘` remplace `Ctrl`.

## La taille change la présentation {#presentation}

Un widget s'adapte à la place que vous lui donnez : **petit**, c'est une vignette ; **plus large**, une carte ; **grand** en largeur et en hauteur, un grand widget avec toutes ses commandes.

<Figures>
  <Figure src="/img/app/grids/sizes.webp" alt="La même lampe en trois tailles" width="760px">Le même widget en trois tailles</Figure>
</Figures>

Pour garder toujours la même présentation, choisissez-la avec l'option [Affichage forcé](/docs/documentation/widgets/reglages#affichage-force) du widget.

## Les groupes {#groupes}

Dans une grille avancée, un [groupe](./contenu.md#groupes) est un cadre toujours ouvert, avec **sa propre grille** : ses éléments se placent librement à l'intérieur. Il ne se replie pas : toucher son titre ne le ferme pas, et l'option **Développé par défaut** est sans effet.

<Figures>
  <Figure src="/img/app/grids/groupAdvanced.webp" alt="Un groupe Lumières en haut d'une grille avancée" width="280px">Un groupe et ses trois lampes</Figure>
  <Figure src="/img/app/grids/groupMenu.webp" alt="Le menu de l'appui long sur le titre du groupe" width="280px">L'appui long sur son titre</Figure>
</Figures>

- Pour le cadre, modifiez la grille de la page, comme pour un widget.
- Pour son contenu, faites un appui long sur le **titre du groupe**, puis choisissez **Editer la grille du groupe**.

Ce qui dépasse de la hauteur du groupe est coupé : agrandissez le cadre pour tout voir.

## Portrait, paysage et taille de l'écran {#orientations}

La disposition est propre à **cet appareil**, et à la forme de son écran :

- **téléphone et tablette** : une disposition en portrait et une autre en paysage. Placez les éléments dans les deux si vous utilisez les deux ;
- **ordinateur** : une disposition par largeur de fenêtre. Pour une largeur que vous n'avez pas réglée, l'application reprend celle qui convient le mieux, sans la modifier.

Si votre tablette reste toujours dans le même sens, [bloquez son orientation](../apparence/ecran.md) : une seule disposition suffit.

:::warning Avant de changer d'appareil
La disposition n'est pas dans le plugin. Faites une [sauvegarde](../preferences/backup.md) avec **Mise en page des grilles** pour la retrouver sur le nouvel appareil.
:::

## Tout remettre en ordre {#réinitialiser}

La réinitialisation efface la place et la taille des éléments, qui se rangent à nouveau les uns après les autres. Ils restent tous sur la page.

- **Une page** : appui long sur le fond → **Réinitialiser cette grille**. Un bandeau permet d'annuler.
- **Un groupe** : appui long sur son titre → **Réinitialiser cette grille**.
- **Toutes les pages** : `Préférences` → `Menus et widgets` → **Réinitialiser les grilles**.
