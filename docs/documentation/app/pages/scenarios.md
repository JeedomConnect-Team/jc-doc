---
title: Scénarios
sidebar_position: 3
---

La page **Scénarios** montre tous les scénarios de Jeedom, rangés dans leurs groupes. Vous n'avez pas besoin de créer un widget pour chacun.

<img src="../../../../img/app/pageScenarios.png" width="300" /> <img src="../../../../img/app/pageScenario.png" width="300" />

:::info
Cette page demande l'option **Accès scénarios** dans les [paramètres de l'équipement](/docs/documentation/plugin/equipment/add-equipment#la-partie-paramètres).
:::

## Utiliser la page

- **Ouvrir un groupe** : touchez-le. Une pastille indique combien de ses scénarios sont en cours. S'il n'y a qu'un groupe, il est déjà ouvert.
- **Lancer un scénario** : touchez son icône. Une coche confirme que Jeedom l'a bien reçu.
- **Voir un scénario** : touchez le reste de sa carte. La grande vue indique son état et son dernier lancement, avec un grand bouton pour le lancer ou l'arrêter.
- **Cartes ou vignettes** : le bouton de la barre du haut change la taille d'affichage.

En style [Classique](/docs/documentation/app/preferences/interface/widgetStyle), les groupes sont des volets à déplier et les scénarios ont l'apparence des widgets classiques.

## Désactiver un scénario ou lire ses logs

Touchez deux fois le scénario pour ouvrir sa [page de détails](/docs/documentation/app/pages/details) (ou utilisez le bouton en haut à droite de la grande vue).

<img src="../../../../img/app/pageScenarioDetails.png" width="300" />

La partie **Réglages** contient :

- **Actif**, pour activer ou désactiver le scénario (profil administrateur). Un scénario désactivé est grisé et porte la mention « Désactivé » ;
- **Logs d'exécution**, pour ouvrir son [log](/docs/documentation/app/pages/logs).

:::tip
Pour garder un scénario à portée de main sur une page, créez un widget [Scénario](/docs/documentation/plugin/types/widgets/scenario). Pour le lancer à une heure choisie, utilisez une [programmation](/docs/documentation/integration/programmation).
:::
