---
id: geoloc
title: Géolocalisation
sidebar_position: 1
---

## Géolocalisation {#configGeofence}

Jeedom Connect dispose d'une fonction de Geofencing : définissez des lieux géographiques sur une carte et des commandes binaires seront créées dans votre équipement vous indiquant si l'appareil est dans ce lieu ou pas.

Commencez par ouvrir l'application et rendez-vous dans les Préférences, partie `Géolocalisation`, puis cochez `Activer le geofencing`.  
<img src='../../../img/app/geolocation.png' width='300px' />
<img src='../../../img/screen-geo1.png' width='200px' />
<img src='../../../img/screen-geo3.png' width='200px' />

Pour le bon fonctionnement du service, il est impératif d'accepter toutes les autorisations, en particulier la `Localisation` doit être sur `Toujours autoriser` (Android 10+)

Vous pouvez ensuite aller sur `Gestions des lieux`.

- Pour **définir une zone**, faites un appui long sur la carte puis donner un nom et un rayon (en mètres). Le binaire est immédiatement créé côté Jeedom.
- Pour **supprimer ou éditer une zone**, appuyez sur le marqueur puis sur le nom qui apparait.
- Pour **déplacer une zone**, faites un appui long sur le marqueur puis glisser.

Jeedom Connect possède aussi une fonction de Tracking (`Activer le tracking`) qui vous permet de connaitre à tout moment la position de votre appareil. Les coordonnées GPS (latitude,longitude) sont accessibles dans la commande `Position` de votre équipement.  

