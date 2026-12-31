---
title: Sessions et multi Jeedom
keywords: ["plusieurs Jeedom", "plusieurs utilisateurs", "enfants", "changer de Jeedom"]
---

JeeConnect sait :

- afficher **plusieurs mises en page** (des *sessions*) sur un même téléphone, et passer de l'une à l'autre en deux appuis : une session pour tous les jours, une pour les vacances, une plus simple à prêter aux enfants...
- se connecter à **plusieurs Jeedom** : la maison, le chalet, le bureau, un Jeedom de test...
- **mélanger les widgets de plusieurs Jeedom** sur une même page : la chaudière du chalet à côté des lumières de la maison.

:::info Prérequis
- Plugin et application en version **1.31.0** ou plus récente : mettez à jour les deux.
- Créer, renommer ou supprimer une session est réservé aux **administrateurs Jeedom** (l'utilisateur de l'équipement doit avoir le profil administrateur).
:::

## Les notions

![Un téléphone relié à deux Jeedom, avec leurs équipements et leurs sessions](/img/multiJeedom/concepts.svg)

| Notion | Ce que c'est |
|---|---|
| **Jeedom** | Un serveur Jeedom : la maison, le chalet... |
| **Équipement** | L'équipement JeeConnect créé dans le plugin pour votre téléphone. Un équipement = un appareil : sur chaque Jeedom où vous connectez le téléphone, il a son propre équipement. |
| **Session** | Une mise en page de l'équipement : menus du bas et du haut, pages, widgets placés, personnalisations. Chaque équipement a au moins sa **session principale** (« Principale » par défaut) et peut en avoir d'autres. |

Le téléphone affiche **un Jeedom et une de ses sessions à la fois**. Les widgets eux-mêmes (leur nom, leurs commandes, leurs options) sont définis une fois dans le plugin : une session ne fait que les placer dans ses pages. Un même widget peut donc apparaître dans plusieurs sessions, et le modifier le modifie partout.

:::tip Exemple
Paul a un équipement « Téléphone de Paul » sur le Jeedom de la maison, avec trois sessions :

- **Principale**, pour tous les jours ;
- **Vacances**, avec l'alarme, les caméras et la simulation de présence en première page ;
- **Enfants**, réduite à quelques lumières et volets, pour prêter son téléphone.

Il a aussi un équipement sur le Jeedom du chalet, et a ajouté le widget de la chaudière du chalet dans sa session Principale.
:::

## Les sessions

### Créer, renommer, supprimer une session

**Dans le plugin** : page de l'équipement, partie *Paramètres*, ligne **Sessions** :

