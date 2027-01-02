---
title: L'assistant de configuration
description: "Créer les menus d'un appareil, remplir ses pages, choisir ses pièces, ses résumés et son fond d'écran."
---

L'assistant décide de **ce qu'un appareil affiche** : ses menus, ses pages, ses pièces, ses résumés et son fond d'écran.

Pour l'ouvrir, cliquez sur **Configurer l'appareil** dans les réglages de l'équipement, ou sur le premier bouton vert sous l'appareil, dans la page du plugin.

<Figures>
  <Figure src="/img/plugin/assistant-bottom.webp" alt="L'assistant, ouvert sur le menu du bas" width="760px">À droite, l'assistant rappelle où se trouve dans l'application ce que vous réglez</Figure>
</Figures>

:::tip Dans l'application aussi
Les menus et le contenu des pages se règlent également [dans l'application](/docs/documentation/app/mise-en-page), d'un appui long. Les deux modifient la même configuration : l'assistant est plus pratique pour tout préparer, l'application pour ajuster.
:::

## Enregistrer {#enregistrer}

**Rien n'est enregistré tant que vous n'avez pas cliqué sur Sauvegarder.** Une application ouverte reçoit alors la nouvelle configuration tout de suite.

- **Vous vous êtes trompé ?** Fermez l'assistant sans sauvegarder, puis rouvrez-le.
- **Réinitialiser** vide toute la configuration. Là encore, rien n'est perdu avant de sauvegarder.
- Si l'appareil a plusieurs [sessions](/docs/documentation/app/multiJeedom#configurer-une-session), une liste en haut de la fenêtre indique laquelle vous modifiez.

## Menu du bas

Les menus du bas sont les grandes parties de votre application : *Accueil*, *Étage*, *Jardin*... Ils sont **facultatifs**, et la barre n'apparaît qu'à partir de **deux menus**.

**Ajouter un menu** ouvre ses réglages. Un clic sur un menu existant permet de le modifier.

<Figures>
  <Figure src="/img/plugin/assistant-menu.webp" alt="Les réglages d'un menu du bas" width="560px" />
</Figures>

| Réglage | Effet |
|---|---|
| **Actif** | Décoché, le menu disparaît de l'application sans être supprimé |
| **Visible sous condition** | N'affiche le menu que si une condition est vraie, par exemple quand l'alarme est activée |
| **Nom**, **Icône** | Ce que montre la barre. Préférez un nom court |
| **Mode de grille** | La [grille](/docs/documentation/app/mise-en-page/grilles) de ses pages : standard ou avancée |
| **Swipe Up**, **Swipe Down**, **Action** | Ce que font un glissement vers le haut, vers le bas, ou un appui sur le menu |

La double flèche bleue change l'ordre, le bouton rouge supprime le menu. Tous les réglages sont détaillés dans [Les menus](/docs/documentation/app/mise-en-page/menus).

### L'identifiant d'un menu {#id}

Certaines commandes et conditions demandent l'`id` d'un menu, par exemple [`Afficher page`](./actions.md#affichage). Il s'affiche quand la souris passe sur le menu, dans l'assistant.

## Menu du haut

Les menus du haut découpent un menu du bas en plusieurs pages : *Entrée*, *Séjour*, *Cuisine*... Ils sont facultatifs eux aussi.

<Figures>
  <Figure src="/img/plugin/assistant-top.webp" alt="Les menus du haut, sous le menu Accueil" width="760px" />
</Figures>

Choisissez d'abord le menu du bas dans la liste **Sous menu de**, puis ajoutez les pages. La flèche verte déplace une page vers un autre menu du bas.

:::note
En créant le **premier** menu du haut, les widgets déjà présents dans le menu du bas passent dans cette nouvelle page.
:::

## Pièces

Ajoutez ici les objets de Jeedom qui doivent apparaître dans la page [Pièces](/docs/documentation/app/pages/rooms) de l'application, et mettez-les dans l'ordre voulu. Un widget apparaît dans sa pièce si elle est dans cette liste.

## Résumés

Les résumés domotiques de Jeedom (lumières allumées, volets ouverts, température...) que l'application peut afficher pour la maison et pour chaque pièce.

<Figures>
  <Figure src="/img/plugin/assistant-summaries.webp" alt="La liste des résumés" width="760px" />
</Figures>

**Ajouter ce résumé** ajoute celui de la liste, **Importer tous les résumés** les prend tous. Cliquez ensuite sur un résumé pour changer son nom et ses images :

<Figures>
  <Figure src="/img/plugin/assistant-summary-edit.webp" alt="Les réglages d'un résumé" width="700px" />
</Figures>

**Images sous conditions** change l'image selon l'état. Deux variables sont disponibles :

| Variable | Valeur | Exemple |
|---|---|---|
| `#value#` | La valeur du résumé | Le nombre de volets ouverts |
| `#total#` | Le nombre de commandes du résumé | Le nombre total de volets |

*Exemple* : `#value# == #total#` affiche une image spéciale quand **tous** les volets sont ouverts.

## Widgets et composants {#widgets}

C'est ici que vous remplissez les pages.

<Figures>
  <Figure src="/img/plugin/assistant-widgets.webp" alt="Le contenu de la page Salon, avec un groupe Volets" width="760px" />
</Figures>

<Steps>

1. **Emplacement des widgets** : choisissez la page à remplir.
2. **Élément** : choisissez le widget ou le composant. **Pièce** et **Type d'élément** raccourcissent la liste, **Masquer les éléments déjà présents** retire ceux qui sont déjà dans la page.
3. Cliquez sur **Ajouter cet élément**, et recommencez.
4. Cliquez sur **Sauvegarder**.

</Steps>

La liste contient les widgets déjà créés. Il en manque un ? Voir [Créer un widget](/docs/documentation/widgets/creer).

À droite de chaque élément :

| Bouton | Effet |
|---|---|
| Double flèche **bleue** | Glisser l'élément à sa place |
| Flèches **orange** | Monter ou descendre d'un cran, y compris pour entrer dans un groupe ou en sortir |
| Moins **rouge** | Retirer l'élément de la page. Le widget n'est **pas** supprimé de Jeedom |
| Flèche **verte** | Le déplacer dans une autre page |

Un clic sur le **nom** d'un widget ouvre ses réglages. Un œil barré signale un widget désactivé. Au survol, vous voyez son `id` et son `widgetId`, utiles pour les [commandes](./actions.md#affichage).

Avec [plusieurs Jeedom](/docs/documentation/app/multiJeedom#widgets-dun-autre-jeedom-dans-une-page), les widgets d'un autre Jeedom sont marqués d'un nuage. Ils se modifient sur leur propre Jeedom.

### Les groupes {#groupes}

**Ajouter un groupe** crée un bloc dépliable, pour ranger plusieurs éléments sous un titre.

<Figures>
  <Figure src="/img/plugin/assistant-group.webp" alt="Les réglages d'un groupe" width="420px" />
</Figures>

| Réglage | Effet |
|---|---|
| **Actif** | Affiche ou masque le groupe |
| **Nom**, **Couleur du titre** | Le titre du groupe, et sa couleur |
| **Développé par défaut** | Le groupe est ouvert à l'affichage de la page. Sans effet en [grille avancée](/docs/documentation/app/mise-en-page/grille-avancee#groupes), où un groupe reste toujours ouvert |

## Fond d'écran

L'image derrière toutes les pages. Elle peut changer selon le menu affiché, l'heure ou une valeur de Jeedom.

<Figures>
  <Figure src="/img/plugin/assistant-background.webp" alt="Le fond d'écran et ses conditions" width="760px" />
</Figures>

**La première condition vraie, en partant du haut, l'emporte.** Si aucune ne l'est, l'image du haut est utilisée. Les variables et des exemples sont dans [Fond d'écran](/docs/documentation/app/apparence/fond-ecran).

## Météo

Choisissez un de vos widgets [Météo](/docs/documentation/widgets/types/weather) : le temps s'affiche avec l'[horloge de la barre du haut](/docs/documentation/app/apparence/barre-du-haut#afficher-lhorloge). Ce widget n'a pas besoin d'être dans une page. Ce choix se fait aussi [dans l'application](/docs/documentation/app/apparence/barre-du-haut#météo-de-lhorloge).

## Batteries

L'image de chaque équipement dans la page [Batteries](/docs/documentation/app/pages/batteries) de l'application.

<Figures>
  <Figure src="/img/plugin/assistant-batteries.webp" alt="Les images des batteries selon des conditions" width="760px" />
</Figures>

| Variable | Valeur |
|---|---|
| `#plugin#` | L'identifiant du plugin de l'équipement, par exemple `'zigbee'` |
| `#battery#` | Le niveau de la batterie, en % |
| `#level#` | L'état de la batterie : `'good'`, `'warning'` ou `'critical'` |

## Écrire une condition {#conditions}

Les conditions de l'assistant utilisent toutes les mêmes opérateurs :

| | |
|---|---|
| `==` `!=` | égal, différent |
| `<` `>` `<=` `>=` | plus petit, plus grand |
| `&&` `\|\|` | et, ou |

Un texte s'écrit entre apostrophes : `#level# == 'critical'`. Les boutons à droite du champ insèrent une commande de Jeedom ou une variable.
