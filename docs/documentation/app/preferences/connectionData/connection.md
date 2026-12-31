---
title: Connexions et sessions
keywords: ["websocket", "polling", "http", "déconnecter", "se déconnecter"]
---

`Préférences` → **Connexions et sessions** montre à quels Jeedom l'application est connectée, et permet de choisir la session affichée.

<Figures>
  <Figure src="/img/app/connections.png" alt="Connexions et sessions" width="360px" />
</Figures>

## Jeedom connectés

Chaque Jeedom est affiché avec le nom de son équipement et l'état de sa connexion :

| Pastille | État |
|---|---|
| Verte | Connecté |
| Orange | Connexion en cours |
| Rouge | Déconnecté, ou injoignable (l'application réessaie toute seule) |
| Grise | En veille : ce Jeedom n'est pas utilisé par la session affichée |

Pour le Jeedom affiché, l'état précise le mode de connexion : `WebSocket`, `SSE` ou `Polling` ([voir plus bas](#connexion-par-websocket)).

- **Appuyer sur un Jeedom** ouvre ses [informations et ses réglages](#détails-dun-jeedom).
- **Ajouter un Jeedom** se connecte à un autre Jeedom, ou à un autre équipement du même Jeedom, sans quitter celui en place ([détails](/docs/documentation/app/multiJeedom#ajouter-un-jeedom)).
- **Jeedom de l'appareil** choisit, avec plusieurs Jeedom, celui qui reçoit la position et les infos de l'appareil ([le rôle de chaque Jeedom](/docs/documentation/app/multiJeedom#le-rôle-de-chaque-jeedom)).
- **À reconnecter** : Jeedom retrouvé dans une [sauvegarde](/docs/documentation/app/multiJeedom#sauvegarde-et-restauration), mais sans identifiants utilisables. Appuyez dessus pour vous reconnecter, ou sur la croix pour l'oublier.

## Sessions

Une [session](/docs/documentation/app/multiJeedom#les-sessions) est une mise en page complète (menus, pages, widgets) de l'équipement. Appuyez sur une session pour l'afficher.

- Le **crayon** la renomme et la **corbeille** la supprime. La session principale ne peut pas être supprimée.
- **Ajouter une session** en crée une vide, ou une copie d'une session existante.
- Un **cadenas** signale une [session protégée](/docs/documentation/app/multiJeedom#sessions-protégées).

Seul un administrateur de Jeedom peut ajouter, renommer ou supprimer des sessions.

## Détails d'un Jeedom

### Informations sur la connexion

<Figures>
  <Figure src="/img/app/connection1.png" alt="Les informations de la connexion" width="360px" />
</Figures>

Le bouton <img src="https://fonts.gstatic.com/s/i/materialicons/qr_code/v12/24px.svg" width="20" zoom="false" /> télécharge sur votre appareil le QR code de connexion à l'équipement. Il donne accès à votre Jeedom : ne le partagez pas.

| Ligne | Contenu |
|---|---|
| **Jeedom** | Nom du serveur, défini dans Jeedom (`Configuration` / `Général` / `Nom de votre Jeedom`) |
| **Type de connexion** | `WebSocket` ou `Http` |
| **Adresse** | Adresse utilisée en ce moment (interne ou externe) |
| **Equipement** | [Équipement](/docs/documentation/plugin/equipment/add-equipment) auquel l'application est connectée |
| **Utilisateur** | Utilisateur Jeedom rattaché à l'équipement |

### Paramètres de connexion

<Figures>
  <Figure src="/img/app/connection2.png" alt="Les réglages de la connexion" width="360px" />
</Figures>

Pour un Jeedom qui n'est pas affiché, la page propose aussi **Afficher ce Jeedom**, mais pas *Changer d'équipement*.

#### Se déconnecter

Déconnecte l'application de l'équipement. Si d'autres Jeedom sont connectés, l'application affiche le suivant ; sinon elle revient à l'écran de connexion.  
`Supprimer les données` efface aussi les données de Jeedom gardées sur l'appareil.  
Pour utiliser un autre Jeedom, inutile de vous déconnecter : [ajoutez-le](/docs/documentation/app/multiJeedom#ajouter-un-jeedom).

#### Changer d'équipement

Reconnecte l'application à un autre équipement du même Jeedom, à la place de celui-ci. Si cet équipement est déjà utilisé par un autre appareil, l'application propose de le détacher.  
Pour garder les deux, utilisez plutôt [Ajouter un Jeedom](/docs/documentation/app/multiJeedom#ajouter-un-jeedom).

#### Connexion par websocket

Utilise le websocket pour recevoir les changements d'état. Le démon du plugin doit être démarré. Désactivé, l'application utilise une connexion http classique (SSE), qui convient dans la plupart des cas.

#### Connexion par polling

Interroge Jeedom à intervalles réguliers au lieu d'attendre ses messages. À activer si les états ne se mettent pas à jour dans l'application. Le websocket doit être désactivé.
