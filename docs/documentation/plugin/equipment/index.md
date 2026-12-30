---
title: Les appareils
sidebar_label: Vue d'ensemble
pagination_label: Les appareils
description: "Un équipement Jeedom par téléphone, tablette ou ordinateur : le créer, le régler, choisir ce qu'il affiche."
---

Chaque téléphone, tablette ou ordinateur qui utilise l'application a son **équipement** dans Jeedom, comme une lampe ou un capteur. Cet équipement contient tout ce qui est propre à l'appareil : ses pages, ses droits, ses notifications et ses commandes.

:::info La règle
**Un équipement = un appareil.** Pour deux téléphones, créez deux équipements : [copier la configuration](./addEquipment.md#copier) du premier évite de tout refaire.
:::

<Figures>
  <Figure src="/img/plugin/equipment.webp" alt="La page d'un équipement, avec ses réglages et son QR code" width="760px">La page d'un équipement</Figure>
</Figures>

<LinkCards>
  <LinkCard to="/docs/documentation/plugin/equipment/add-equipment" icon="qrcode" title="Ajouter un appareil">Créer l'équipement, scanner le QR code, changer d'appareil</LinkCard>
  <LinkCard to="/docs/documentation/plugin/equipment/reglages" icon="tune-variant" title="Réglages de l'équipement">Connexion, utilisateur, accès aux pages, position</LinkCard>
  <LinkCard to="/docs/documentation/plugin/equipment/deviceConfig" icon="view-dashboard-outline" title="L'assistant de configuration">Les menus, les pages et ce qu'elles contiennent</LinkCard>
  <LinkCard to="/docs/documentation/plugin/equipment/commands" icon="information-outline" title="Commandes infos">Batterie, position, écran, réseau, volume...</LinkCard>
  <LinkCard to="/docs/documentation/plugin/equipment/actions" icon="gesture-tap-button" title="Commandes actions">Changer de page, lire un texte, jouer un son...</LinkCard>
  <LinkCard to="/docs/documentation/app/multiJeedom" icon="account-switch" title="Sessions">Plusieurs mises en page pour un même appareil</LinkCard>
</LinkCards>

## Les onglets de l'équipement {#onglets}

| Onglet | Contenu |
|---|---|
| **Équipement** | Les [réglages](./reglages.md), l'assistant et le QR code |
| **Commandes Infos** | Ce que l'appareil [envoie à Jeedom](./commands.md) |
| **Commandes Position** | Sa position, et une commande par [lieu](/docs/documentation/integration/geoloc/lieux) |
| **Commandes Actions** | Ce que Jeedom peut [lui faire faire](./actions.md) |
| **Commandes Notifications** | Une commande par [notification](/docs/documentation/integration/notifications/configurer) créée |

## Ce qui est partagé, ce qui ne l'est pas {#partage}

| | Commun à tous les appareils | Propre à chaque appareil |
|---|:-:|:-:|
| Les [widgets](/docs/documentation/widgets) : nom, commandes, réglages | ✅ | |
| Les menus, les pages et ce qu'elles contiennent | | ✅ |
| La [personnalisation](/docs/documentation/widgets/apparence) d'un widget faite dans l'application | | ✅ |
| Les notifications, les lieux, les commandes | | ✅ |

Modifier un widget change donc son apparence partout ; le retirer d'une page ne concerne que cet appareil.