:::info Vos zones se mettent à jour en retard ?
C'est le fonctionnement normal du geofencing seul. Si vous avez besoin d'une réaction rapide, activez le tracking : [geofencing ou tracking, lequel choisir ?](#geofencingTracking)
:::

<br/>
<a name="configGeofence"></a>
Ces actions peuvent également être réalisées depuis le plugin, en utilisant la petite `cible` sous votre équipement, ou via le bouton `Personnaliser les Geofencing` sur la page de configuration de votre équipement JC :  

<img src='../../../img/JeedomConnect_geofencing_icon.png' width='200px' />
<br/><br/>  

Vous arrivez sur une nouvelle fenêtre qui vous donne accès à 2 infos :  

- la 1ère partie concerne les zones utilisées pour faire du geofencing déjà disponible sur votre équipement. Ces zones sont représentées en vert sur la carte.  
- La 2nd partie, permet de voir toutes les zones qui ont été créées sur le plugin et qui peuvent être partagées entre différents équipements (ce qui évite d'avoir à recréer une zone "Maison" sur tous les appareils !). Ces zones sont représentées en rouge sur la carte.  

<img src='../../../img/JeedomConnect_geofencing.png' width='600px' />

### Comment ajouter une zone ?

Cliquez sur la carte à l'endroit où vous désirez créer une zone puis sur le bouton `Créer une zone ici`. Celle-ci sera automatiquement ajoutée dans la partie `Tous les points disponibles`. Pour l'ajouter à votre équipement, il vous suffit de cliquer sur le petit `+` en bout de ligne, ce qui aura pour action de déplacer cette ligne sur votre équipement et de créer la commande correspondante dans votre équipement.

### Comment supprimer une zone de mon équipement ?

Cliquez sur l'icône `-` en bout de ligne, la zone est supprimée :

- de votre équipement, si c'est un point de la partie 'Mon équipement'
- de la configuration, si c'est un point de la partie 'Tous les points disponibles'. Dans ce dernier cas, cette zone ne sera plus proposée pour configurer un autre équipement.

### Comment centrer ma carte sur une zone ?

Cliquez simplement sur le dernier icone en forme de `pin`, la carte se centre automatiquement sur ce point

### Comment déplacer une zone ?

Les petits pin bleus utilisés pour caractériser la zone peuvent être déplacés. Cliquez sur le point à déplacer, allez au nouvel endroit désiré, relachez la souris, voilà le point est déplacé !  
Si vous connaissez les coordonnées GPS du nouveau point, vous pouvez également directement les saisir dans le tableau de droite, et la zone se mettra également à jour.

## Geofencing ou tracking : lequel choisir ? {#geofencingTracking}

| | Geofencing seul | Geofencing + tracking |
| --- | --- | --- |
| Entrée / sortie d'une zone | signalée par le système du téléphone, **souvent avec plusieurs minutes de retard** | calculée à chaque position envoyée |
| Commande `Position` | mise à jour surtout aux entrées et sorties de zone | mise à jour pendant les déplacements |
| Batterie | consommation très faible | consommation plus élevée pendant les déplacements |
| Adapté à | savoir si quelqu'un est présent ou absent, quand quelques minutes d'écart ne gênent pas | agir **au bon moment**, par exemple ouvrir un portail avant d'arriver |

### Pourquoi le geofencing réagit-il en retard ? {#geofencingDelay}

Avec le geofencing seul, ce n'est pas Jeedom Connect qui surveille votre position : c'est le système du téléphone (les services Google Play sur Android, iOS sur iPhone). Pour économiser la batterie, il ne la vérifie que de temps en temps.

- **Android** : Google annonce un délai de 2 à 3 minutes en moyenne, et jusqu'à 6 minutes quand le téléphone est resté longtemps immobile. Tant que le système croit le téléphone immobile, il réutilise l'ancienne position : l'entrée ou la sortie peut alors n'être détectée qu'à l'allumage de l'écran.
- **iOS** : une sortie n'est souvent signalée qu'environ 200 m après la limite de la zone.

Une fois l'entrée ou la sortie détectée, elle est envoyée aussitôt à Jeedom : ni l'application ni le plugin ne peuvent réduire ce délai.

:::warning
N'utilisez pas le geofencing seul pour une action qui doit avoir lieu à un moment précis (ouverture d'un portail ou d'un garage à votre arrivée). **Activez le tracking**, c'est la solution la plus fiable.
:::

### Le tracking {#tracking}

Le tracking s'active dans les préférences de l'application, `Géolocalisation / Activer le tracking`. La position est relevée régulièrement pendant vos déplacements, et le GPS est coupé quand le téléphone ne bouge plus. Sur Android, une notification est affichée pendant le suivi.

Le début d'un trajet dépend encore de la détection de mouvement du téléphone : un départ peut donc être vu avec un peu de retard. Une fois le suivi lancé, l'arrivée est détectée bien plus précisément qu'avec le geofencing seul.

Pour **limiter la consommation**, vous pouvez n'activer le tracking que lorsqu'il est utile, depuis un scénario, avec la commande `Modifier Préférences Appli` et le paramètre `Activer le tracking` ([voir les commandes](/docs/documentation/plugin/equipment/commands)). Par exemple :

- à la sortie de la zone `Travail` : activer le tracking ;
- à l'entrée dans la zone `Maison` : le désactiver.

### Améliorer le geofencing {#geofencingTips}

- Utilisez un rayon d'au moins **200 m** : plus la zone est petite, plus le risque d'un retard ou d'une détection manquée est grand.
- Sur Android, avec l'APK de GitHub seulement, l'option `Précision geofencing élevée` (`Géolocalisation / Paramètres avancés`) améliore la réactivité pendant un déplacement, mais reste **moins fiable que le tracking** pour une consommation comparable pendant les déplacements : préférez le tracking.
- Vérifiez les autorisations : localisation sur `Toujours autoriser`, position exacte activée et, sur Android, économie de batterie désactivée pour Jeedom Connect. Si l'accès à la position est réduit, un avertissement s'affiche dans la partie `Géolocalisation` des Préférences de l'application ; appuyez dessus pour ouvrir les réglages du téléphone.

### Paramètres avancés {#advanced}

Ces réglages se trouvent dans `Préférences` → `Géolocalisation` → `Paramètres avancés`, accessibles une fois le geofencing activé. Les valeurs par défaut conviennent dans la plupart des cas.

| Réglage | Effet | Par défaut |
| --- | --- | --- |
| **Précision** | Précision demandée au téléphone : haute, moyenne, faible ou très faible. Plus elle est haute, plus la batterie est sollicitée | Haute |
| **Distance** | Distance à parcourir, en mètres, entre deux positions | 10 |
| **Désactiver l'élasticité** | Par défaut, la distance entre deux positions augmente avec la vitesse. Cette option la garde fixe | Non |
| **Multiplicateur d'élasticité** | Règle cette augmentation : plus il est élevé, moins il y a de positions à grande vitesse | 1 |
| **Intervalle de mise à jour** *(Android)* | Temps entre deux positions, en millisecondes. Utilisé seulement si la distance est à 0 | 1000 |
| **Points d'enregistrements** | Positions gardées sans réseau ([détails](#maxRecords)) | Illimité |
| **Précision geofencing élevée** *(Android, APK de GitHub)* | Zones plus réactives, au prix de la batterie ([détails](#geofencingTips)) | Non |
| **Debug** | Émet un son à chaque changement d'état, pour vérifier le fonctionnement | Non |
| **Accès aux logs** | Affiche le journal de la géolocalisation, utile pour une demande d'aide | |

## Positions reçues par Jeedom {#positions}

Le téléphone n'envoie pas toujours sa position du moment : il peut renvoyer une position gardée en cache par le système (par exemple quand l'application est relancée en arrière-plan), des positions enregistrées sans réseau, ou une position peu précise. Le plugin trie donc ce qu'il reçoit :

| Position reçue | Historique | Commandes `Position` / `Distance` | Zones |
| --- | --- | --- | --- |
| Récente et précise | ✅ | mises à jour | mises à jour |
| Envoyée en retard (plus de 5 minutes, par exemple sans réseau) | ✅ | mises à jour **sans déclencher** de scénario | inchangées |
| Déjà ancienne quand le téléphone l'a enregistrée, plus ancienne que la dernière reçue, ou imprécise (50 m et plus, 400 m et plus en voiture) | ✅ | inchangées | inchangées |

Chaque valeur est ajoutée à l'historique de sa commande (si elle est historisée) **à la date où la position a été relevée**, pas à la date de réception.

Les **entrées et sorties de zone** signalées par le système du téléphone (geofencing) sont appliquées à leur zone même si la position qui les accompagne est imprécise ou arrive en retard. Seule exception : une sortie dont la position est encore à l'intérieur de la zone est ignorée (seulement ajoutée à l'historique).

### Points d'enregistrements {#maxRecords}

Sans réseau, l'application garde les positions et les envoie à Jeedom au retour de la connexion. Le réglage `Points d'enregistrements` (`Géolocalisation / Paramètres avancés`) choisit combien en garder :

- `Illimité` (par défaut) : tout le trajet est envoyé, l'historique est complet ;
- `Le dernier seulement` : seule la dernière position est envoyée ;
- `Aucun` : les positions relevées sans réseau sont perdues.

## Localisation depuis le plugin {#localisation}

Il est possible de suivre la localisation de vos équipements JC.  
Pour cela :

- l'option de tracking doit être activée sur votre application JC, de façon à ce que votre position soit remontée au plugin
- sur chaque équipement (sur le plugin), vous devez cocher la case `Afficher la position sur la carte globale` (et vous avez la possibilité de personnaliser le repère utilisé sur la carte pour identifier cet équipement)

Ensuite il suffit de cliquer sur le bouton `Localisation` disponible sur la page principale du plugin pour accèder à la carte.

<img src='../../../img/JeedomConnect_localisation.png' width='600px' />

Cette même carte peut être affichée sous forme de widget (au sens Jeedom du terme). Pour se faire, vous devez cocher la case `Visible` sur cette fenêtre, et sélectionner sous quel objet le widget devra être affiché.  

En cliquant sur les icônes présents vous aurez accès à plus de détails sur la position : le nom, la dernière mise à jour, les coordonnées, la distance entre ce point et votre jeedom (cf la page de configuration du plugin) et un lien pour rejoindre directement cette position.
