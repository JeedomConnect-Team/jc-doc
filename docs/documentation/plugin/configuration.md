---
id: plugin-config
title: Configuration du plugin
sidebar_position: 1
---

La configuration du **Plugin** s'effectue depuis Jeedom : `Plugins` / `Communication` / `Jeedom Connect` / `Gestion` / `Configuration`.

## Logs et surveillance

![Logs](/img/plugin/plugin-logs.png)

En cas de problèmes, vous trouverez ici les logs du plugin. Activez le mode **Debug** pour plus d'informations.  
En usage normal, il est fortement conseillé de rester sur le niveau **Defaut**.

## Démon

![Démon](/img/plugin/plugin-daemon.png)

Jeedom Connect est équipé d'un démon qui permet d'établir la connexion en **Websocket** avec l'application.
:::note 
Vous pouvez désactiver le démon si aucun de vos équipements n'utilise le protocole **Websocket**.
:::

## Configurer l'accès à votre jeedom

![Configuration](/img/plugin/plugin-config.png)

Il y a plusieurs champs  pré-remplis que vous pouvez modifier. Des placeholder sont indiqués sur chacun d'entre eux. S'ils vous semblent corrects, inutile de les modifier.

- **Adresse http externe** : Indiquez ici votre adresse d'accès à Jeedom depuis l'extérieur de votre domicile.
- **Adresse http interne** : Adresse de Jeedom sur votre réseau local.

Les champs suivants ne servent que si au moins un équipement utilise le **Websocket** :

- **Connexion IPV6** : à cocher pour utiliser le protocole IPv6.
- **Port Websocket JC** : port utilisé par l'application pour se connecter (`8090` par défaut). Ne le modifiez que s'il est déjà pris par une autre application, puis redémarrez le démon.
- **Port Socket Démon** : port utilisé pour les échanges entre le démon et Jeedom (`58090` par défaut). Ne le modifiez que s'il est déjà pris par une autre application.
- **Adresse websocket externe** : adresse websocket accessible depuis l'extérieur (nécessite une [configuration de votre réseau](/docs/tutorials/connection)).
- **Adresse websocket interne** : adresse websocket sur votre réseau local.

:::info
Le websocket s'active ensuite **équipement par équipement**, avec la case `Activer la connexion par Websocket` de la [page de l'équipement](/docs/documentation/plugin/equipment/add-equipment#la-partie-paramètres). Il n'est pas compatible avec les DNS Jeedom.
:::

Pour les caméras qui utilisent le flux vidéo optimisé :

- **Port go2rtc** : `1984` par défaut. Ne le modifiez que si un autre programme utilise déjà ce port (Frigate, par exemple). go2rtc redémarre à la sauvegarde, et l'application prend en compte le nouveau port à sa prochaine connexion.

Si vous modifiez une adresse, il faudra bien sûr sauvegarder, puis re-générer les QR Code des équipements. En cas d'utilisation du HTTP, il faudra aussi redémarrer l'appli.

:::warning Attention
Pour le bon fonctionnement de l'application, il est essentiel que les adresses **http** soient correctement renseignées.
:::

## Personnaliser le plugin

![Personnalisation](/img/plugin/plugin-custom.png)

### Chemin pour les images perso

Vous avez la possibilité de personnaliser le chemin d'accès à vos images/icônes.  
Par défaut, les images personnalisées du plugin sont stockées sous `plugins/JeedomConnect/data/img/user_files/`.  
  
Vous pouvez choisir d'utiliser un autre emplacement en renseignant le champ `Chemin pour les images perso` le chemin d'accès au répertoire qui contient vos images et icônes personnels. 
:::caution

Le chemin ne dois PAS contenir la racine

> par exemple, si vous souhaitez utiliser le répertoire `/var/www/html/data/img/` alors indiquez : `data/img/` dans le champ  (attention au dernier `/`!)
:::

### Tri des widgets
Tri par défaut sur la page principale du plugin et dans l'assistant de configuration.

### Qr Code
#### Logo JC
Insère le logo JC à l'intérieur du qr code de chaque équipement.

#### Afficher sur page
Au survol d'un équipement, son QR Code est affiché en haut de la page principale du plugin.

### Création de widget

#### Mode strict
Impose que tous les types génériques nécessaires soient correctement configurés pour la création de widget en masse mais réduit le nombre d'erreur de l'assistant.

#### Mode expert
Permet de laisser l'utilisateur modifier les commandes manuellement.

### Logs

#### Plugin verbose
Affiche plus de logs que DEBUG
:::danger Attention
A n'utiliser qu'en cas de demande par un développeur
:::

#### Démon
Vous pouvez choisir un autre niveau de log pour le démon.

### Sauvegardes
Nombre de copies de sauvegarde de vos préférences applicatives que vous souhaitez conserver (de 1 à 30, ou toutes).



## Localisation

![Localisation](/img/plugin/plugin-localization.png)

**Latitude** et **Longitude** du point de référence. Il sert à :

- calculer la distance qui sépare chaque équipement de ce point (commande `Distance`) ;
- centrer les cartes à leur ouverture.

Sans valeur, le plugin prend les coordonnées de votre Jeedom, sinon celles de Paris.

## La Zone des Dangers

![Danger](/img/plugin/plugin-danger.png)

Les actions disponibles dans cette partie sont à utiliser avec précaution. Vous pouvez en effet perdre l'intégalité de vos configurations si vous ne faites pas attention à ce que vous faites.  

- **Réinitialiser** : efface les configurations de l'ensemble de vos équipements. Vous devrez donc redéfinir quels sont les widgets que vous souhaitez avoir sur chacun de vos équipements  
- **Supprimer** : remet à 0 l'intégralité du plugin. Vous perdrez TOUTES vos configurations et l'ensemble de vos widgets seront supprimés. (comme si vous installiez le plugin pour la première fois)  
- **Lister** : permet d'obtenir la liste des widgets (id) :
  - non-utilisés : existant mais rattaché à aucun équipement
  - non-existants : présent dans le fichier de configuration d'un équipement, mais non créé sur le plugin (mauvaise migration par exemple)
  - tous : liste le nombre de fois où un wigdet est utilisé (format => "widget ID" : "nombre d'utilisation")  
- **Exporter**/**Importer** : permet d'extraire l'ensemble de la configuration des widgets, ou les personnalisations, et de les réimporter sur une autre instance jeedom  
