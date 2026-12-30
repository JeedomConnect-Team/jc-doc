---
title: Les positions dans Jeedom
description: "Les commandes de la géolocalisation, comment le plugin trie les positions, et la carte de vos appareils."
---

Une fois la géolocalisation activée, l'équipement reçoit la position de l'appareil et l'indique dans plusieurs commandes, à utiliser dans vos scénarios.

## Les commandes {#commandes}

| Commande | Ce qu'elle contient |
|---|---|
| **Une commande par lieu** | 1 si l'appareil y est, 0 sinon |
| **Zone Actuelle** | Le nom du lieu où se trouve l'appareil, ou `Hors zone` |
| **Position** | `latitude,longitude`. L'altitude, l'activité et la batterie s'ajoutent dans les paramètres de l'équipement |
| **Distance** | La distance en mètres entre l'appareil et la maison (la position indiquée dans la configuration du plugin) |
| **Activité** | À l'arrêt, à pied, en courant, à vélo ou en voiture |

*Exemple* : un scénario déclenché par la commande `Maison` de chaque téléphone, qui passe la maison en mode *Absent* quand toutes valent 0.

## Quelles positions sont prises en compte ? {#positions}

Un appareil n'envoie pas toujours sa position du moment : elle peut être ancienne, enregistrée sans réseau ou peu précise. Le plugin trie ce qu'il reçoit, pour ne pas déclencher un scénario à tort.

| Position reçue | Historique | `Position` et `Distance` | Lieux |
|---|:-:|---|---|
| **Récente et précise** | ✅ | Mises à jour | Mis à jour |
| **Envoyée en retard** (plus de 5 minutes, par exemple sans réseau) | ✅ | Mises à jour **sans déclencher** de scénario | Inchangés |
| **Trop ancienne, dans le désordre ou imprécise** (50 m et plus, 400 m et plus en voiture) | ✅ | Inchangées | Inchangés |

Dans l'historique, chaque valeur est enregistrée **à la date où la position a été relevée**, pas à celle où Jeedom l'a reçue.

Les **entrées et sorties** signalées par le téléphone sont toujours appliquées à leur lieu, même si la position qui les accompagne est imprécise ou en retard. Une seule exception : une sortie dont la position est encore à l'intérieur du lieu est ignorée.

L'application n'envoie pas les positions du tracking connues à plus de 100 m près.

## Tous vos appareils sur une carte {#localisation}

Le bouton **Localisation** de la page du plugin montre où se trouvent vos appareils.

<Figures>
  <Figure src="/img/plugin/localisation.webp" alt="La carte de localisation des équipements" width="480px" />
</Figures>

<Steps>

1. **Activez le tracking** sur chaque appareil à suivre.
2. Dans la page de son équipement, cochez **Afficher la position sur la carte globale**. Vous pouvez y choisir son repère.
3. Ouvrez **Localisation**. Un clic sur un repère donne le nom de l'appareil, la date de sa position, sa distance et un lien pour s'y rendre.

</Steps>

Cochez **Visible** et choisissez un objet parent pour retrouver cette carte sur le dashboard de Jeedom. Dans l'application, le [widget Géolocalisation](/docs/documentation/widgets/types/geoloc) affiche la position d'un appareil.
