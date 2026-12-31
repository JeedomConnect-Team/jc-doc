---
title: Sur un ordinateur
description: "Garder JeeConnect ouvert sur Windows, macOS ou Linux, et relier l'ordinateur à Jeedom."
keywords: ["Windows", "macOS", "Linux", "PC", "Mac"]
---

Sur Windows, macOS et Linux, l'application peut rester ouverte sans fenêtre, sous la forme d'une petite icône près de l'horloge. L'ordinateur reste ainsi relié à Jeedom : notifications, informations et actions.

Tout se règle dans `Préférences` → `Démarrage et zone de notification` (`Démarrage et barre des menus` sur Mac).

## Rester relié à Jeedom {#fenetre}

| Réglage | Effet |
|---|---|
| **Rester dans la zone de notification** | Fermer la fenêtre garde l'application ouverte. Désactivé à l'origine |
| **Garder la connexion** | Les notifications et les actions arrivent même sans fenêtre. Activé à l'origine |
| **Titre** et **texte de l'icône** | Ce qui s'affiche en survolant l'icône. Le texte peut montrer une valeur de Jeedom |
| **Ouvrir avec Windows** (**à l'ouverture de session** ailleurs) | L'application démarre avec l'ordinateur |
| **Démarrer sans fenêtre** | Seule l'icône apparaît au démarrage |
| **Ouvrir les liens de JeeConnect** | Un lien `jeedomconnect://` d'une page ou d'un message ouvre l'application |

:::note
Certains bureaux Linux n'affichent pas ces icônes. Fermer la fenêtre la réduit alors ; pour quitter l'application, utilisez `Ctrl` + `Q`.
:::

## Ce que Jeedom sait de l'ordinateur {#infos}

La page montre l'état actuel : alimentation, réseau, stockage et écran. **Déclencheurs** choisit quand ces informations partent, et **Envoyer maintenant** les envoie tout de suite.

Dans l'équipement, vous retrouvez entre autres la session verrouillée ou non, l'écran, l'alimentation, le volume, le réseau et l'espace disque.

*Exemple* : baisser le chauffage du bureau quand la session est verrouillée depuis une demi-heure.

## Ce que Jeedom peut y faire {#actions}

Jouer un son, lire un texte, régler le volume, allumer ou éteindre l'écran, lancer un programme ou une commande. Les deux derniers sont **refusés à l'origine** : voyez [Actions sur l'appareil](./actions.md).
