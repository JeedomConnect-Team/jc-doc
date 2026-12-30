---
title: L'appareil dans Jeedom
sidebar_label: Vue d'ensemble
pagination_label: L'appareil dans Jeedom
description: "Ce que l'appareil dit à Jeedom, et ce que Jeedom peut lui faire faire."
---

import MovedAnchors from '@site/src/components/Widgets/MovedAnchors';

<MovedAnchors dir="integration/service" to={{
  'liste-des-déclencheurs-disponibles': 'android#declencheurs',
  'optimisation-batterie': 'android#batterie',
  'applications-dalarme': 'android#alarmes',
  steps: 'android#steps',
  streaming: 'camera-tablette',
  actions: 'actions',
}} />

Votre téléphone, votre tablette ou votre ordinateur devient un équipement comme un autre. Jeedom connaît sa batterie ou l'état de son écran, et peut y lancer des actions : lire un texte, allumer l'écran, jouer un son.

<Figures>
  <Figure src="/img/app/service.png" alt="La gestion du service sur Android" width="300px">Le service Android</Figure>
  <Figure src="/img/app/actions.png" alt="Les actions autorisées sur l'appareil" width="300px">Les actions autorisées</Figure>
</Figures>

<LinkCards>
  <LinkCard to="/docs/documentation/integration/service/android" icon="cellphone-cog" title="Service Android">Informations envoyées, déclencheurs, batterie, nombre de pas</LinkCard>
  <LinkCard to="/docs/documentation/integration/service/ordinateur" icon="monitor" title="Sur un ordinateur">Rester ouvert près de l'horloge, démarrer avec la session</LinkCard>
  <LinkCard to="/docs/documentation/integration/service/actions" icon="gesture-tap-button" title="Actions sur l'appareil">Faire parler, sonner, allumer... et choisir ce qui est permis</LinkCard>
  <LinkCard to="/docs/documentation/integration/service/camera-tablette" icon="cctv" title="L'appareil comme caméra">Diffuser sa caméra et détecter les visages</LinkCard>
</LinkCards>

## Comment ça marche {#principe}

- **De l'appareil vers Jeedom** : les **informations** arrivent dans les commandes de l'équipement. Un **déclencheur** décide du moment : l'écran s'allume, le chargeur est branché, ou toutes les 15 minutes. À chaque déclencheur, **toutes** les informations sont envoyées.
- **De Jeedom vers l'appareil** : les **actions** sont des commandes que vos scénarios lancent. Vous choisissez sur l'appareil celles que vous autorisez.

Pour que cela fonctionne tout le temps, l'application doit rester en route :

| | Ce qu'il faut activer |
|---|---|
| **Android** | Le [service](./android.md), qui fonctionne même quand l'application est fermée |
| **Ordinateur** | [Rester dans la zone de notification](./ordinateur.md), pour que fermer la fenêtre ne quitte pas l'application |
| **iPhone, iPad** | Rien : le système n'autorise pas de service. La batterie est envoyée quand l'application est ouverte, et les actions qui existent sur iPhone demandent qu'elle soit ouverte |

Les listes complètes : [Commandes infos](/docs/documentation/plugin/equipment/commands) et [Commandes actions](/docs/documentation/plugin/equipment/actions).

## Un exemple {#exemple}

Une tablette murale qui s'allume quand quelqu'un entre dans la pièce :

<Steps>

1. Sur la tablette, activez le **service** et autorisez l'action **Allumer l'écran**.
2. Dans Jeedom, créez un scénario déclenché par le détecteur de mouvement.
3. Ajoutez la commande `Allumer l'écran` de l'équipement de la tablette.

</Steps>