- la liste déroulante choisit la session sur laquelle agissent les boutons qui suivent (voir [Configurer une session](#configurer-une-session)) ;
- chaque session y est suivie de son nombre de widgets, comme dans le sélecteur de sessions de l'application et dans `Préférences` → `Connexions et sessions` ;
- le bouton **+** ajoute une session : **vide**, ou **copie** d'une session existante (menus, widgets et personnalisations) ;
- le **crayon** la renomme ;
- la **corbeille** la supprime (la session principale ne peut pas l'être) ;
- avec plusieurs sessions, le texte « Affichée dans l'application » indique celle que le téléphone affiche en ce moment ;
- le bouton **Afficher** (téléphone) fait afficher la session choisie par l'appareil, sans le toucher : voir [Changer de session depuis le plugin](#changer-de-session-depuis-le-plugin).

**Dans l'application** : `Préférences` → `Connexions et sessions`, carte **Sessions** :

- **Ajouter une session** : un nom, puis le contenu, *Vide* ou *Copie de « ... »* ;
- le crayon renomme la session, la corbeille la supprime.

:::caution Supprimer une session
Ses menus, sa mise en page et ses personnalisations sont supprimés définitivement. Les widgets eux-mêmes restent dans le plugin. Si c'était la session affichée, l'application affiche la session principale.
:::

### Configurer une session

Dans le plugin, choisissez d'abord la session dans la liste **Sessions**. Les boutons de la page de l'équipement agissent alors sur elle :

- **Assistant** : les menus, pages et widgets de cette session ([détails de l'assistant](/docs/documentation/plugin/equipment/deviceConfig)). Son titre rappelle la session : « Équipement > session ».
- **Exporter** : le fichier de configuration de cette session.
- **Importer** : demande dans quelle session importer, une session existante ou une nouvelle.
- **Copier vers** : copie la session entière vers d'autres équipements. Elle remplace, après confirmation, leur session du même nom (majuscules et espaces ignorés), ou crée une nouvelle session de ce nom. L'option *Inclure les perso* copie aussi les personnalisations.

Dans l'application, tout ce que vous modifiez (menus, pages, personnalisations, grilles) concerne la session affichée.

### Changer de session

Le **sélecteur de sessions** liste les sessions de chaque Jeedom connecté. Il s'ouvre :

- depuis le **menu** (icône en haut à gauche) : avec plusieurs sessions, la ligne « Connecté sur » affiche le nom de la session et ouvre le sélecteur ;
- depuis le bouton **Sessions** de la barre du haut, à cocher dans `Préférences` → [Boutons de la barre du haut](/docs/documentation/app/apparence/barre-du-haut#boutons-de-la-barre-du-haut) (il n'apparaît que s'il y a un choix) ;
- depuis `Préférences` → `Connexions et sessions`, en appuyant sur une session.

Après le changement, l'application revient à la première page de la session choisie.

#### Changer de session depuis le plugin

Sur la page de l'équipement, choisissez la session dans la liste **Sessions**, puis appuyez sur **Afficher**. Le bouton n'apparaît que si l'équipement a plusieurs sessions et que la session choisie n'est pas déjà affichée.

- Application ouverte : elle passe sur cette session en quelques secondes, revient à sa première page et l'indique par un message « Session « ... » affichée depuis Jeedom ».
- Application fermée ou en arrière-plan : elle s'ouvrira sur cette session.
- Une [session protégée](#sessions-protégées) reste verrouillée : l'application demande de la déverrouiller.
- Une [session au démarrage](#session-au-démarrage) choisie dans l'application reste prioritaire au lancement suivant.

Pour changer de session automatiquement (par exemple une tablette qui passe sur la session « Nuit » le soir), utilisez dans un scénario la commande action **Session** de l'équipement. La commande info **Session affichée** donne le nom de la session affichée. Voir [Commandes infos](/docs/documentation/plugin/equipment/commands).

### Ce qui change avec la session

| Propre à chaque session | Commun à toutes les sessions de l'équipement |
|---|---|
| Menus du bas et du haut, pages | Les widgets eux-mêmes (définis dans le plugin) |
| Place des widgets dans les pages et les groupes | Les commandes de l'équipement |
| Personnalisations des widgets | Les notifications |
| Disposition des [grilles avancées](./mise-en-page/grille-avancee.md) (enregistrée sur le téléphone) | La géolocalisation et les zones |
| | Le mot de passe de l'équipement |

:::note
- **Android Auto, CarPlay et les contrôles d'appareils Android** utilisent toujours la session principale.
- Les **raccourcis Android** vers une page ou un widget, et le réglage de la page par défaut, ne dépendent pas encore de la session.
:::

### Session au démarrage

`Préférences` → `Comportement` → **Session au démarrage** :

- **Dernière affichée** (par défaut) : l'application s'ouvre sur la session affichée en dernier ;
- ou une session précise, de n'importe quel Jeedom connecté.

Le réglage n'apparaît que s'il y a un choix (plusieurs sessions ou plusieurs Jeedom).

### Sessions protégées

`Préférences` → `Sécurité` → **Sessions protégées** : cochez les sessions dont l'ouverture doit demander une authentification. C'est l'empreinte, le visage ou le code du téléphone quand il en a un, sinon le **mot de passe de l'équipement** sur ce Jeedom (défini dans le plugin). Une session dont le Jeedom n'a ni l'un ni l'autre ne peut pas être protégée.

- Une session protégée est déverrouillée jusqu'à la fermeture de l'application, ou jusqu'à son retour après plus que le *Délai de sécurisation* en arrière-plan.
- Si l'application s'ouvre sur une session verrouillée, un écran propose **Déverrouiller** ou **Changer de session**.
- Modifier la liste des sessions protégées demande aussi une authentification.

:::caution Limites
- La protection est propre au téléphone : elle n'est pas enregistrée dans le plugin.
- Elle protège l'ouverture de la session dans l'application, pas les notifications, raccourcis Android, tuiles de réglages rapides ni l'affichage en voiture qui viendraient de cette session.
:::

## Multi Jeedom

### Ajouter un Jeedom

Créez d'abord, dans le plugin du nouveau Jeedom, un [équipement](/docs/documentation/plugin/equipment/add-equipment) pour votre téléphone.

Puis dans l'application : `Préférences` → `Connexions et sessions` → **Ajouter un Jeedom** (ou depuis le sélecteur de sessions). L'écran de connexion s'ouvre et propose :

- **Scanner le QR code** de l'équipement (affiché sur sa page dans le plugin), le plus simple : rien à saisir. **QR code depuis une image** lit un QR code enregistré dans vos photos ;
- **Saisir l'adresse** : adresse de Jeedom (celle de votre navigateur), puis utilisateur et mot de passe, le code de double authentification s'il est activé, et enfin le choix de l'équipement ;
- **Un autre équipement de « ... »**, pour un utilisateur administrateur d'un Jeedom déjà connecté : la liste de ses équipements, sans rien saisir (même adresse, même utilisateur).

**Annuler**, ou le bouton retour du téléphone, revient où vous étiez, sur le Jeedom affiché avant.

:::note Choix de l'équipement
- Un équipement déjà connecté sur ce téléphone est grisé.
- Un équipement attaché à un autre appareil est grisé pour un utilisateur simple. Pour un administrateur, il est détaché de cet appareil au moment de la connexion.
- Un équipement déjà connecté que vous scannez par QR code est simplement affiché.
:::

### Un Jeedom affiché à la fois

L'application affiche un Jeedom, et l'une de ses sessions. Choisir dans le sélecteur une session d'un autre Jeedom affiche cet autre Jeedom. Chaque Jeedom garde sur le téléphone ses propres données (configuration, dernières valeurs, réglages qui le concernent) : passer de l'un à l'autre est rapide et ne perd rien.

### Le rôle de chaque Jeedom

Le Jeedom affiché change quand vous le décidez. D'autres fonctions restent attachées à un Jeedom choisi une fois pour toutes :

| Rôle | Ce qu'il reçoit | Où le choisir |
|---|---|---|
| **Jeedom affiché** | Ce que vous voyez et touchez dans l'application | Sélecteur de sessions |
| **Jeedom de l'appareil** | La position et les zones de [géolocalisation](/docs/documentation/integration/geoloc), les infos du téléphone (batterie, réseau...), le nombre de pas, les SMS ([service](/docs/documentation/integration/service)) | `Préférences` → `Connexions et sessions` → **Jeedom de l'appareil**. Par défaut, le premier Jeedom connecté. |
| **Jeedom de la voiture** | Les favoris affichés dans [Android Auto et CarPlay](/docs/documentation/integration/car) | `Préférences` → `Voiture` → **Jeedom de la voiture**. Par défaut, le Jeedom de l'appareil. |

Les autres fonctions suivent chaque Jeedom :

- **Notifications** : chaque Jeedom envoie les siennes. Une réponse ou une action part vers le Jeedom qui a envoyé la notification. Une notification qui ouvre une page affiche d'abord son Jeedom.
- **Tuiles de réglages rapides** (Android) : chaque tuile garde le Jeedom affiché au moment où elle a été configurée.
- **Contrôles d'appareils** (Android) : ils listent les widgets de tous les Jeedom connectés.
- **Raccourcis Android** : chacun garde le Jeedom affiché au moment de sa création.

:::note Voitures avec Android intégré
L'application installée dans la voiture (Android Automotive) se connecte elle-même, à un seul Jeedom : elle n'est pas concernée par ces réglages.
:::

### Se déconnecter d'un Jeedom

- **Un Jeedom non affiché** : `Préférences` → `Connexions et sessions` → appuyez sur ce Jeedom → **Se déconnecter**. Le Jeedom affiché ne change pas.
- **Le Jeedom affiché** : `Préférences` → `Connexions et sessions` → appuyez sur ce Jeedom → **Se déconnecter**. L'application affiche le Jeedom suivant. C'était le dernier ? Retour à l'écran de connexion.

Les données de ce Jeedom sur le téléphone sont supprimées. Son équipement reste dans le plugin : détachez-le depuis le plugin si un autre appareil doit l'utiliser. Si c'était le Jeedom de l'appareil, le Jeedom affiché prend ce rôle.

## Widgets d'un autre Jeedom dans une page

Une session peut contenir des widgets d'un autre Jeedom connecté sur le téléphone, mélangés aux siens.

![Une session du Jeedom Maison qui contient le widget Chaudière du Jeedom Chalet](/img/multiJeedom/mixedSession.svg)

La session ne contient qu'une **référence** au widget : le widget et ses commandes restent sur son Jeedom. Tant que l'application est ouverte, le téléphone garde une connexion avec chaque Jeedom utilisé par la session affichée, en plus de celle du Jeedom affiché. Les états s'y mettent à jour en temps réel, et les commandes partent directement vers le bon Jeedom.

### Ajouter un widget d'un autre Jeedom

1. Dans l'application, ouvrez [le contenu de la page](./mise-en-page/contenu.md#ajouter) ou du groupe, puis touchez **Widgets**.
2. En haut de la liste, choisissez le **Jeedom** : « Ce Jeedom » ou un autre Jeedom connecté.
3. Cochez les widgets voulus et validez, puis enregistrez avec la disquette.

Ce Jeedom doit être joignable à ce moment-là. Pour un utilisateur non administrateur, la liste propose les widgets de la dernière mise en page de ce Jeedom vue sur ce téléphone.

Dans l'assistant du plugin, ces widgets apparaissent comme un bloc **« Widget de ... »** : vous pouvez le déplacer ou le supprimer, pas le modifier. Pour modifier le widget lui-même, faites-le sur son propre Jeedom.

### Quand un Jeedom est injoignable

Chaque Jeedom est joint séparément : un Jeedom injoignable ne bloque jamais les autres.

- Ses widgets gardent leur dernier état, grisés, avec un petit nuage barré.
- Leurs commandes échouent avec « ... est injoignable ».
- La barre « hors connexion » ne concerne que le Jeedom affiché.

L'application vérifie à chaque changement de réseau (Wi-Fi, données mobiles) quelle adresse de chaque Jeedom utiliser, locale ou externe.

## Conditions sur les commandes d'un autre Jeedom

Les conditions de l'application peuvent aussi tester une commande d'un autre Jeedom connecté :

- visibilité des widgets, des menus et des sections ;
- badges (visibilité et couleurs) ;
- fonds d'écran conditionnels de l'application.

Dans l'éditeur de la condition, le bouton **Commande** demande d'abord le Jeedom, puis l'objet, l'équipement et la commande. La commande s'affiche alors sous la forme `#Chalet:[Objet][Équipement][Commande]#`. Une commande sans nom de Jeedom, `#[Objet][Équipement][Commande]#`, est celle du Jeedom du widget.

:::note
- Ces conditions se créent dans l'application, pas dans le plugin.
- Les images d'état, les fonds de widgets et les formats de texte ne lisent que les commandes du widget.
- Tant que ce Jeedom n'a jamais été joint, la condition est fausse. S'il devient injoignable, la dernière valeur connue est gardée.
:::

## Préférences → Connexions et sessions

Cet écran résume et gère les Jeedom et les sessions du téléphone.

**Carte Jeedom connectés** : chaque Jeedom avec son état.

| Pastille | État |
|---|---|
| Verte | Connecté (Jeedom affiché), ou connecté pour les widgets de la session affichée (autre Jeedom) |
| Orange | Connexion en cours |
| Rouge | Injoignable, nouvelle tentative en cours, ou déconnecté |
| Grise | En veille : Jeedom non utilisé par la session affichée |

Avec plusieurs Jeedom, chaque ligne indique aussi son rôle : *Affiché*, *Jeedom de l'appareil*, *Jeedom de la voiture*. Un appui sur un Jeedom ouvre ses détails :

- **Jeedom affiché** : la page de [connexion](/docs/documentation/app/preferences/connectionData/connection) (adresse, type de connexion, QR code, changer d'équipement, se déconnecter...) ;
- **autre Jeedom** : ses informations, **Afficher ce Jeedom**, ses réglages *websocket* / *polling* et **Se déconnecter**.

En dessous : les Jeedom **À reconnecter** après une restauration (voir plus bas), **Ajouter un Jeedom** et **Jeedom de l'appareil**.

**Carte Sessions** : les sessions de chaque Jeedom. Le bouton radio indique la session affichée, et des mentions précisent *Session principale*, *Affichée*, *Dernière affichée* (autre Jeedom), *Au démarrage*. Un cadenas marque les sessions protégées. Pour un administrateur : ajouter, renommer, supprimer.

:::tip Type de connexion modifié dans le plugin
Si vous activez ou désactivez le websocket ou le polling d'un équipement dans le plugin, l'application s'en aperçoit d'elle-même en une minute environ et se reconnecte avec le bon type.
:::

## Sauvegarde et restauration

La sauvegarde des préférences de l'application (`Préférences` → carte `Sauvegarde et restauration` → `Sauvegarder`) contient aussi la **liste des Jeedom connectés**, avec leurs identifiants de connexion, leurs réglages propres et les dispositions de leurs grilles. À la restauration sur un nouveau téléphone, ces Jeedom sont reconnectés tout de suite.

:::caution Gardez ce fichier pour vous
Il contient la clé API de chaque équipement, qui donne accès à ce Jeedom.
:::

- Un Jeedom dont la clé API a été régénérée depuis la sauvegarde est refusé par le plugin : déconnectez-vous de ce Jeedom, puis ajoutez-le à nouveau.
- Un Jeedom sans identifiants utilisables apparaît dans **À reconnecter** (sélecteur de sessions et `Connexions et sessions`) : un appui ouvre l'écran de connexion avec son adresse déjà saisie, la croix l'oublie.
- Les sessions elles-mêmes (menus, widgets, personnalisations) sont dans le plugin : elles sont sauvegardées avec Jeedom, pas avec le téléphone.

## Limites actuelles

- Les raccourcis Android vers une page ou un widget et la page par défaut ne dépendent pas encore de la session.
- Les sessions protégées ne protègent pas les notifications, raccourcis, tuiles ni l'affichage en voiture.
- Un widget d'un autre Jeedom s'ajoute depuis l'application uniquement, et ne peut pas avoir de personnalisations propres à cette page.
- Les écrans ouverts depuis un widget d'un autre Jeedom (détails, historique...) n'indiquent pas quand ce Jeedom est injoignable, et une commande envoyée pendant ce temps n'est pas mise en attente.
- La carte *Notifications dans la voiture* (`Préférences` → `Voiture`) modifie les notifications du Jeedom affiché.
- Une zone de géolocalisation modifiée sur le Jeedom de l'appareil pendant qu'un autre Jeedom est affiché n'est prise en compte qu'à son prochain affichage.
