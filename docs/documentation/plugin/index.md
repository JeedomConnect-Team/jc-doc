---
title: Le plugin
sidebar_label: Vue d'ensemble
pagination_label: Le plugin
description: "Le plugin Jeedom Connect, côté Jeedom : vos appareils, vos widgets et ce que l'application affiche."
---

Le plugin est la partie de Jeedom Connect installée **dans Jeedom**. C'est lui qui connaît vos appareils, vos widgets et le contenu de chaque page ; l'application affiche ce qu'il lui donne.

Une fois en place, vous n'y revenez que pour les réglages qui concernent Jeedom : beaucoup de choses se font aussi [dans l'application](/docs/documentation/app).

<LinkCards>
  <LinkCard to="/docs/documentation/plugin/plugin-config" icon="cog-outline" title="Configurer le plugin">Les adresses de Jeedom, le websocket, les images, la localisation</LinkCard>
  <LinkCard to="/docs/documentation/plugin/equipment" icon="tablet-cellphone" title="Les appareils">Un équipement par téléphone, tablette ou ordinateur</LinkCard>
  <LinkCard to="/docs/documentation/plugin/equipment/deviceConfig" icon="view-dashboard-outline" title="L'assistant de configuration">Les menus, les pages et les widgets d'un appareil</LinkCard>
  <LinkCard to="/docs/documentation/plugin/equipment/commands" icon="information-outline" title="Commandes infos">Ce que Jeedom sait de l'appareil</LinkCard>
  <LinkCard to="/docs/documentation/plugin/equipment/actions" icon="gesture-tap-button" title="Commandes actions">Ce que Jeedom peut faire faire à l'appareil</LinkCard>
  <LinkCard to="/docs/documentation/plugin/outils" icon="wrench-outline" title="Entretien et dépannage">Vues d'ensemble, sauvegarde, logs, remise à zéro</LinkCard>
</LinkCards>

## La page du plugin {#page}

Dans Jeedom, ouvrez `Plugins` → `Communication` → `Jeedom Connect`.

<Figures>
  <Figure src="/img/plugin/home.webp" alt="La page principale du plugin : gestion, appareils, widgets et composants" width="760px">La page principale du plugin</Figure>
</Figures>

### Gestion {#gestion}

| Bouton | Ce qu'il fait |
|---|---|
| **Ajouter un Appareil** | Crée l'[équipement](./equipment/addEquipment.md) d'un téléphone, d'une tablette ou d'un ordinateur |
| **Ajouter un Widget** | Crée un [widget](/docs/documentation/widgets/creer) |
| **Ajouter un Composant** | Crée un [composant](/docs/documentation/widgets/composants) : texte, bouton, jauge... |
| **Création de widgets en masse** | Crée plusieurs widgets d'un coup, à partir des types génériques de vos équipements |
| **Notifications multiples** | Envoie une même notification à [plusieurs appareils](/docs/documentation/integration/notifications/configurer#plusieurs) |
| **Localisation** | Montre vos appareils sur [une carte](/docs/documentation/integration/geoloc/positions#localisation) |
| **Configuration** | Ouvre la [configuration du plugin](./configuration.md) |
| **Services de streaming** | Règle l'accès aux caméras et aux pages web [hors de la maison](/docs/documentation/integration/distance) |
| **Télécharger l'application** | Donne les liens des magasins d'applications |
| **Plus d'options** | Affiche les [outils d'entretien](./outils.md) |

Deux boutons n'apparaissent que s'il y a quelque chose à corriger : **Erreur** (en rouge) et **Warning** (en orange). Voir [Widgets à corriger](./outils.md#corriger).

### Mes appareils {#appareils}

Cliquez sur un appareil pour ouvrir ses [réglages](./equipment/reglages.md). Trois boutons, sous son nom, font gagner du temps :

- le premier ouvre l'[assistant de configuration](./equipment/deviceConfig.md), pour les menus et les pages ;
- le deuxième règle ses [notifications](/docs/documentation/integration/notifications/configurer) ;
- le troisième choisit ses [lieux](/docs/documentation/integration/geoloc/lieux#plugin).

### Mes widgets et mes composants {#widgets}

Tous vos widgets sont là, qu'ils soient affichés sur un appareil ou non. Cliquez sur l'un d'eux pour le modifier.

- **Rechercher** retrouve un widget par son nom ou par son numéro (`id`), affiché au survol de la souris.
- **Tri** les range par pièce, par nom ou par type ; **Filtre** ne garde qu'un type.
- Un widget **grisé** est désactivé : l'application ne l'affiche pas.

## Que voulez-vous faire ? {#besoins}

| Vous voulez... | Voir |
|---|---|
| Installer l'application sur un nouveau téléphone | [Ajouter un appareil](./equipment/addEquipment.md) |
| Remplacer un téléphone sans tout refaire | [Changer d'appareil](./equipment/addEquipment.md#changer) |
| Donner les mêmes pages à toute la famille | [Copier la configuration](./equipment/addEquipment.md#copier) |
| Créer les menus et remplir les pages | [L'assistant de configuration](./equipment/deviceConfig.md) |
| Utiliser l'application hors de chez vous | [Les adresses de Jeedom](./configuration.md#adresses) |
| Masquer un menu ou changer de page depuis un scénario | [Commandes actions](./equipment/actions.md) |
| Changer un module sans refaire ses widgets | [Remplacer des commandes](/docs/documentation/widgets/commandes-jeedom#remplacer) |
| Garder une copie de vos widgets | [Sauvegarder et transférer](./outils.md#sauvegarder) |
| Comprendre pourquoi quelque chose ne marche pas | [Dépannage](./outils.md#depannage) |
