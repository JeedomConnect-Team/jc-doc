---
title: Apparence des widgets
sidebar_position: 6
---

Deux styles de widgets sont disponibles, à choisir dans **Préférences → Thème et interface → Apparence des widgets** :

- **Dynamique** : la couleur et le remplissage du widget montrent l'état de l'appareil, et vous le commandez directement en glissant le doigt dessus.
- **Classique** : l'affichage habituel de Jeedom Connect.

<img src="../../../../../img/app/widgetStyleDynamic.png"  width="300" /> <img src="../../../../../img/app/widgetStyleClassic.png"  width="300" />

*Les mêmes widgets en style Dynamique (à gauche) et Classique (à droite).*

:::info
Le style Dynamique arrive avec la version 1.31.3 et devient le style par défaut. Vous préférez l'ancien ? Choisissez **Classique**, dans la présentation affichée après la mise à jour ou plus tard dans les Préférences.
:::

## Après la mise à jour {#presentation}

Au premier lancement, une présentation en trois étapes s'affiche :

1. vos propres widgets, avant et après ;
2. une lampe d'essai pour découvrir les gestes (elle n'existe pas : rien n'est envoyé à Jeedom) ;
3. le choix entre **Dynamique** et **Classique**.

<img src="../../../../../img/app/widgetStyleWelcome1.png"  width="240" /> <img src="../../../../../img/app/widgetStyleWelcome2.png"  width="240" /> <img src="../../../../../img/app/widgetStyleWelcome3.png"  width="240" />

- **Garder le style classique**, en bas des deux premières étapes, revient tout de suite à l'ancien affichage.
- Sur une nouvelle installation, l'appli démarre directement en style Dynamique, sans présentation.

Pour l'afficher quand vous voulez : **Préférences → Thème et interface → Apparence des widgets → Revoir la présentation**.

## Choisir le style

<img src="../../../../../img/app/widgetStyle1.png"  width="400" />

Le choix s'applique immédiatement. Il est propre au téléphone (ou à la tablette) : vos autres appareils ne changent pas. Vos widgets, vos menus et vos personnalisations sont conservés, et vous pouvez revenir à l'autre style à tout moment.

En dessous, **Aperçu avec vos widgets** montre quelques-uns de vos widgets dans les deux styles. Ils ne réagissent pas au toucher : aucune commande n'est envoyée.

## Utiliser les widgets dynamiques {#gestes}

<img src="../../../../../img/app/widgetStyleCards.png"  width="300" /> <img src="../../../../../img/app/widgetStyleVignettes.png"  width="300" />

*La même page en cartes et en vignettes.*

| Geste | Effet |
|---|---|
| **Toucher le widget** | Ouvre sa [grande vue](#grande-vue) |
| **Toucher l'icône** | Action principale : allumer ou éteindre, ouvrir ou fermer, lancer un scénario... S'il y a plusieurs choix possibles (modes, actions), la grande vue s'ouvre |
| **Glisser vers la gauche ou la droite** | Règle l'intensité d'une lampe, un curseur ou le volume |
| **Glisser vers le haut ou le bas sur un volet** | Règle sa position |
| **Toucher deux fois** | Ouvre la page de détails |
| **Appui long** | Ouvre le menu du widget (éditer, personnaliser...) |

- La commande part quand vous levez le doigt. Si vous revenez au point de départ, rien n'est envoyé.
- Pour faire défiler la page à partir d'un volet, posez le doigt sur le haut du widget.
- Le nouvel état s'affiche tout de suite. Si Jeedom ne le confirme pas dans les 5 secondes, le widget revient à l'état réel.

:::note
Les widgets de contenu (caméra, image, historique, carte, page web, résumé, favoris...) reçoivent la même présentation, mais les toucher ouvre toujours leur page de détails.
:::

Avec l'option **Bloquer vue Détails** d'un widget, toucher deux fois ne fait rien et, en vignette, toucher le widget exécute directement l'action de son icône.

:::tip
Ce que fait un appui sur un widget peut être changé : appui long → **Personnaliser ce widget** → **Action sur widget**. Par exemple `Page détails` pour l'ouvrir directement, comme en style Classique.
:::

### Grande vue

La grande vue s'ouvre par-dessus la page, avec des commandes adaptées à l'appareil : intensité et couleur d'une lampe, position d'un volet, consigne et modes d'un thermostat, historique d'un capteur, membres d'un groupe...

<img src="../../../../../img/app/widgetStyleLight.png"  width="240" /> <img src="../../../../../img/app/widgetStyleShutter.png"  width="240" /> <img src="../../../../../img/app/widgetStyleThermostat.png"  width="240" />

En haut à droite, un bouton ouvre la page de détails et la croix ferme la vue.

### Glisser pour confirmer

Quand une commande demande une confirmation, un curseur remplace la fenêtre OK / Annuler. Glissez-le jusqu'au bout pour envoyer la commande. Relâché avant la fin, il revient en place et rien n'est envoyé.

<img src="../../../../../img/app/widgetStyleSlide.png"  width="400" />

Les commandes protégées par un mot de passe ou par la biométrie le demandent comme avant.

### Capteurs

En carte, un capteur numérique **historisé dans Jeedom** (température, humidité, puissance, luminosité...) affiche en plus :

- la courbe des dernières 24 heures ;
- le minimum et le maximum du jour, sauf si vous avez choisi un sous-titre pour ce widget : il les remplace ;
- une flèche quand la valeur monte ou descend nettement par rapport à l'heure précédente.

## Couleurs

Un widget prend la couleur de sa famille quand l'appareil est actif (allumé, ouvert, armé...) et reste neutre sinon. La carte **Couleurs**, affichée quand le style Dynamique est choisi, permet de changer ces couleurs.

<img src="../../../../../img/app/widgetStyleColors.png"  width="400" />

- **Une palette pour tout changer** : `Défaut`, `Douce` (couleurs atténuées) ou `Monochrome` (la couleur principale du thème partout, sauf les alertes qui restent rouges).
- **Une famille à la fois** : touchez une ligne pour choisir sa couleur. Un bouton permet ensuite de revenir à celle de la palette.

:::caution
Choisir une palette efface les couleurs changées famille par famille.
:::

Pour changer la couleur **d'un seul widget** : appui long → **Personnaliser ce widget** → **Général** → **Couleur**. Elle passe avant celle de sa famille, sauf pour une lampe couleur, qui garde la couleur de la lampe, et pour une alarme déclenchée, qui reste affichée en alerte. Le widget [Tarif Tempo](/docs/documentation/plugin/types/widgets/tempo) garde toujours les couleurs du tarif, et le widget [Qualité de l'air](/docs/documentation/plugin/types/widgets/air-quality) celles de ses niveaux.

