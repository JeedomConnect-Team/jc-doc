---
title: Découvrir l'écran
description: "Les parties de l'écran, le menu principal, les gestes et les raccourcis du clavier."
---

<Figures>
  <Figure src="/img/app/screen.webp" alt="L'écran principal, avec ses quatre parties numérotées" width="330px" />
</Figures>

1. **La barre du haut** : le menu principal, le titre de la page et [les boutons de votre choix](./apparence/barre-du-haut.md#boutons-de-la-barre-du-haut).
2. **Les menus du haut** : les onglets de la page.
3. **La page** : vos [widgets](/docs/documentation/widgets), vos composants et vos groupes.
4. **Les menus du bas** : vos pages principales. Dans une grande fenêtre, ils passent à gauche.

Les menus sont facultatifs. Pour les créer et remplir les pages, voir [Organiser ses pages](./mise-en-page/index.md).

## Les gestes {#gestes}

| Geste | Où | Effet |
|---|---|---|
| **Glisser vers la gauche ou la droite** | Sur la page | Passe au menu du haut suivant ou précédent |
| **Toucher le menu déjà affiché** | Barres de menus | Remonte en haut de la page |
| **Glisser depuis le bord gauche** | Bord de l'écran | Ouvre le menu principal |
| **Appui long** | Sur un widget | [Éditer, personnaliser, déplacer, retirer, programmer](/docs/documentation/widgets/utiliser#gestes) |
| **Appui long** | Sur un menu | [Modifier le menu ou le contenu de sa page](./mise-en-page/menus.md#appui-long) |
| **Appui long** | Sur le fond de la page, en [grille avancée](./mise-en-page/grille-avancee.md) | Gérer les éléments, modifier la grille |

Avec une souris, le **clic droit** remplace l'appui long.

:::tip
Pour éviter les modifications par erreur, sur une tablette partagée par exemple, activez [Verrouiller interface](./preferences/security.md#verrouiller-interface) : l'appui long ne fait plus rien.
:::

## Le menu principal {#menu-principal}

Il s'ouvre avec le bouton en haut à gauche.

<Figures>
  <Figure src="/img/app/mainMenu.png" alt="Le menu principal" width="280px" />
</Figures>

En haut du menu :

- **Logo** : le toucher recharge les menus et les pages depuis le plugin, puis revient à la première. Utile après une modification dans Jeedom.
- **Connecté sur** : le nom de l'équipement, ou de la session affichée. Le toucher permet de changer de session ; si vous n'en avez qu'une, il ouvre `Connexions et sessions`. Voir [Sessions et multi Jeedom](./multiJeedom.md).

En dessous :

- les **[Préférences](./preferences/overview.md)** : les réglages de l'application ;
- les **[pages toutes faites](./pages/overview.md)** : notifications, pièces, scénarios, batteries... Certaines n'apparaissent que si elles sont [autorisées dans l'équipement](/docs/documentation/plugin/equipment/add-equipment#la-partie-paramètres) ;
- **Thème sombre** : passe du mode clair au mode sombre.

### À propos {#a-propos}

En bas du menu, **A propos** affiche la version de l'application et celle du plugin, avec des liens vers la documentation, les nouveautés et le forum.

<Figures>
  <Figure src="/img/app/about.webp" alt="La fenêtre À propos" width="280px" />
</Figures>

**Obtenir de l'aide** prépare un message sur Community depuis l'application.

## Au clavier, sur ordinateur {#clavier}

| Action | Windows et Linux | Mac |
|---|---|---|
| Revenir en arrière | `Échap` ou `Alt` + `←` | `Échap` ou `⌘` + `[` |
| Actualiser une [page toute faite](./pages/overview.md) | `F5` | `⌘` + `R` |
| Plein écran | `F11` | `⇧` + `⌘` + `F` |
| Ouvrir le menu principal | `Alt` + `M` | `⇧` + `⌘` + `M` |
| Aller au premier menu | `Alt` + `Début` | `⇧` + `⌘` + `H` |
| Aller à un menu du bas | `Ctrl` + `1` à `9` | `⌘` + `1` à `9` |
| Menu du haut suivant ou précédent | `Ctrl` + `Tab`, `Ctrl` + `Maj` + `Tab` | `⌃` + `Tab`, `⌃` + `⇧` + `Tab` |

La grille avancée a aussi [ses propres touches](./mise-en-page/grille-avancee.md#clavier).
