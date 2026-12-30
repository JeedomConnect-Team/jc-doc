---
title: L'application
sidebar_label: Vue d'ensemble
pagination_label: L'application
description: "Se connecter, organiser ses pages, changer l'apparence et régler l'application JeeConnect."
---

**JeeConnect** affiche votre maison et la commande, depuis un téléphone, une tablette, un ordinateur ou une [voiture](/docs/documentation/integration/car). Vous choisissez les pages, ce qu'elles contiennent et leur apparence.

## Par où commencer

<Steps>

1. **[Connectez l'application](./connexion.md)** à Jeedom, avec le QR code de votre équipement.
2. **[Créez vos menus](./mise-en-page/menus.md)** : chaque menu est une page.
3. **[Remplissez vos pages](./mise-en-page/contenu.md)** avec des widgets, des composants et des groupes.
4. **[Choisissez la grille](./mise-en-page/grilles.md)** : l'application place les widgets pour vous, ou vous les placez vous-même.
5. **[Changez l'apparence](./apparence/index.md)** : couleurs, fond d'écran, barres et menus.

</Steps>

## Toute la rubrique

<LinkCards>
  <LinkCard to="/docs/documentation/app/connexion" icon="login" title="Première connexion">QR code ou adresse, choix de l'équipement</LinkCard>
  <LinkCard to="/docs/documentation/app/interface" icon="cellphone" title="Découvrir l'écran">Barre du haut, menus, gestes et raccourcis du clavier</LinkCard>
  <LinkCard to="/docs/documentation/app/mise-en-page" icon="grid" title="Organiser ses pages">Menus, contenu des pages, grille standard et grille avancée</LinkCard>
  <LinkCard to="/docs/documentation/app/apparence" icon="palette-outline" title="Changer l'apparence">Thème, fond d'écran, barre du haut, menus</LinkCard>
  <LinkCard to="/docs/documentation/app/pages/overview" icon="file-document-multiple-outline" title="Les pages toutes faites">Notifications, pièces, scénarios, batteries, santé...</LinkCard>
  <LinkCard to="/docs/documentation/app/preferences/overview" icon="cog-outline" title="Préférences">Tous les réglages, dans l'ordre de l'écran</LinkCard>
  <LinkCard to="/docs/documentation/app/multiJeedom" icon="account-switch" title="Sessions et multi Jeedom">Plusieurs mises en page, plusieurs Jeedom</LinkCard>
  <LinkCard to="/docs/documentation/widgets" icon="widgets" title="Les widgets">Les créer, les utiliser et les personnaliser</LinkCard>
</LinkCards>

## Ce qui est partagé, ce qui ne l'est pas {#partage}

| | Enregistré | Qui est concerné |
|---|---|---|
| Les **widgets** et les **composants** | Dans le plugin | Tous vos appareils |
| Les **menus** et le **contenu des pages** | Dans le plugin, avec l'[équipement](/docs/documentation/plugin/equipment/add-equipment) de l'appareil | Cet appareil, pour la [session](./multiJeedom.md#les-sessions) affichée |
| La **grille avancée** : place et taille des éléments | Dans l'application | Cet appareil, pour la session affichée |
| Le **thème** et les autres **préférences** | Dans l'application | Cet appareil |

Ce qui est dans l'application peut être copié dans Jeedom avec une [sauvegarde](./preferences/backup.md), pour le retrouver sur un nouveau téléphone.
