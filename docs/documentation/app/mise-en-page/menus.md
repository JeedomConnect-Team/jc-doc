---
title: Les menus
description: "Créer les menus du bas et du haut, et régler leur nom, leur image, leur fond et leur pastille."
keywords: ["ajouter un menu", "ajouter une page", "nouvelle page", "onglet", "sous-menu"]
---

import MovedAnchors from '@site/src/components/Widgets/MovedAnchors';

<MovedAnchors dir="app/mise-en-page" to={{ 'contenu-dune-page': 'contenu', 'gérer-les-listes': 'contenu#listes' }} />

- Les **menus du bas** sont les pages principales de l'application.
- Les **menus du haut** découpent l'une de ces pages en plusieurs onglets. Ils sont facultatifs.

:::info Il en faut au moins deux
Une barre n'apparaît que si elle a **au moins deux menus**. Avec un seul menu du bas, sa page est affichée sans barre.
:::

## Le plus rapide : l'appui long {#appui-long}

Faites un appui long sur un menu, du bas ou du haut (clic droit sur ordinateur).

<Figures>
  <Figure src="/img/app/menuPopover.png" alt="Le menu d'un appui long sur un onglet" width="330px" />
</Figures>

| Choix | Effet |
|---|---|
| **Editer ce menu** | Ouvre [ses réglages](#menus-du-bas) |
| **Supprimer ce menu** | Le retire, avec le contenu de sa page. Les widgets restent dans le plugin |
| **Déplacer ce menu** | Menus du haut : le met dans un autre menu du bas |
| **Gérer les menus** | Ouvre la [liste](#liste), pour en ajouter ou changer l'ordre |
| **Gérer le contenu** | Ouvre la [liste des éléments](./contenu.md) de sa page |
| **Editer la grille**, **Réinitialiser cette grille** | Avec la [grille avancée](./grille-avancee.md) seulement |

## La liste des menus {#liste}

`Préférences` → `Menus et widgets` → **Gestion des menus**

<Figures>
  <Figure src="/img/app/prefMenusWidgets.png" alt="La carte Menus et widgets des préférences" width="330px">La carte **Menus et widgets**</Figure>
  <Figure src="/img/app/menuManager.png" alt="La liste des menus du bas" width="330px">La liste des menus</Figure>
</Figures>

En haut, un **aperçu** montre la barre telle qu'elle sera.

- **Ajouter** crée un menu.
- **Touchez** un menu pour ouvrir ses réglages.
- Le bouton gris sous son nom (*3 menus haut*, *8 éléments*) ouvre directement ce qu'il contient.
- **⋮** permet aussi de le **masquer**, de le **supprimer** ou, pour un menu du haut, de le **déplacer** dans un autre menu du bas.
- La **poignée**, à droite, change l'ordre.
- **Glissez** un menu sur le côté pour le supprimer. Un bandeau permet d'annuler pendant quelques secondes.

:::note Enregistrer
Dès que vous changez quelque chose, le bouton **Enregistrer** apparaît en bas de l'écran. Si vous quittez la page sans l'avoir touché, l'application vous demande quoi faire.
:::

## Réglages d'un menu du bas {#menus-du-bas}

<Figures>
  <Figure src="/img/app/menuEdit.png" alt="Réglages d'un menu du bas" width="330px" />
</Figures>

L'image et le nom se changent directement en haut de l'écran : touchez l'image pour en choisir une autre, écrivez le nom dans son champ.

En dessous, **Contenu** ouvre ce que contient la page : **Menus haut** si elle a des onglets, **Eléments** sinon.

<Options>
<Option name="Actif">

Affiche ou masque le menu, sans rien supprimer.

</Option>
<Option name="Visible sous condition">

N'affiche le menu que si la condition est vraie, par exemple un menu Piscine seulement quand la pompe est en service. [Choisissez la commande et la valeur attendue](/docs/documentation/app/apparence/fond-ecran#choisir-la-condition) : la page dit si le menu est visible ou masqué en ce moment.

</Option>
<Option name="Nom">

Le texte affiché dans la barre.

</Option>
<Option name="Image" required>

L'icône affichée dans la barre.

</Option>
<Option name="Fond d'écran">

Un fond propre à cette page, à la place du [fond de l'application](../apparence/fond-ecran.md).

</Option>
<Option name="Mode de grille" id="mode-de-grille">

**Standard**, **Avancée**, ou **Automatique** pour suivre le réglage général. Voir [Choisir sa grille](./grilles.md).

</Option>
<Option name="Pastille" id="pastille">

Un petit repère rouge sur l'icône du menu. Touchez **Visibilité**, puis choisissez :

- **Rien** ;
- **Un point**, affiché quand une [condition](/docs/documentation/app/apparence/fond-ecran#choisir-la-condition) est vraie, par exemple quand une fenêtre est ouverte ;
- **Un nombre**, donné par une commande de Jeedom. Avec plusieurs commandes, leurs valeurs sont additionnées. À zéro, rien n'est affiché.

Le haut de la page montre la pastille telle qu'elle est en ce moment. Pour un calcul plus compliqué, touchez l'icône de texte à droite de **Le nombre à afficher**.

Les couleurs se choisissent aussi. La pastille d'un widget se règle de la même façon, dans [Personnaliser ce widget](/docs/documentation/widgets/apparence#personnaliser).

</Option>
<Option name="Actions">

Une commande ou un scénario à lancer quand vous glissez le doigt **vers le haut** ou **vers le bas** sur l'icône du menu, ou quand vous la touchez.

</Option>
</Options>

## Menus du haut {#menus-du-haut}

Ils se créent depuis les réglages d'un menu du bas, avec la ligne **Menus haut**. Vous pouvez aussi n'utiliser que des menus du haut, sans menu du bas.

Leurs réglages sont les mêmes, en plus court : actif, visible sous condition, nom et mode de grille.

:::note
Une page contient soit des menus du haut, soit des éléments, pas les deux. Si vous ajoutez un premier menu du haut à une page déjà remplie, l'application propose d'y déplacer ses widgets.
:::

## Voir aussi

- [Barres de menus](../apparence/menus.md) : place, taille et transparence des barres.
- [Raccourcis](../preferences/shortcuts.md) : ouvrir un menu depuis l'icône de l'application.