## Les autres pages

En style Dynamique, ces pages changent aussi :

- **Pièces** : une carte par pièce avec sa température, son humidité et son résumé. Touchez-la pour ouvrir la pièce : ses widgets y sont rangés par famille, avec des boutons pour éteindre toutes les lumières ou fermer tous les volets.
- **Scénarios** : les scénarios s'affichent comme des widgets, dans des groupes à ouvrir.
- **Batteries** : les équipements à surveiller d'abord, chaque widget rempli selon son niveau ([voir plus bas](#batteries)).
- **Santé** : ce qui ne va pas d'abord, avec l'explication de Jeedom ([voir plus bas](#santé)).
- **Plugins** : les mises à jour disponibles d'abord, à lancer une par une ou toutes ensemble ([voir plus bas](#plugins)).
- **Messages** : les messages de Jeedom rangés par jour, à filtrer par plugin ([voir plus bas](#messages)).
- **Timeline** : ce qui s'est passé jour par jour, avec l'icône et l'état des widgets ([voir plus bas](#timeline)).
- **Page de détails** : la grande vue en haut, puis les informations, les réglages et l'historique.

<img src="../../../../../img/app/widgetStyleRooms.png"  width="240" /> <img src="../../../../../img/app/widgetStyleRoom.png"  width="240" /> <img src="../../../../../img/app/widgetStyleScenarios.png"  width="240" />

### Batteries

<img src="../../../../../img/app/widgetStyleBatteries.png"  width="240" /> <img src="../../../../../img/app/widgetStyleBattery.png"  width="240" />

- La carte du haut indique combien de batteries sont à surveiller. Touchez `Critiques`, `Faibles` ou `Correctes` pour n'afficher que celles-là, puis touchez à nouveau pour tout revoir.
- Les niveaux suivent les seuils définis dans Jeedom, ceux de l'équipement ou à défaut les seuils généraux.
- Le bouton de tri de la barre du haut inverse l'ordre à l'intérieur de chaque niveau.
- Touchez une batterie pour voir sa pièce, son type, la date de son remplacement et sa dernière mise à jour. **Pile remplacée** (profil administrateur) enregistre le remplacement dans Jeedom, après un curseur à glisser. Le pourcentage, lui, change quand l'équipement envoie sa nouvelle valeur.

### Santé

<img src="../../../../../img/app/widgetStyleHealth.png"  width="240" /> <img src="../../../../../img/app/widgetStyleHealthPlugin.png"  width="240" />

- La carte du haut indique combien de points sont à vérifier, la version de Jeedom et la date de son démarrage. Touchez `Jeedom` ou `Plugins` pour n'afficher que cette partie, ou `mises à jour` pour ouvrir la page des plugins.
- **À vérifier** regroupe les tests en échec de Jeedom, avec le conseil donné par Jeedom quand il y en a un, et les plugins qui ont un problème : démon arrêté, dépendances manquantes...
- **Ressources** montre ce qu'il reste d'espace disque, de mémoire et de swap.
- Touchez un plugin pour voir l'état de son démon, de ses dépendances et de ses tests. Un administrateur peut y démarrer ou redémarrer le démon, et l'arrêter si sa gestion automatique est désactivée dans Jeedom.

« Démon inutilisé » pour le plugin Jeedom Connect est normal : son démon ne sert que si un équipement utilise le websocket.

### Plugins

<img src="../../../../../img/app/widgetStylePlugins.png"  width="240" /> <img src="../../../../../img/app/widgetStylePlugin.png"  width="240" />

- La carte du haut indique combien de mises à jour sont disponibles. Touchez `mises à jour`, `en bêta` ou `désactivés` pour n'afficher que ces plugins, puis touchez à nouveau pour tout revoir.
- Un administrateur peut mettre à jour un plugin avec le bouton de sa carte, ou plusieurs avec **Tout mettre à jour**, après un curseur à glisser. Si une mise à jour échoue, le plugin s'affiche en rouge : touchez-le pour lire la raison donnée par Jeedom.
- La mise à jour de Jeedom lui-même et celle des plugins dont les mises à jour sont bloquées se font depuis Jeedom.
- Touchez un plugin pour voir ses versions et ouvrir sa documentation, son changelog ou ses logs.

### Messages

<img src="../../../../../img/app/widgetStyleMessages.png"  width="240" /> <img src="../../../../../img/app/widgetStyleMessage.png"  width="240" />

- La carte du haut indique combien de messages sont dans Jeedom, dont ceux d'aujourd'hui en orange sur l'anneau. Touchez le nom d'un plugin pour n'afficher que ses messages, puis touchez à nouveau pour tout revoir.
- `× 3` à côté d'un nom : le même message est arrivé 3 fois. La date est celle de la dernière fois.
- Touchez un message pour le lire en entier, le copier ou ouvrir les logs du plugin.
- Un administrateur supprime un message en le glissant vers la gauche ou vers la droite, avec quelques secondes pour annuler. La corbeille de la barre du haut les supprime tous, après un curseur à glisser.
- Le bouton de filtre de la barre du haut masque durablement les messages de certains plugins.

### Timeline

<img src="../../../../../img/app/widgetStyleTimeline.png"  width="240" /> <img src="../../../../../img/app/widgetStyleTimelineItem.png"  width="240" />

- La carte du haut montre l'activité des dernières 24 heures, heure par heure. Touchez `Infos`, `Actions` ou `Scénarios`, ou le nom d'un dossier, pour n'afficher que ces événements, puis touchez à nouveau pour tout revoir.
- Si une commande est utilisée par un de vos widgets, l'événement prend son icône et son état en toutes lettres : `Ouvert` plutôt que `1`. Sinon, la valeur envoyée par Jeedom est affichée telle quelle.
- `× 9` sous une valeur : 9 événements de suite de la même commande ou du même scénario, regroupés sur une ligne qui montre le plus récent.
- Touchez un événement pour revoir tout ce que la timeline garde de cette commande ou de ce scénario, et ouvrir son widget, son historique (si la commande est historisée) ou les logs du scénario (profil administrateur).

Les commandes et les scénarios suivis, ainsi que leurs dossiers, se choisissent dans Jeedom, dans la configuration de chaque commande ou scénario. L'accès à la timeline s'active dans l'[équipement Jeedom Connect](/docs/documentation/plugin/equipment/add-equipment).

## Personnaliser les widgets dynamiques {#personnaliser}

Vos réglages existants continuent de s'appliquer : titres, sous-titres, images, images sous conditions, tailles, arrière-plans... Une image que vous avez choisie remplace toujours l'icône ronde du style Dynamique.

Le style Dynamique ajoute des options dans **appui long → Personnaliser ce widget**, selon le type de widget :

| Onglet | Option | Effet |
|---|---|---|
| **Général** | Couleur | Couleur propre à ce widget |
| **Carte** | Eléments à masquer | Courbe 24 h, tendance, modes, actions, prévisions météo, répartition de l'énergie, durées proposées... |
| **Carte** | Centrer le contenu | Centre ce qui est affiché sous le titre et le sous-titre : boutons des modes et des actions, résumé d'une pièce... |
| **Grand widget** | Eléments à masquer | Temps écoulé, historique, membres du groupe, préréglages, boutons, consigne, modes, volume, prévisions météo, flux d'énergie, bilan du jour, jours Tempo restants, mesures, réservoir, touches de la télécommande... |

Les éléments masqués dans **Grand widget** le sont pour un widget affiché en grand sur une page et pour la page de détails. La grande vue ouverte en touchant un widget montre toujours tout.

Le widget [Résumé de pièce](/docs/documentation/plugin/types/widgets/room) a aussi une option **Présentation (style dynamique)** : des `Puces` compactes ou des `Cases` plus grandes.

:::note
À l'inverse, quelques options ne concernent que le style Classique et n'apparaissent pas en style Dynamique : `Slider`, `Jauge`, `Slider Intensité`, `Slider Temp. blanc`, et `Style des widgets` (Style 1 ou 2) dans les [options des widgets](/docs/documentation/app/preferences/interface/widgetOptions#style-des-widgets). Leurs réglages sont conservés si vous revenez au style Classique.
:::
