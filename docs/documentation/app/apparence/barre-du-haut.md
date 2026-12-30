---
title: Barre du haut
description: "Boutons, horloge et météo de la barre du haut."
---

`Préférences` → **Barre du haut** règle la barre affichée en haut de toutes les pages.

<Figures>
  <Figure src="/img/app/headerBar2.png" alt="La barre du haut, avec trois boutons" width="400px">Le menu principal, le titre de la page et trois boutons</Figure>
</Figures>

<Figures>
  <Figure src="/img/app/headerBar.png" alt="Réglages de la barre du haut" width="380px" />
</Figures>

## Afficher la barre du haut {#afficher-la-barre-du-haut}

Masque la barre pour laisser toute la place à vos pages, par exemple sur une tablette murale.

:::warning Garder l'accès au menu
Sans la barre, le menu principal s'ouvre en glissant le doigt depuis le bord gauche de l'écran. C'est plus difficile si votre appareil utilise ce même geste pour revenir en arrière.
:::

## Couleur des textes {#couleur-des-textes}

Couleur du titre et des boutons. Elle se règle séparément pour le mode clair et le mode sombre : vous modifiez celle du mode affiché.

## Boutons de la barre du haut {#boutons-de-la-barre-du-haut}

Cochez les boutons à afficher, et faites glisser une ligne par sa poignée pour changer l'ordre.

<Figures>
  <Figure src="/img/app/headerBar3.png" alt="Liste des boutons de la barre du haut" width="380px" />
</Figures>

La plupart ouvrent une [page de l'application](../pages/overview.md). Les autres agissent directement :

| Bouton | Effet |
|---|---|
| **Affichage Cartes/Vignettes** | Passe toutes les pages en [cartes ou en vignettes](../mise-en-page/grille-standard.md#cartes-ou-vignettes) |
| **Page principale** | Revient à vos menus |
| **Reconnaissance vocale** | Lance l'[écoute d'une commande vocale](/docs/documentation/integration/speechRecognition) |
| **Sessions** | Ouvre le [choix de la session](../multiJeedom.md#changer-de-session), s'il y en a plusieurs |

## L'horloge {#afficher-lhorloge}

**Afficher l'horloge** place l'heure et la date au centre de la barre. Les boutons se répartissent de chaque côté, sur deux lignes s'ils sont nombreux.

### Style de l'horloge {#style-de-lhorloge}

- **Sense** : les heures et les minutes sur deux volets, avec une image du temps qu'il fait.
- **Classique** : une carte avec l'heure et la date et, à côté, la météo avec les températures minimale et maximale du jour.

### Météo de l'horloge {#météo-de-lhorloge}

Choisissez l'un de vos widgets [Météo](/docs/documentation/widgets/types/weather) : ses conditions et sa température s'affichent avec l'heure. Le widget n'a pas besoin d'être placé sur une page. La croix retire la météo.

Ce réglage est enregistré dans Jeedom : il faut être connecté pour le changer. Il se fait aussi depuis la [configuration de l'appareil](/docs/documentation/plugin/equipment/deviceConfig#météo) du plugin.

:::note
Si vous aviez choisi un équipement du plugin Météo avec une ancienne version, il reste affiché tant que vous ne choisissez pas de widget.
:::
