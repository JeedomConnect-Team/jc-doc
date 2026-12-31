---
title: Sécurité
keywords: ["mot de passe", "code PIN", "empreinte", "Face ID", "biométrie", "verrouiller l'application"]
---

<Figures>
  <Figure src="/img/app/prefSecurity.png" alt="La carte Sécurité" width="360px" />
</Figures>

Ces réglages protègent l'application sur cet appareil. Pour protéger une commande en particulier (confirmation, mot de passe, empreinte), utilisez les options de la commande dans la configuration du widget.

## Méthodes d'authentification

Les réglages `Authentification au démarrage`, `Sécuriser préférences` et `Sécuriser interface web` proposent les mêmes choix :

- **Aucun** ;
- **Empreinte biométrique** : empreinte ou visage enregistré sur l'appareil, avec son code de déverrouillage en secours. Grisé si aucune biométrie n'est disponible ;
- **Mot de passe** : le mot de passe de l'équipement, défini dans les [paramètres de l'équipement](/docs/documentation/plugin/equipment/reglages#utilisateur) du plugin. Grisé s'il n'est pas défini.

## Authentification au démarrage

Demande une authentification à l'ouverture de l'application, et à chaque retour au premier plan une fois passé le [délai de sécurisation](#délai-de-sécurisation). La ligne est grisée tant que l'application n'est pas connectée à Jeedom.

## Annuler sécurité si authentifié

Une fois l'authentification au démarrage réussie, les commandes protégées par empreinte ou par mot de passe s'exécutent sans la redemander.  
Les **confirmations** restent demandées. L'option n'a pas d'effet sans authentification au démarrage.

## Sécuriser préférences

Demande une authentification pour ouvrir les Préférences depuis le menu principal.

## Sécuriser interface web

Demande une authentification pour ouvrir l'interface web de Jeedom depuis le menu principal.

## Délai de sécurisation

Durée, en **secondes**, pendant laquelle une authentification reste valable :

- pour l'authentification au démarrage et les [sessions protégées](#sessions-protégées), le temps passé en arrière-plan avant qu'elle soit redemandée ;
- pour les préférences et l'interface web, le temps depuis la dernière authentification.

Avec `0` (par défaut), l'authentification est demandée à chaque fois.

## Sessions protégées

Choisit les sessions qui demandent une authentification pour être ouvertes. La ligne n'apparaît que s'il y a plusieurs sessions ou plusieurs Jeedom. Voir [Sessions protégées](/docs/documentation/app/multiJeedom#sessions-protégées).

## Verrouiller interface

Désactive l'appui long sur les menus, les groupes et les widgets : ils ne peuvent plus être modifiés, déplacés ou retirés par erreur. Les widgets restent utilisables.  
Les écrans de gestion des Préférences restent accessibles : pour les bloquer aussi, activez `Sécuriser préférences`.
