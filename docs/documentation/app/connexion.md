---
title: Première connexion
description: "Connecter l'application à Jeedom, avec le QR code ou en saisissant l'adresse."
keywords: ["se connecter", "login", "identifiants", "mot de passe", "2FA", "double authentification", "connexion impossible", "adresse de Jeedom"]
---

:::info Avant de commencer
Il vous faut le [plugin installé](/docs/documentation/intro#getStarted) et [configuré](/docs/documentation/plugin/plugin-config), un [équipement](/docs/documentation/plugin/equipment/add-equipment) pour cet appareil, et [l'application](/download).
:::

Au premier lancement, l'application propose de vous connecter à Jeedom.

<Figures>
  <Figure src="/img/app/login1.png" alt="Écran de connexion" width="280px" />
</Figures>

## Avec le QR code

C'est la méthode la plus simple : il n'y a rien à saisir. Le QR code se trouve dans le plugin, sur la [page de votre équipement](/docs/documentation/plugin/equipment/reglages#informations).

- **Scanner le QR code** ouvre l'appareil photo.
- **QR code depuis une image** lit une image du QR code enregistrée sur votre appareil.

L'application se connecte directement à l'équipement du QR code.

## En saisissant l'adresse

Touchez **Saisir l'adresse**.

<Steps>

1. **Adresse de Jeedom.** Entrez l'adresse que vous tapez dans votre navigateur pour ouvrir Jeedom, puis touchez **Continuer**.
2. **Compte Jeedom.** Entrez l'utilisateur et le mot de passe de Jeedom. L'application demande ensuite le code de double authentification, si cet utilisateur en a une.
3. **Équipement.** Choisissez l'un des équipements créés dans le plugin.

</Steps>

<Figures>
  <Figure src="/img/app/loginAddress.png" alt="Saisie de l'adresse" width="230px">1. L'adresse</Figure>
  <Figure src="/img/app/login2.png" alt="Saisie du compte" width="230px">2. Le compte</Figure>
  <Figure src="/img/app/login3.png" alt="Choix de l'équipement" width="230px">3. L'équipement</Figure>
</Figures>

### Quel équipement choisir ?

| État | Signification |
|---|---|
| **Libre** | Aucun appareil ne l'utilise, vous pouvez le choisir |
| **Attaché avec ...** | Un autre appareil l'utilise déjà. Un administrateur peut le détacher de cet appareil et le prendre ; pour les autres utilisateurs, il est grisé |
| **Inactif** | Il est désactivé dans Jeedom et ne peut pas être choisi |

:::note Android demande une application d'accueil ?
Après l'installation, Android peut demander quelle application utiliser comme **application d'accueil** (*launcher*). Gardez la vôtre, sauf si vous voulez que JeeConnect remplace l'écran d'accueil, par exemple sur une tablette murale.
:::

## Et ensuite

- Vos pages sont vides ? [Créez vos menus](./mise-en-page/menus.md), puis [ajoutez-y des widgets](./mise-en-page/contenu.md).
- Vous avez plusieurs Jeedom ? La même application peut les [connecter tous](./multiJeedom.md).
