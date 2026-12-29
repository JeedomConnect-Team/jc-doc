---
title: Premier lancement
sidebar_position: 1
---


Après avoir [installé le plugin](/docs/documentation/intro#getStarted), [configuré celui-ci](/docs/documentation/plugin/plugin-config), et [ajouté un équipement](/docs/documentation/plugin/equipment/add-equipment), vous devez [installer l'appli](/download).

:::info
Spécifique ![Android](/img/android.svg) Android  
Après l'installation, le système vous demandera l'application à utiliser en tant qu'`Application d'accueil` (ou `launcher`).  
Si vous n'êtes pas certain de ce que vous faites, gardez votre launcher habituel.  
:::

Au premier lancement, l'application vous propose de vous connecter à Jeedom.

<img src="../../../img/app/login1.png" width="300" />

## Avec le QR code

C'est la méthode la plus simple : rien à saisir. Le QR code se trouve dans le plugin, sur la [page de votre équipement](/docs/documentation/plugin/equipment/add-equipment#la-partie-informations).

- **Scanner le QR code** : scannez-le avec l'appareil photo.
- **QR code depuis une image** : choisissez une image du QR code enregistrée sur votre appareil.

L'application se connecte directement à l'équipement du QR code.

## En saisissant l'adresse

Appuyez sur **Saisir l'adresse**. La connexion se fait en trois étapes.

### 1. Adresse de Jeedom

Entrez l'adresse que vous tapez dans votre navigateur pour ouvrir Jeedom, puis appuyez sur **Continuer**.

<img src="../../../img/app/loginAddress.png" width="300" />

### 2. Compte Jeedom

Entrez l'utilisateur et le mot de passe de Jeedom. Si la double authentification est activée pour cet utilisateur, l'application demande ensuite le code.

<img src="../../../img/app/login2.png" width="300" />

### 3. Équipement

Choisissez l'un des **équipements** créés dans le plugin.

<img src="../../../img/app/login3.png" width="300" />

- **Libre** : aucun appareil n'utilise cet équipement, vous pouvez le choisir.
- **Attaché avec ...** : un autre appareil l'utilise déjà. Un administrateur peut le détacher de cet appareil et le prendre ; pour un autre utilisateur, l'équipement est grisé.
- **Inactif** : l'équipement est désactivé dans Jeedom, il ne peut pas être choisi.

:::tip
Vous pouvez ensuite connecter d'autres Jeedom à la même application : voir [Sessions et multi Jeedom](/docs/documentation/app/multiJeedom).
:::
