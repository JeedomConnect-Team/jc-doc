---
title: Changelog
description: "Toutes les nouveautés et corrections de JeeConnect, version par version, pour l'application et le plugin Jeedom."
keywords: ["nouveautés", "versions", "mise à jour", "historique des versions", "corrections", "quoi de neuf"]
---

{/* Page lue aussi par l'application (« Quoi de neuf » après une mise à jour) et par les scripts de publication :
    dans une version, seulement des paragraphes, des puces, du gras et des liens. La mise en forme du site est
    faite par src/rehype/changelog.js. */}

# Changelog

Ce qui change dans JeeConnect, version par version. L'application et le plugin avancent ensemble : gardez [les deux à jour](/docs/documentation/intro#version-table).

<LinkCards>
  <LinkCard to="/download" icon="download" title="Mettre à jour l'application">Téléphone, tablette, ordinateur et voiture</LinkCard>
  <LinkCard to="/docs/help" icon="forum-outline" title="Un souci après une mise à jour ?">Les solutions courantes, et le forum</LinkCard>
</LinkCards>

## Version 2.0.2 (à venir)

**Menus**

- [Menu du bas](/docs/documentation/app/apparence/menus#menus-du-bas) : sa position et ses titres ont maintenant un choix automatique, selon l'écran. En bas en portrait, à gauche en paysage
- Fix position du menu et titres choisis qui n'étaient pas respectés sur un écran large

**Plugin**

- Fix installation des dépendances : elle échouait à chaque fois quand l'environnement Python du plugin était abîmé. Il est maintenant recréé automatiquement

## Version 2.0.1 (31/12/2026)

**Caméras**

- Widgets [Caméra](/docs/documentation/widgets/types/camera) et [Frigate](/docs/documentation/widgets/types/frigate) : nouvelle commande facultative « Arrêt du mouvement ». La caméra tourne tant que la flèche est maintenue et s'arrête quand vous la relâchez (application et plugin à jour)

**Widgets**

- Un élément masqué laisse sa place aux autres : grand widget, carte sans en-tête, thermostat, serrure...
- Les sous-titres longs et les textes de plusieurs lignes utilisent toute la place disponible, et les membres d'un groupe affichent leur sous-titre
- Détails d'un widget : l'historique n'apparaît plus deux fois, et il est placé après les informations
- Fix boutons coupés dans un widget peu haut
- Fix sous-titre contenant un calcul comme « value * 3.25 » : le calcul s'affichait au lieu du résultat
- Fix résumé de pièce en style Classique : un en-tête vide prenait de la place

**Affichage**

- Fix grille avancée sur iPhone et iPad : en paysage, la disposition du mode portrait était utilisée
- Fix grille avancée : la page d'une mise en page sans aucun menu avait perdu la place de ses widgets avec la 2.0.0
- Fix bas de page resté vide après avoir écrit un texte dans une fenêtre
- Fix listes de choix : les dernières lignes d'une liste courte pouvaient être cachées sur un téléphone
- Fix menus du haut : la pastille était coupée
- Fix journal de la localisation : les heures étaient décalées
- Mise à jour depuis GitHub (APK Android) : une notification « Mise à jour prête » reste affichée si la demande d'installation n'apparaît pas

## Version 2.0.0 (31/12/2026)

Plugin et application : mettez à jour les deux.

**L'application s'appelle désormais JeeConnect**

- Nouveau nom et nouveau moteur d'affichage : ouverture, défilement et animations plus fluides
- Rien à refaire après la mise à jour : vos Jeedom, vos pages et vos réglages sont repris, sans vous reconnecter.
- JeeConnect arrive aussi sur ordinateur, avec les mêmes pages, les mêmes widgets et les mêmes réglages que sur le téléphone ([téléchargement](/download))
- L'application parle maintenant aussi allemand et italien (Préférences → Langue)

**Nouveau : widgets dynamiques**

- Un nouveau style de widgets : toucher un widget ouvre une grande vue avec toutes ses commandes, glisser dessus règle l'intensité d'une lampe ou la position d'un volet, toucher son icône allume ou éteint. C'est le nouveau style par défaut : une présentation s'affiche après la mise à jour, et vous pouvez garder ou retrouver le style Classique à tout moment dans Préférences → Thème et interface → Apparence des widgets ([plus d'infos](/docs/documentation/widgets/apparence))
- Couleurs par famille de widgets (éclairage, chauffage, ouvrants...) : trois palettes, ou votre propre couleur pour une famille ou un seul widget
- Pages Pièces, Scénarios, Batteries, Santé, Plugins, Messages, Timeline et détails d'un widget redessinées pour ce style. Les pages [Batteries](/docs/documentation/app/pages/batteries), [Santé](/docs/documentation/app/pages/health) et [Plugins](/docs/documentation/app/pages/plugins) montrent d'abord ce qui est à surveiller ou à mettre à jour, et la page [Messages](/docs/documentation/app/pages/messages) range les messages par jour, avec un filtre par plugin. La page [Timeline](/docs/documentation/app/pages/timeline) montre l'activité des dernières 24 heures et reprend l'icône et l'état de vos widgets
- Une commande avec confirmation s'envoie en glissant un curseur, à la place de la fenêtre OK / Annuler

**Sur ordinateur (Windows, macOS, Linux)**

- Notifications et actions reçues tant que l'application est ouverte, même fenêtre fermée si elle reste près de l'horloge. Celles manquées sont affichées à l'ouverture suivante
- Batterie, réseau, volume, disque et session de l'ordinateur envoyés à Jeedom, et commandes de l'équipement pour agir sur l'ordinateur
- Écoute du mot-clé, démarrage avec l'ordinateur, raccourcis de l'application et déverrouillage par Windows Hello, Touch ID ou le mot de passe de la session
- L'application prévient quand une nouvelle version est publiée et l'installe. L'option « Installer sans demander » le fait toute seule quand la fenêtre est fermée ([plus d'infos](/docs/documentation/app/preferences/misc#updates))

**Pages redessinées**

- [Programmations](/docs/documentation/integration/programmation) : la liste montre d'abord la prochaine exécution, avec les programmations à venir, sur événement et désactivées. Tout se règle sur une seule page, et une phrase résume quand la programmation s'exécute
- Connexion : le QR code de l'équipement est proposé en premier, avec l'appareil photo ou depuis une image

**17 nouveaux widgets**

- [Serrure](/docs/documentation/widgets/types/lock) : verrouiller, déverrouiller, ouvrir la porte si la serrure le permet, avec l'état de la porte, la batterie et le dernier utilisateur
- [Porte de garage](/docs/documentation/widgets/types/garage) : ouvrir, arrêter, fermer, ou une seule commande à impulsion, avec l'ouverture ou la fermeture en cours
- [Sirène](/docs/documentation/widgets/types/siren) : déclencher, arrêter, tester, avec la batterie. Toucher son icône l'arrête, mais ne la déclenche jamais
- [Météo](/docs/documentation/widgets/types/weather) : température, conditions, humidité, vent, pluie, soleil et prévisions des 4 prochains jours. Dans le plugin, « Création automatique » remplit le widget depuis votre équipement météo grâce aux types génériques
- [Énergie](/docs/documentation/widgets/types/energy) : d'où vient et où va l'électricité entre les panneaux solaires, la batterie, le réseau et la maison, avec le bilan du jour (production, soutirage, injection, autoconsommation, autonomie). Fonctionne aussi avec un compteur seul
- [Tarif Tempo](/docs/documentation/widgets/types/tempo) : la couleur du jour et celle de demain (bleu, blanc, rouge), les heures creuses ou pleines en cours et les jours restants de la saison, à partir des plugins Rte Ecowatt Tempo ou EDF Tempo, ou de votre Linky
- [Qualité de l'air](/docs/documentation/widgets/types/air-quality) : CO2, particules, COV, CO et indice ATMO ou AQI, chacun sur son échelle de couleurs, avec le niveau de la plus mauvaise mesure
- [Ventilation](/docs/documentation/widgets/types/fan) : ventilateur ou VMC, avec les vitesses, l'oscillation et les modes
- [Chauffe-eau](/docs/documentation/widgets/types/water-heater) : température, consigne, eau chaude disponible, modes et consommation
- [Humidificateur](/docs/documentation/widgets/types/humidifier) ou déshumidificateur : humidité, consigne, réservoir à remplir ou à vider, modes
- [Vanne / arrosage](/docs/documentation/widgets/types/valve) : ouvrir, fermer, ouvrir pendant une durée, avec le débit, le volume et l'humidité du sol
- [Présence](/docs/documentation/widgets/types/presence) : qui est à la maison, avec la photo ou les initiales de chacun et le lieu des absents
- [Minuteur](/docs/documentation/widgets/types/timer) : temps restant qui défile, démarrer, mettre en pause, reprendre, annuler
- [Compteur](/docs/documentation/widgets/types/counter) : ajouter, enlever, remettre à zéro, avec un objectif
- [Télécommande](/docs/documentation/widgets/types/tv-remote) : navigation, volume, chaînes, lecture, clavier numérique et raccourcis
- [Agenda](/docs/documentation/widgets/types/calendar) : les événements du plugin Agenda de Jeedom, avec plusieurs agendas dans un même widget, et une page complète : planning, jour, 3 jours, semaine, mois et détail de chaque événement. Les administrateurs peuvent y ajouter, modifier et supprimer des événements
- [Robot](/docs/documentation/widgets/types/robot) aspirateur ou tondeuse : état, batterie, démarrer, mettre en pause, renvoyer à la base, localiser, pièces, programmes et modes, avec le robot qui se déplace dans la grande vue
- Aussi disponibles dans la voiture et les contrôles d'appareils Android (pour la sirène : l'arrêt seulement ; pour la météo : la température et les conditions actuelles ; pour l'énergie : les puissances du moment ; pour Tempo : les couleurs et la période en cours ; pour la ventilation, le chauffe-eau, l'humidificateur, la vanne et la télécommande : marche / arrêt seulement ; pour le robot : démarrer et retour à la base ; pour la qualité de l'air, la présence, le minuteur et le compteur : affichage seul ; pour l'agenda : l'événement en cours ou le prochain). Serrure et porte de garage sont aussi proposées dans les tuiles des réglages rapides
- Un téléphone resté sur une version plus ancienne de l'application affiche ces widgets comme un interrupteur (serrure, sirène), un portail (porte de garage), une température (météo), une puissance (énergie), un texte (Tempo, agenda, robot) ou, pour les autres, un interrupteur ou une simple valeur

**Volet : store à lamelles**

- Le widget [Volet](/docs/documentation/widgets/types/shutter#store-à-lamelles) peut aussi régler l'inclinaison des lamelles d'un store : au curseur, ou avec deux boutons ouvrir / fermer

**Affichage**

- Horloge de la barre du haut : les deux styles sont redessinés, avec la date, et ne sont plus coupés. Les boutons ne passent plus sous l'horloge
- La météo de l'horloge vient maintenant d'un de vos widgets Météo, quel que soit votre plugin météo, au choix dans l'application (Préférences → Barre du haut → Météo de l'horloge) ou dans le plugin. L'équipement choisi auparavant reste affiché tant que vous n'en changez pas ([plus d'infos](/docs/documentation/app/apparence/barre-du-haut#météo-de-lhorloge))
- Option « Affichage forcé » d'un widget : nouveau choix « Pleine largeur », une carte sur toute la ligne quel que soit le nombre de cartes par ligne
- Options des widgets : nombre de cartes par ligne réglable séparément en portrait et en paysage (automatique, ou de 1 à 4 cartes quelle que soit la largeur de l'écran, par exemple 2 cartes sur un téléphone en portrait). Ces deux réglages remplacent « Nombre max vignettes par colonne » ([plus d'infos](/docs/documentation/app/apparence/widgets#cartes-par-ligne))
- Fix composant Bouton : avec un arrière-plan « Aucun » ou transparent, un rectangle de la couleur du thème (noir en mode sombre) restait affiché derrière le bouton
- Fix pages Pièces, Scénarios et Batteries : en paysage, le bord droit passait sous la barre de navigation ou l'encoche du téléphone
- Fix grille avancée : un menu en mode de grille « Automatique » enregistré depuis le plugin ne suivait pas le réglage général « Grille avancée ». Si ce réglage est déjà activé chez vous, ces pages passent en grille avancée après la mise à jour ; pour en garder une en grille standard, choisissez « Standard » dans le mode de grille de son menu ([plus d'infos](/docs/documentation/app/mise-en-page/grille-avancee))

**JeeConnect dans la voiture**

- Préférences → Voiture : comme sur la page du plugin depuis la 1.31.2, un widget qui a un « Nom d'affichage » est présenté sous ce nom dans les listes des favoris, et la recherche trouve aussi un widget par son ID
- Voiture et contrôles d'appareils Android : le widget Générique Switch affiche ses textes « Texte 0 » / « Texte 1 » au lieu de ON / OFF
- Fix voiture : un changement d'état pouvait ne pas s'afficher si l'écran était touché au même moment. Voitures avec Android intégré : la connexion manuelle est proposée quand le service d'association par QR code ne répond pas (le chargement tournait sans fin), et une erreur de connexion s'affiche clairement, sans effacer l'adresse saisie
- Fix voiture : les « Images sous conditions » d'un widget dont l'état est inversé (case « Inverser ») étaient affichées à l'envers, par exemple un cadenas fermé avec le texte « Ouvert »
- Fix voiture : pour un volet dont la position est inversée (case « Inverser »), la position affichée et les boutons 0 / 50 / 100 % sont maintenant les mêmes que dans l'application
- Fix contrôles d'appareils Android : même correction pour le curseur de position de ces volets, et ils ne sont plus indiqués « Fermé » quand ils sont entrouverts (application et plugin à jour)

**Caméras**

- Fix flux vidéo optimisé (go2rtc) : quand le flux ne répondait pas, le chargement pouvait tourner sans fin. Les snapshots s'affichent maintenant au bout d'une trentaine de secondes, si le widget a une URL de snapshot
- Fix flux sans go2rtc : un nom d'utilisateur ou un mot de passe contenant un caractère spécial (`@`, `#`, `/`, `?`, `:`...) pouvait empêcher la lecture
- Fix plusieurs caméras : la place libérée par une caméra est donnée à celle qui attend, et une caméra ne démarre plus deux fois

**Informations et menus**

- Fix valeurs : avec un réseau lent, l'ancienne valeur d'une commande pouvait remplacer la nouvelle et rester affichée jusqu'au changement suivant
- Fix résumés de pièces : ils pouvaient garder leurs anciennes valeurs quand beaucoup d'informations changeaient en même temps dans Jeedom
- Fix menus du bas affichés à gauche : leur condition de visibilité n'était pas prise en compte
- Fix boutons de la barre du haut : l'ordre choisi était perdu en rouvrant la page de réglage ou en activant la reconnaissance vocale
- Fix rechargement automatique des données : le choix « Jamais » n'était pas conservé au redémarrage
- iPhone : plus de notification « title / body » quand une question a reçu sa réponse sur un autre téléphone, qu'une notification est retirée ou que les réglages de notifications changent
- Fix notifications avec plusieurs Jeedom : les réglages et les notifications d'un Jeedom ne se mélangent plus avec ceux d'un autre
- Fix question : elle n'est plus marquée répondue quand la réponse n'a pas pu être envoyée
- Mot-clé vocal : meilleure détection. Le réglage de la sensibilité agissait à l'envers : vérifiez-le après la mise à jour
- Service Android, version GitHub : les SMS longs sont envoyés et reçus en entier, et les permissions nécessaires sont demandées
- Service Android : les déclencheurs « Démarrage de l'appareil » et « SMS reçu » suivent maintenant leur interrupteur. Ils étaient toujours actifs : ils sont activés après la mise à jour si vous utilisez déjà le service
- Android, page Actions : la « Commande shell » envoyée par Jeedom peut être interdite, comme les autres actions
- Fix menus modifiés pendant une courte coupure du réseau : le changement n'arrivait qu'à la connexion suivante
- Fix connexion WebSocket : une adresse saisie avec `http://` ou `https://` dans le plugin est acceptée
- Fix configuration illisible (plugin) : une erreur claire s'affiche dans l'application
- Fix connexion WebSocket (plugin) : une valeur de commande avec un caractère invalide pouvait arrêter le démon et laisser l'application en « Mode hors connexion ». Le caractère est remplacé, et le log du plugin indique la commande concernée
- Fix commande « Volume » du téléphone (plugin) : la valeur 0 était refusée

**Widgets et éditeur**

- Fix commandes envoyées plusieurs fois : quand Jeedom tardait à répondre, une commande lancée depuis une notification, un raccourci, une tuile, les contrôles d'appareils ou la voiture pouvait être exécutée deux fois ou plus (un portail à impulsion qui s'ouvre puis se referme)
- Fix plusieurs Jeedom : les actions d'un composant Bouton ou d'un membre de résumé venant d'un autre Jeedom étaient envoyées au Jeedom affiché
- Fix fermeture de l'application avec un groupe dont un widget n'a pas de commande d'état, une lumière sans commande d'intensité, une action de type curseur sans valeur prédéfinie, ou le « Choix » d'une commande liste déjà enregistrée
- Fix curseur dont l'information est inversée : la valeur envoyée n'était pas la bonne
- Fix message : quand la commande demande une confirmation, le message n'était pas envoyé depuis la fenêtre de saisie
- Fix groupe de lumières : il pouvait rester affiché allumé juste après l'extinction
- Fix affichage : historique de l'alarme absent de sa page de détails, « Ouvert (NaN%) » sur un volet sans position, sous-titres du thermostat (température extérieure, temps écoulé) et de la climatisation
- Fix éditeur de conditions : modifier une condition pouvait en changer une autre qui lui ressemble, et le texte saisi était perdu en revenant du choix d'une commande
- Fix éditeur : couleur prise d'une commande perdue à la validation, couleur d'une icône impossible à retirer, minimum, maximum et unité d'une commande impossibles à vider, commandes en double supprimées ensemble dans une liste
- Fix éditeur des menus et des pages : un menu ou un élément supprimé revenait si l'ordre était changé avant d'enregistrer
- Fix éditeur des menus, des pages et des résumés : modifier un élément après l'avoir déplacé pouvait en remplacer un autre
- Fix grille avancée avec plusieurs sessions : réinitialiser la disposition d'un menu, ou la modifier depuis l'appui long sur ce menu, n'avait pas d'effet dans une autre session que celle par défaut
- Fix programmations (plugin) : après avoir changé la commande du déclencheur, la programmation se déclenchait encore sur l'ancienne commande
- Fix programmations (plugin) : une condition sans commande était annoncée comme enregistrée, elle est maintenant refusée avec un message
- Fix groupes (plugin) : un groupe ajouté pouvait prendre la même place que l'élément suivant, et un groupe supprimé laissait ses widgets dans la configuration
- Fix textes en HTML : balises oubliées, images, liens et listes sont bien affichés, aussi dans le style Dynamique
- Fix conditions et textes contenant une commande : une valeur avec un guillemet ou un `$` faussait le résultat, et une valeur pas encore reçue s'affichait « null »
- Fix conditions : une boucle sans fin ne bloque plus l'application, et une variable créée dans une condition ne change plus le résultat des autres
- Fix badges : une valeur texte peut être comparée sans guillemets dans la condition d'une couleur
- Fix textes en HTML : les tailles en `em` ou en `%` et les titres suivent la taille du texte choisie dans le widget. Un texte qui les utilise peut changer de taille
- Fix noms et textes calculés par erreur : un widget nommé « Volets = 45 » s'affichait « 45 », et une date « 2026-12-27 » s'affichait « 1987 ». Les calculs comme `#1# * 2` marchent toujours
- Sur tablette, les fenêtres ne prennent plus toute la largeur de l'écran
- Fix fermeture de l'application avec un thermostat sans mode, un widget image sans adresse, une carte de groupe sans position ou une programmation au format peu courant
- Fix états : une prise à 0 W n'est plus montrée en marche, un volet dont la position n'est pas encore connue n'est plus compté fermé dans son groupe, et une valeur de 0 est bien écrite dans les sous-titres des portes, fenêtres, détecteurs et portails
- Générique binaire : le sous-titre « Temps écoulé » donne aussi l'état, et un groupe dit « Activé / Désactivé » au lieu de « Ouvert / Fermé »
- Fix grille avancée : un widget masqué par sa condition garde sa place, et un nouveau groupe prend la bonne hauteur
- Fix action « Afficher une page » : le numéro d'un menu seul est accepté, comme il est saisi dans le plugin
- Fix widget personnalisé sur un appareil : une information ou un widget lié ajouté ensuite dans le plugin n'apparaissait pas sur cet appareil
- Et une centaine d'autres petites corrections dans l'éditeur, les historiques, les cartes, les raccourcis, la sauvegarde et le style Classique

**Géolocalisation**

- Android : une entrée ou une sortie de zone survenue téléphone éteint, ou pendant une mise à jour, est envoyée à Jeedom au démarrage suivant
- Android : avec le tracking, la notification reste affichée quand le téléphone ne bouge pas. Le GPS, lui, est arrêté
- Tracking : une position connue à plus de 100 m près n'est plus envoyée. Les entrées et les sorties de zone le sont toujours
- Carte Google Maps : les options « Relief » et « Trafic » sont retirées
- Android, version Play Store : l'option « Précision geofencing élevée » est retirée, Google n'acceptant plus ce fonctionnement à partir de janvier 2027. Pour des zones plus réactives, activez le tracking ([plus d'infos](/docs/documentation/integration/geoloc#geofencingTracking))

**Sécurité**

- Widget Web View : les identifiants de Jeedom pouvaient être ajoutés à l'adresse d'un autre serveur, si l'adresse de la page contenait `index.php` et commençait comme celle de Jeedom (par exemple `http://192.168.1.30` avec un Jeedom en `http://192.168.1.3`), ou si la page passait par le tunnel. Ils ne sont plus envoyés qu'à Jeedom
- Session protégée : elle le reste quand la clé API de l'équipement change

**Journal de l'application**

- Les clés et les mots de passe n'y sont plus écrits. Un journal enregistré avec une version précédente peut encore en contenir : effacez-le avant d'en partager un nouveau

## Version 1.31.2 (21/12/2026)

Plugin uniquement : l'application reste en 1.31.0.

**JeeConnect dans la voiture**

- Thermostat et climatiseur : les boutons consigne − / + changent la consigne du pas du widget (0,5 °C par défaut). Pour un widget sans minimum ni maximum, la plage est celle de l'application (15 à 30 °C) au lieu de 0 à 100. Avant, la consigne pouvait sauter de 10 °C à chaque appui
- Page « Voiture → Configurer » du plugin : un widget qui a un « Nom d'affichage » est présenté sous ce nom dans les listes des favoris, pratique quand plusieurs widgets portent le même nom dans l'application. Au survol d'une ligne s'affichent l'ID du widget et son nom dans l'application ; la recherche trouve aussi un widget par son ID ou par son nom dans l'application. Le nom affiché dans la voiture ne change pas

## Version 1.31.1 (20/12/2026)

Plugin uniquement : l'application reste en 1.31.0.

**JeeConnect dans la voiture**

- Les widgets Composant de type bouton (commandes et scénarios, avec la confirmation du bouton si elle est demandée) et jauge (affichage de la valeur) peuvent être ajoutés aux favoris de la voiture. Avec la navigation par type, les composants sont rangés avec les actions, les capteurs ou les switchs ([plus d'infos](/docs/documentation/integration/car))
- Un widget dont le nom contient une expression impossible à calculer (par exemple avec un « + ») ou auquel il manque une commande n'empêche plus d'ouvrir les réglages de la voiture : la page « Voiture → Configurer » du plugin ne fait plus d'erreur 500, et « Préférences → Voiture » de l'application ne charge plus sans fin. Ce widget est seulement laissé de côté. Même correction pour les contrôles d'appareils Android

**Corrections**

- Connexion WebSocket : une erreur du plugin s'affiche dans l'application au lieu d'un chargement sans fin
- Accès aux widgets Web View depuis l'extérieur : le tunnel ne s'arrête plus après une mise à jour automatique de son programme (erreur Cloudflare 1033), et il est relancé automatiquement s'il s'est arrêté
- Configuration du plugin, Localisation : une latitude ou une longitude négative garde son signe « - » à l'enregistrement

## Version 1.31.0 (17/12/2026)

Plugin et application : mettez à jour les deux.

Plus de version bêta : toutes les nouveautés arrivent désormais directement dans la version publiée, la même pour tout le monde. Bêta-testeurs, voir [que faire](/docs/documentation/faq#qBeta).

**Sessions et multi Jeedom**

- **Sessions** : plusieurs mises en page (menus, pages, widgets) pour un même appareil, créées dans le plugin (ligne « Sessions » de l'équipement) ou dans l'application, et changement de session depuis le menu ou le bouton « Sessions » de la barre du haut ([documentation](/docs/documentation/app/multiJeedom#les-sessions))
- Sessions : choix de la session à l'ouverture de l'application, et sessions protégées par l'empreinte ou le code du téléphone (ou le mot de passe de l'équipement), dans les Préférences
- **Multi Jeedom** : l'application se connecte à plusieurs Jeedom et passe de l'un à l'autre, avec les notifications de chacun. Le Jeedom qui reçoit la géolocalisation et les infos du téléphone, et celui affiché dans la voiture, se choisissent ([documentation](/docs/documentation/app/multiJeedom#multi-jeedom))
- Widgets d'un autre Jeedom dans une page, avec leur état en temps réel : un Jeedom injoignable ne bloque pas les autres, ses widgets sont grisés ([documentation](/docs/documentation/app/multiJeedom#widgets-dun-autre-jeedom-dans-une-page))
- Conditions de visibilité, badges et fonds d'écran : ils peuvent tester une commande d'un autre Jeedom ([documentation](/docs/documentation/app/multiJeedom#conditions-sur-les-commandes-dun-autre-jeedom))
- Android : tuiles de réglages rapides et raccourcis gardent leur Jeedom, les contrôles d'appareils listent les widgets de tous les Jeedom
- Préférences : « Connexions et sessions » remplace « Paramètres de connexion » : état de connexion de chaque Jeedom, ajout d'un Jeedom, gestion des sessions ([documentation](/docs/documentation/app/multiJeedom#préférences--connexions-et-sessions))
- Sauvegarde des préférences : elle contient la liste des Jeedom connectés, reconnectés à la restauration

**JeeConnect dans la voiture**

- **Nouveau** : vos widgets favoris sur l'écran de la voiture, avec leur état en temps réel et leurs icônes, rangés par pièce, par type ou selon les menus de l'application ([plus d'infos](/docs/documentation/integration/car))
- Apple CarPlay sur iPhone
- Android Auto sur les téléphones Android ; les réglages fins (consigne, intensité, volume, position des volets, curseurs) n'y sont accessibles qu'à l'arrêt
- **Voitures avec Android intégré** (Android Automotive OS, « Google intégré ») : une application JeeConnect dédiée, installée depuis le Play Store de la voiture et utilisable sans téléphone. Connexion en scannant un QR code avec le téléphone (ou manuellement, à l'arrêt), notifications reçues directement par la voiture ([plus d'infos](/docs/documentation/integration/car/connecter#android-integre))
- Lumières (marche / arrêt et intensité), prises, portail, volets, scénarios, modes, listes de choix, alarme, thermostat, climatiseur, curseurs, lecteur multimédia et groupes de widgets se pilotent depuis l'écran de la voiture ; les actions protégées par un code n'y sont pas disponibles
- Réglages dans « Préférences → Voiture » de l'application, ou dans le plugin sur la page de l'équipement (« Voiture → Configurer »)
- Notifications : nouvelle option « Dans la voiture », dans l'application ou dans le plugin, pour afficher aussi une notification sur l'écran de la voiture

**Caméras et Frigate**

- Widget Frigate : enregistrement à la demande, bouton démarrer / arrêter et point rouge clignotant sur l'image pendant l'enregistrement, sur tous les appareils connectés ([documentation](/docs/documentation/widgets/types/frigate#enregistrement-a-la-demande))
- Widget Caméra : audio bidirectionnel (micro) avec le flux vidéo optimisé (go2rtc), merci à mael-chouteau ([plus d'infos](/docs/documentation/widgets/types/camera#audio-bidirectionnel))
- Widgets Caméra et Frigate : le port de go2rtc (`1984` par défaut) se règle dans la configuration du plugin, pour les installations où un autre programme l'utilise déjà (go2rtc de Frigate ou de Home Assistant sur la même machine). Ce conflit, signalé maintenant par un message du plugin, donnait environ 30 secondes de chargement puis le snapshot à la place de la vidéo ([plus d'infos](/docs/documentation/widgets/types/frigate#flux-vidéo))
- go2rtc du plugin : son serveur RTSP, inutilisé, est désactivé (il prenait le port `8554` du restream de Frigate), et l'arrêt de go2rtc n'arrête plus un autre go2rtc de la machine

**Géolocalisation**

- Une position ancienne (gardée en cache par le téléphone), reçue dans le désordre ou trop imprécise ne change plus l'état des zones : elle est seulement ajoutée à l'historique. Corrige des sorties de zone fantômes, surtout sur iOS ([plus d'infos](/docs/documentation/integration/geoloc/positions))
- Une position envoyée en retard (sans réseau) met à jour les commandes sans déclencher de changement de zone
- Les entrées / sorties de zone signalées par le téléphone sont appliquées même quand la position qui les accompagne est imprécise (elles étaient ignorées au-delà de 50 m de précision)
- Les valeurs sont historisées à leur date réelle, y compris l'activité et la batterie
- Avertissement dans les Préférences quand l'accès à la position est réduit (pas « Toujours », position approximative ou localisation désactivée)
- « Points d'enregistrements » propose Illimité / Le dernier seulement / Aucun

**Autres nouveautés**

- Nouvel écran de connexion : QR code mis en avant, adresse, compte et équipement en trois étapes, code de double authentification dans l'écran, progression de la connexion. Un équipement attaché à un autre appareil est détaché directement pour un administrateur
- Préférences : nouvelle option « Garder l'écran allumé » (Thème et interface), qui empêche la mise en veille tant que l'application est au premier plan
- Version APK (GitHub) : un APK par type de processeur, bien plus léger (environ 70 Mo au lieu de 440 Mo, l'APK universel reste disponible), et mise à jour depuis l'application : elle signale les nouvelles versions et les installe après vérification (`Préférences` → `Mises à jour`, recherche automatique désactivable)
- Version APK (GitHub) : nouvelle option du service « Nombre de pas », qui remonte les pas du jour (lus dans Health Connect) dans une nouvelle commande de l'équipement. Elle sera proposée plus tard dans la version Play Store ([plus d'infos](/docs/documentation/integration/service/android#steps))
- Notifications iOS : l'appui long sur un Ask (et l'Apple Watch) propose toujours les réponses de cette notification, et une réponse ne peut plus partir vers un autre Ask
- Notifications iOS : le nombre de notifications non lues s'affiche sur l'icône de l'application
- Performances : application plus fluide et moins gourmande (enregistrement des données, affichage des widgets, page Scénarios plus rapide à ouvrir, mémoire), historiques téléchargés une seule fois puis seulement complétés, historiques en arrière-plan des widgets allégés
- Websocket ou polling activé / désactivé dans le plugin : l'application s'en aperçoit et se reconnecte avec le bon type de connexion
- Erreurs de l'application envoyées dans le log du plugin : elles indiquent maintenant la page affichée, la version de l'application et l'endroit de l'erreur, pour pouvoir les corriger
- Plugin : les widgets JeeConnect apparaissent dans les listes « Utilisé par » de Jeedom (configuration avancée d'une commande, confirmation de suppression d'un équipement, graphe des liens), pour les commandes, scénarios et équipements qu'ils utilisent. Le lien ouvre directement le widget dans le plugin. Merci à dcat ([plus d'infos](/docs/documentation/widgets/commandes-jeedom#utilise-par))
- Plugin : nouvel outil « Remplacer des commandes » (Plus d'options) qui remplace un équipement ou des commandes dans tous les widgets et leurs personnalisations, ce que l'outil « Remplacer » de Jeedom ne fait pas. Il retrouve aussi les commandes supprimées encore utilisées par des widgets ([documentation](/docs/documentation/widgets/commandes-jeedom#remplacer))
- Widget Webview : le tirer pour rafraîchir (Android) ne recharge plus la page quand on remonte dans une page qui défile dans un bloc interne (designs Jeedom, Home Assistant, Grafana...)
- Abonnement : une erreur de vérification n'est plus affichée comme « aucun abonnement », et un abonnement expiré n'apparaît plus comme actif
- Historiques : libellés des jours alignés avec les barres

**Corrections**

- Fix menu bas qui pouvait rester affiché à la place d'un autre : le titre et le fond changeaient, mais les widgets restaient ceux d'un menu consulté avant
- Fix interrupteur qui pouvait actionner son équipement tout seul en revenant sur un menu (Android, surtout sur tablette)
- Fix zones de géolocalisation qui n'étaient plus surveillées après une mise à jour de l'application (Android)
- Fix « Copier vers » (configuration d'un équipement vers un autre) qui copiait toujours les personnalisations, même sans l'option
- Fix import d'une configuration et sauvegarde de l'assistant : la version de la configuration n'était pas toujours mise à jour, l'application pouvait garder l'ancienne
- Fix réglages de géolocalisation parfois appliqués comme du texte, et réappliqués après une restauration
- Fix message d'erreur et barre de reconnexion affichés au retour dans l'application après un long moment en arrière-plan
- Fix notifications parfois affichées seulement à l'ouverture suivante de l'application (Android)
- Fix notification par défaut des automatisations perdue après un enregistrement des notifications depuis l'application
- Fix appui sur les icônes des widgets dans les groupes et dans la vue modale (Android)
- Fix défilement horizontal des listes dans les cartes des widgets Pièce, Favoris, Alarme, Résumé et Action générique (Android)
- Fix curseurs (horizontaux, verticaux, circulaires) dont le glissement pouvait s'interrompre
- Fix couleurs de la jauge horizontale sur iOS (la première couleur occupait la moitié de la barre)
- Fix suppression d'une couleur dans l'éditeur de dégradé (la mauvaise couleur pouvait être supprimée) et réglage de la position des bandes de couleur
- Fix pincement sur une carte qui ouvrait le menu du widget
- Fix plantage du composant Bouton et de la carte de géolocalisation avec des positions invalides dans l'historique
- Fix erreur à l'ouverture des accordéons
- Fix textes incomplets dans les traductions catalane et espagnole
- Fix boutons des fenêtres de dialogue coupés sur les petits écrans (iPhone SE)
- Mise à jour du moteur d'affichage et des dépendances

## Version 1.30.0 (12/10/2026)

Plugin et application : mettez à jour les deux.

**Caméras et Frigate**

- Nouveau widget **Caméra Frigate** : direct, historique des événements avec filtres et timeline, lecture et téléchargement des clips et snapshots ([plus d'infos](/docs/documentation/widgets/types/frigate))
- **Audio bidirectionnel** : parlez depuis le micro du téléphone vers le haut-parleur de la caméra (caméras compatibles, via Frigate)
- **Accès aux caméras depuis l'extérieur du réseau local**, sans configuration réseau ([plus d'infos](/docs/documentation/integration/cameraTurn))
- Bouton son sur les widgets caméra, avec une option pour démarrer le son automatiquement
- Nouvelle option « Contrôles toujours visibles » (boutons permanents au-dessus de la vidéo)
- Zoom : passage automatique en plein écran
- Flux vidéo optimisé (go2rtc) : connexion plus fiable (repli automatique si WebRTC échoue) et plus légère
- Le flux et le son s'arrêtent quand l'application passe en arrière-plan
- Nombreuses corrections d'affichage des caméras (grilles, plein écran, iOS)

**Autres nouveautés**

- Accès aux widgets Web View depuis l'extérieur du réseau local, via un tunnel automatique ([plus d'infos](/docs/documentation/integration/webviewTunnel)), et pull-to-refresh
- Notifications : option `gotoPageIdOnTap` pour ouvrir une page en appuyant sur la notification, et options utilisables depuis un bloc code ([plus d'infos](/docs/documentation/integration/notifications/envoyer#options))
- Composant Bouton : images, arrière-plan sous conditions et texte plus lisible
- Grilles de widgets : jusqu'à 3 vignettes par ligne
- Édition des widgets : bouton « Doc » vers la documentation du widget
- Affichage des nouveautés de la version après chaque mise à jour
- Plugin : réinstallation automatique des dépendances manquantes

**Corrections**

- Fix appui long sur les widgets et les menus qui pouvait ne plus fonctionner jusqu'au redémarrage de l'application
- Fix blocage possible de l'application au démarrage (Android)
- Fix rechargement de l'application lors d'un changement de réseau
- Fix crashs (marqueurs de la carte, sélecteur de couleurs, raccourcis de l'application)
- Fix scintillement du widget image et historiques parfois non rafraîchis
- Fix partage des logs de géolocalisation
- Mise à jour des dépendances

## Version 1.29.0 (01/09/2026) - Appli
- Fix action sur icône de widget, iOS
- Fix bugs mineurs
- Mise à jour des dépendances

## Version 1.28.0 (28/08/2026) - Appli

- **Breaking change** : Suppression de Picovoice (suite à leur annonce de ne plus supporter l'api gratuite). Remplacé par OpenWakeWord
- fix action sur résumé
- fix mode sombre
- fix position popup
- fix refresh historique
- refonte affichage des modales
- refonte de l'édition des grilles avancées
- fix taille groupe
- fix couleur titre groupe
- fix serveur rtsp et écoute wakeword en arrière plan sur version récentes d'android
- amélioration perf widget caméra + nouvelle option de réglage du cache réseau
- Ajout d'une option pour désactiver l'accélération matérielle de VLC sur iOS
- Fix acceptation autorisation de la géolocalisation
- Amélioration lecture des logs
- Mise à jour du framework et des dépendances

## Version 1.27.0 (29/06/2026) - Appli

- fix navigation depuis notification
- Mise à jour des packs d'icônes
- Fix badge dans des widget inclus dans un résumé
- Fix affichage de la page Pièces
- Fix bug dans le sélecteur de couleurs
- Fix version du binaire de la librairie de géolocalisation
- Mise à jour des dépendances

## Version 1.26.0 (11/06/2026) - Appli

- Possibilité d'ajouter des pastilles aux widgets et aux menus
- Ajout de contrôles dans les logs  de scénarios
- Fix raccourcis rapides sur Android
- Fix page de configuration des geofences en mode sombre
- Fix valeurs des sliders
- Fix évaluation des conditions avec des commandes infos other
- Fix affichage de la page de notifications
- Mise à jour des dépendances et du framework

## Version 1.25.0 (30/04/2026) - Appli

- Ajout d'un mode debug pour la géolocalisation (`Préférences / Géolocalisation / Paramètres avancés`)
- Fix dépendance de géolocalisation
- Fix sélecteur de cron
- Fis layout sélecteur de couleurs
- Mise à jour des dépendances
- Fix édition grille avancée
- Fix crash avec VLC
- Mise à jour des dépendances et du framework

## Version 1.17.2 (21/09/2025)

Fix activation/désactivation d'un scénario par un admin - bloqué pour tous les profils

## Version 1.17.0 (10/09/2025)

Application (19/09) :

- Correction d'un bug de connexion au démarrage
- Correction d'un bug de refresh de snapshot
- Correction de la vitesse de lecture du TTS
- Mise à jour de dépendances
- Correction pour les connexions en `websocket` : ip local vs externe
- Ajout de log pour les snapshot
- Réduction de la taille du plugin

Plugin (20/09) :

- Activation/Désactivation d'un scénario uniquement possible par un admin
- FIX fatal erreur
- Affichage d'un message d'erreur sur page principale du plugin si incohérence entre version plugin & app
- Ajout d'un log lors des snapshots des caméras
- Correction contrôle utilisateur local en cas d'utilisation du websocket

## Version 1.16.0 (24/07/2025)

*Application uniquement*

- Fix problème de connexion au démarrage
- Changement de lib pour le TTS
- Modification du layout des widget en carte

## Version 1.15.0 (18/06/2025)

Nouveautés :

Mise en place des `Programmations` : une façon ultra simple de programmer la réalisation d'une action (commande/scénario) à un instant donné et/ou de manière récurrente.  
[Plus d'infos ici](/docs/documentation/integration/programmation)

- Ajout d'une page côté plugin pour visualiser les programmations enregistrées sur un équipement JC, pouvoir les désactiver/activer et supprimer
- Pages détails des widgets remises en forme

Corrections :

- Correction des connexions en websocket
- Mise à jour des librairies
- Notifications Ask [ici](https://community.jeedom.com/t/notification-et-ask/135852)
- Affichage bulles des jauges [ici](https://community.jeedom.com/t/forme-bulle-des-jauges-slider/140399)
- Lecture des QRCode via fichier
- Affichage de l'historique sur la geoloc [ici](https://community.jeedom.com/t/filtres-par-dates-sur-widget-localisation-historique/140064)
- Fix autorisation pour utiliser le service
- Autorise uniquement des info numériques dans la configuration des coordonnées GPS [ici](https://community.jeedom.com/t/generation-de-carte-blanche/140043)
- Mise à jour des liens vers la documentation

## Version 1.14.0 (18/04/2025)

Plugin et application !

- Mise à jour des liens vers la documentation
- Ajout d'un lien sur l'application vers la Politique de Confidentialité
- Changement du logo community
- Possibilité de créer un post community directement depuis l'app : `Menu > A propos > Obtenir de l'aide`
- Correction redimensionnement et position sur une page type `menu haut`
- mise à jour des librairies et dépendances

## Version 1.13.0 (02/03/2025)

PLUGIN UNIQUEMENT

- fix sur message d'erreur incorrect [ici](https://community.jeedom.com/t/vnotif-2-sendnotif-x64-not-found/137257/4)
- contrôle sur l'état de l'utilisateur (actif ou non) alors qu'une connexion est déjà établie [ici](https://community.jeedom.com/t/acces-non-autorises/138599/3)

## Version 1.12.0 (26/01/2025)

PLUGIN UNIQUEMENT

- MaJ du démon python provoquant une potentielle fuite de mémoire, initialement proposé jeedom et corrigé par @Mips [ici](https://community.jeedom.com/t/consommation-memoire-des-demons-python-sous-deb11-bases-sur-le-plugin-template/135569)
- Ajout de la gestion des dépendances (nécessaire en 4.5) → uniquement nécessaire pour ceux qui ont besoin d’une connexion en websocket
- FIXs pour php8
- MaJ des liens vers changelog et documentation
- Changement niveau de log Erreur -> Warning, pour les notifications potentiellement non émise
- Correction lien vers documentation

## Version 1.10.1 (05/09/2024)

PLUGIN UNIQUEMENT

Fix pour les notifications :

- 100% de réussite pour android
- uniquement si l'app est lancée pour ios (pour l'instant)

## Version 1.10.0 (24/06/2024)

- Nouveautés :
  - création d’une commande Supprimer la personnalisation qui prend en argument le widgetId (propre à chaque équipement JC !)

- Bug Fix :
  - correction d’une erreur fatale sur php8 pour certain historique

## Version 1.9.0 (14/06/2023)

- Fix :
  - Ajout version OS et PHP dans les infos de community
  - Bouton de création de post automatique
  - Fix mineur pour php8

## Version 1.8.0.1 (31/05/2023)

- Bug fixes :
  - Ajout de la traduction de `#room#` dans les  `contrôleurs`
  - Utilisation du `nom d'affichage` des widgets également dans l'assistant configuration
  - Prise en compte de l'inversion des commandes (type statut) dans les `contrôleurs`
  - Update du démon pour éviter les crash "broken pipe"

## Version 1.8.0 (08/04/2023)

Relancez l'app au moins une fois avant d’utiliser les nouveautés (ie : kill l’application JC, puis la relancer).

- Nouveautés :
  - Version core minimum > 4.2
  - [Android 11+] Mise en place du contrôle d’appareils par le système. Seuls les widgets dispo sur l’équipement de votre appareil seront proposés. Pour le moment sont supportés : Alarme, Luminosité, Humidité, Caméra, Porte, Portail, les Générique (Actions**, Binaire, Numérique, Texte, Slider, Switch), Puissance, PIR, Prise, Scénario, Volet, Lumière(s), Température, Climatiseur, Thermostat, Fenêtre
    - Les widgets visibles dans le paramétrage de cette option peuvent être réduits en cochant l’option "Masquer l'appareil sur le widget".
    - De même, il est possible d’interdire l’exécution de la commande depuis un écran verrouillé en cochant l’option "Contrôle depuis l'écran de verrouillage" sur le widget également

    [Petite précision] :  sur les widgets Générique Actions → seule la 1ère action du widget est exécutée lorsque ce widget est ajouté comme contrôleur ! :warning:

  - [Android 11+] Ajout des contrôleurs de type `Composant` : Switch, Slider et Texte
  - [Android] Nouvelle commande action `Effacer les données`, utile en cas de perte ou vol de l'appareil. Pour confirmer l'action il faudra saisir le mot `erase` sur le champ correspondant.
  - [Android 7+] : Possibilité d'ajouter des raccourcis rapides dans le panneau des raccourcis de paramètres du volet de notifications
  - [Android] : Nouvelle commande `Ne pas déranger`
  
  - Changement de la structure de données des éléments (et nettoyage du code). Attention si vous avez des blocs code et faites des changements vous même il se peut que certaines choses ne fonctionnent plus...
  
  - Ajout de boutons "cocher tout/décocher tout" sur la page `Synthèse des widgets`
  - Grille avancée : Lors de l'édition, possibilité de figer les éléments pour configurer le verrouillage et la profondeur des éléments
  - Refonte des historiques pour plus de performances, et nouvelles options, affichage des statistiques
  - Nouveau widget `Groupe d'historiques` : affichage de plusieurs historiques dans un seul graphe
  - `Widget Caméra` : possibilité de faire du pinch-to-zoom ou double-tap
  - Composants : ajout du champ `Pièce`
  - Ajout du paramétre `Visibilité sous condition` dans les personnalisations des widgets
  - Passage en mode `Hors connexion` dès que l'équipement est désactivé sur Jeedom
  - Affichage de graphe d'historique en arrière-plan des widgets
  - Créer du relief : élévation des tuiles et widgets dans l'application
  - Configuration pour le redimensionnement des images en arrière-plan
  - Choisir la taille des menus du haut
  - Définir une sécurité sur les commandes des widgets `Groupes`
  - Permet qu'un toaster soit affiché sur l'app lorsqu'un scénario est utilisé avec l'instruction `Retourner un texte/une donnée` (mot clé `scenario_return`)
  - Mise en place d'une seule barre de recherche sur le plugin
  - Prise en compte des conditions de visibilité sur les widgets dans la vue `Détails`
  - Prise en compte du `pas` sur différentes commandes :
    - de type `action` : par exemple 0.1 si tu veux régler une température à 0.1 degré près
    - de type `info` : arrondi des valeurs affichées, par exemple 1 si tu veux afficher à l’unité, 0,001 si on veut 3 décimales

  - [Version APK] : Réception des SMS. Deux nouvelles commandes donnent le dernier SMS reçu et le numéro de l'expéditeur
  
- Bug fixes :
  - Amélioration du temps d'ouverture sur l'édition d'un élément
  - Correction de l'action d'activation du geofence  
  - Crash sur la jauge lorsque la valeur est supérieure au max défini
  - Rendu de la jauge et slider circulaire qui disparait
  - Crash dans le slider lumières de couleurs
  - Augmentation du timeout sur les requêtes http
  - Composant `Séparateur` prend toute la largeur sur écran large
  - Marges des widgets dans un groupe
  - Migration automatique
  - Fix anomalie snapshot 0%
  - Fix fonction de sauvegarde depuis l'application
  - Affichage des images en arrière-plan
  - Affichage de tous les widgets en mode édition de grille avancée (y compris ceux pour lesquels la `condition de visibilité` est évaluée à fausse)
  - Prise en compte du pas lors de l'arrondi de valeurs numériques sur les widgets
  - Crash dans les pages `Batteries` et `Pièces`
  - Prise en compte du fuseau horaire (si l'appareil est sur un autre fuseau que Jeedom)
  - Divers bugs sur le service Android et les raccourcis rapides
  - Crash du service Android dans certaines conditions
  - Crash de l'appli avec la webview
  - Crash lors de l'édition de la grille d'un groupe
  - [iOS] :
    - couleur de l'aiguille de la jauge
    - Fix icône de l'app
    - Action directe sur l'image d'un widget
    - Fix boutons du widget `Historique`
    - Fix boutons de la barre du haut
    - Authentification au démarrage
    - Sélection du thème sur iOS
    - Téléchargement du QR Code depuis l'appli

## Version 1.7.0+ (08/01/2023)

PLUGIN UNIQUEMENT

- Bug Fix :
  - édition d’un widget image ouvre et sauvegarde un composant image à la place

## Version 1.7.0 (06/01/2023)

La grosse nouveauté de cette version est l'arrivée des "Composants", un cousin germain du "Widget".
Il s'agit d'élément "brut" unitaire très simple permettant (ou non) de réaliser une action, sans intelligence ni artifice (pas d'images sous conditions, de vue détaillée, d'habillage, ...).  
Aujourd'hui 6 types de composants existent : Séparateur, Bouton, Switch, Slider, Jauge et Image.  
Ils peuvent être ajoutés dans chaque page, en plus des widgets et des groupes, ainsi qu'à l'intérieur d'un groupe.  

Il devient par exemple très facile de créer une télécommande, ou de mettre une image (d'un module par exemple) sur laquelle on peut placer n'importe quelle(s) information(s) à différents endroits, ...
Les possibilités de personalisation deviennent immense ! Vous pouvez dorénavant faire exactement ce que vous désirez, comme vous le désirez sans qu'on vous impose un style, une mise en page, un emplacement, une marge trop grande/petite, ...  
  
- Autres Nouveautés :
  - Intégration des composants sur la page principale du plugin
  - Ajout la possibilité de verrouiller la position d'un widget : cliquez sur le cadenas ! en approchant un autre élément à côté d'un élément verrouillé, alors celui-ci viendra se placer au plus prêt sans bouger tous ceux verrouillés autour !
  - Possibilité de superposer différents éléments lorsque ceux-ci ne sont pas verrouillés :
    - composant sur composant ✅
    - widget sur composant ✅
    - composant sur widget ✅
    - widget sur widget 🚫
  
  - Notifications (Android) : Possibilité de rendre une notification permanente (envoyez un message `cancel` pour la supprimer)
  - Edition des grilles avancées : affichage des coordonnées et tailles des éléments, diminution du pas de la grille et possibilité de verrouiller les éléments (une réinitialisation des grilles peut être nécessaire)
  - Suppression des groupes sans nom (--> utiliser un séparateur pour créer un espace)
  - Edition du champ `visibilité sous conditions` depuis l'application
  - Option d'opacité pour l'arrière plan d'un groupe
  - Nouveau champs `Nom d'affichage` qui défini un nom "lisible" utilisé à l'affichage sur la page principale du plugin et de l'application. Permettant ainsi d'avoir un champ `nom` avec des variables ou autres, initialement un peu moins lisible
  
  - Nouvelle commande `Obtenir infos` pour rafraîchir les données provenant de l'appareil
  - Action `geofence` pour activer/désactiver le geofencing depuis la commande `Modifier Préférences Appli`
  
  - Changement d'icônes pour widgets génériques binaire, numérique et texte (depuis le plugin besoin d'ouvrir et sauvegarder chaque widget pour que la maj soit faite)
  - Fond d'écran : possibilité d'utiliser une `commande` dans les conditions
  - Affichage d'un icone `!` orange sur les widgets qui ont des commandes dont l'équipement est désactivé / n'existe plus
  - Restaure automatiquement la précédente sauvegarde de configuration lorsque le fichier courant est corrompu
  
- Bug fixes :
  - Affichage des applications de l'appareil (Android)
  - Accès aux historique de commandes depuis la vue Détails
  - Problème dans la sélection de modes
  - Erreur dans la page d'édition de widget
  - Edition des couleurs des icônes de menu bas
  - Changement de mise en page pour les widgets de résumés
  - Changement de nom du fichier QR code téléchargé
  - Bouton Envoyer pour un widget générique message en vue détail
  - `Images sous conditions` pour les widgets de lumières
  - Menu `Raccourcis` sur iOS
  - Recherche insensible à la casse dans l'application
  - Crash de la reconnaissance vocale
  - `Ask` sur une commande `notifier tous` ne renvoyez plus l'info d'une réponse déjà obtenue (android)
  - Oblige la sélection d'un widget sur les éléments "plus de widgets"

## Version 1.6.0+ (06/12/2022)

PLUGIN UNIQUEMENT

- Bug fix :
  - non création du répertoire où sont stockées les images perso

## Version 1.6.0 (30/11/2022)

- Nouveautés :
  - Grosse refonte graphique de l'appli :  
    - Ajout de thèmes de couleurs : Plus de 40 thèmes de couleurs au choix avec pour chacun, une couleur primaire/secondaire, + un thème personnalisable
    - Ces couleurs de thème sont accessibles depuis les différents éléments de personnalisation de l'appli
    - Options de mixage des couleurs des surfaces et éléments de surface
    - Changement de la police des textes, qui n'utilise plus celle du système
    - Paramètre de couleur pour la barre du haut, de transparence pour le menu bas
    - Choix des couleurs et transparence par défaut des différents éléments d'un widget (titre, sous-titre, statut, background)
    - Réorganisation du menu `Préférences`

  - `Prochaine Alarme` : ajout d'un filtre pour ne récupérer la prochaine alarme du téléphone uniquement si elle fait partie d'une liste de programme que vous souhaitez récupérer.  
    Android ne permet toujours que de récupérer la PROCHAINE alarme prévue dans la system. Deux cas de figure donc :  
    - vous ne mettez pas de filtre => vous obtenez des maj de la cmde à chaque fois que la prochaine alarme est modifiée (sans vraiment savoir de qui elle vient)
    - vous filtrez par exemple uniquement sur les alarmes provenant du package "réveil" :
      - si la prochaine alarme est émise par ce package --> le plugin recoit la maj
      - si la prochaine alarme provient d'un autre package --> vous n'aurez pas la maj
    - Ajout d'une nouvelle commande `Package Prochaine Alarme` qui permet de savoir quel est le package qui déclenchera la prochaine alarme sur votre téléphone

  - `Notifications multiples` : vous avez dorénavant la possibilité de créer plusieurs commande de type `Notifier tous` :  
    Vous pouvez par exemple définir un 'Notifier Tous - Enfants', 'Notifier Tous - Parents' et un 'Notifier Tous - Famille' --> en fonction du cas nécessaire vous appelerez l'une de ces commandes dans vos scénarios !

  - Création de la commande `Visibilité Menu` : qui permet de masquer/afficher un menu d'un équipement
  - Création de la commande `Visibilité Widget` : qui permet de masquer/afficher un widget sur <u>tous les équipements</u>

  - Regénération automatiquement du QR Code si nécessaire après la modification de l'équipement
  - Séparation par onglets des différents type des commandes pour y voir plus clair
  - Ajout d'un affichage de type `Jauge` sur les widgets `Générique numérique`, `Puissance` et `Prise`
  - Lorsqu'un widget est toujours présents sur la configuration de votre équipement mais n'est plus disponible sur votre installation Jeedom, alors il est automatiquement effacé
  - Déplacement de l'affichage du QR Code sur la page principale du plugin
  - Scanne du QR Code depuis l'application possible avec la caméra frontale
  - L'utilisation du JavaScript est possible sur le champ `statusText` d'un widget Générique Texte  
  - Mise sous condition d'affichage d'un widget ou d'un menu : vous pouvez définir si un élément peut être affiché en fonction d'une condition.
  - Dans le widget `Groupe géolocalisation`, un appui sur le nom d'un marqueur va vers sa carte dédiée
  - Ajout du paramètre `"Facteur de zoom` sur le widget `Groupe géolocalisation`
  - Récupération des labels `titre` et `message` si définies sur les commandes de sous-type `message`, alors ceux-ci sont affichés sur l'application
  - Gestion des notifications depuis l'application
  - Centre de notifications : option pour centrer le contenu
  - Nouvelles commandes dans le plugins :
    - `Mode sonnerie` *[Android]* : Permet d'activer un mode de sonnerie `Silencieux`, `Normal` ou `Vibreur`.
    - `Volume` : Permet de régler le volume de l'appareil (en %). Pour Android, vous pouvez spécifier en plus dans champs `Titre` de la commande le canal audio à modifier
  - Maintient de l'écran allumé en plein écran pour une caméra
  - Possibilité de changer de thème depuis une commande Jeedom
  - Possibilité de télécharger le QR code de connexion depuis l'application
  - Les actions `Mode sonnerie` et `Modifier Volume` ont été modifiées pour permettre le choix parmi une liste de valeur. Si vous avez réalisé des scénario avec la version 1.5.4 alors il vous faut les modifier pour prendre en compte ce changement  
  - *[Android, Service]* Commande info `Volume actuel` pour connaitre les 6 différents volumes de son appareil. La commande est valorisée par défaut avec l'ensemble des volumes disponible, selon le format suivant : `Alarme;Appel;Musique;Notification;Sonnerie;Système;`. Vous avez la possibilité de spécifier si vous ne souhaitez conserver qu'un seul type de volume et dans ce cas la commande renverra uniquement la valeur de ce type de volume. Dans le cas de `Toutes` les valeurs, ça sera à vous de vous créer un virtuel avec autant de commandes que vous souhaitez récupérer parmis les 6 types dispo.
  - Redesign page d'accueil du plugin pour afficher moins de menu
  - Ajout du nom de l'équipement sur le QR-Code
  - Modification de l'affichage sur le dashboard Jeedom pour les commandes ayant des listes de choix possible
  - Ajout du déclencheur de changement de volume dans le service Android

- Bug fixes :
  - Import de la configuration du plugin
  - Masquage de l'api key de JC dans les logs du démarrage du démon
  - Erreur lorsqu'un menu haut n'est pas rattaché à un menu bas
  - Récupération des applis de l'appareil dans certains cas
  - Envoi des actions (type `TTS`) lorsque l'appli est en background
  - Correction sur la création de notification qui plante
  - Suppression automatique à tord de commande "notifier tous"
  - Problème avec l'authentification au démarrage sur iOS
  - Crash lors de la sélection du style d'horloge
  - Exécution et affichage dans les widgets `Choix de listes` et `Mode`
  - Suppression du cache sous iOS
  - Accès à l'historique d'une info supplémentaire
  - Mode sombre automatique au retour de background
  - Rechargement du widget `Webview` au retour de background
  - Utilisation de la commande `Puissance` dans la jauge du widget `Prise`
  - Boutons de la barre du haut qui s'affichent au dessus de l'horloge
  - Affichage d'une notification Ask sans options
  - Images sous conditions dans les widget de lumières
  - Autorisations de notifications pour Android 13
  - Coquille sur le démon qui ne renvoie pas les messages d'erreur mais coupe simplement la connexion
  - La commande `Modifier Volume` accepte la valeur "0" (avec les guillemets) de façon à forcer la valeur à 0
  - Suppression de la colonne `Notifier tous` dans la synthèse de équipement
  - Problème avec l'historique des commandes infos - string
  - Ajout d'une marge pour le status dans Vignette Style 2 (dépassait un peu avec l'arondi)

## Version 1.5.1+ (18/11/2022)

Plugin uniquement

- Bug Fixe sur les notifications :
  - Problème lorsque le nom de la notif, la commande ou le scnéario contient un apostrophe
  - Mauvaise enregistrement lors de la création d'une notif
  - Suppression de la commande action créé automatiquement et nommée `{`
  
## Version 1.5.0 (12/10/2022)

- Nouveautés :
  - Websocket :
    - Gros chantier et refonte complète de la connexion en websocket pour la rendre plus performante et ne plus avoir d'état incohérent entre Jeedom et JC.  
    Il pouvait arriver que le statut d'un plugin diffère entre Jeedom et JC, qu'une commande ne s'éxécute pas, etc ...  
    Ces problèmes étaient liés à un cache sur le démon écrit alors en php. Nous avons ré-écrit les différents modules et sommes passés en Python pour ne plus avoir ces soucis.  
    Un nouveau paramétre peut être modifié dans la configuration `Port Socket Démon` qui permet la communication entre Jeedom et le démon (par défaut `58090`). Alors que le `Port Websocket JC` est celui qui est utilisé pour ouvrir une connexion entre chaque application JC et le démon (inchangé, par défaut `8090`).
    - Il sera dorénavant à nouveau possible de mettre à jour le plugin JC depuis son application, même si on est connecté en websocket
    - Nouvelles règles pour le démon :
      - automatiquement arrêté si aucun équipement n'est configuré pour utiliser le websocket
      - non démarrable si aucun équipement n'est configuré pour utiliser le websocket
      - démarré si depuis l'application on décide de faire passer son équipement en websocket et que le démon est stoppé
      - redémarré automatiquement si un champ de configuration essentiel est modifié (à la sauvegarde de la configuration)

  - Géolocalisation :
    - Widget `Géolocalisation` : vous pouvez lui donner un petit nom à afficher
    - Création d'un nouveau widget `Groupe de Géolocalisation` : permet d'afficher plusieurs points de géolocalisation sur un seul widget
    - Affichage d'un message d'info si aucun équipement n'est paramétré pour être affiché sur la carte/widget `Localisation`
    - Possibilité d'afficher le trafic routier sur la carte
    - Possibilité d'afficher l'historique des positions

  - Général - Côté plugin :
    - Revamping de la page `configuration` du plugin
    - `Générique action` : pour les commandes de sous-type message option supplémentaire pour `Afficher/masquer le titre` ou `garder le dernier message` (comme sur le `générique message`)
    - Contrôle de cohérence version plugin/application : beta/beta ou stable/stable, pas de mix
    - Permet l'affichage de la carte `Localisation` sur le dashboard d'un utilisateur non-admin
    - Lors de la sauvegardes des préférences de l'application, si le fichier de backup est identique au précédent, alors le plus vieux est supprimé
    - Purge automatique des fichiers de sauvegarde des préférences de l'application. Vous pouvez définir le nombre à conserver sur la page de configuration (`Tous` par défaut)

  - Général - Côté app :
    - Ajout d'un contrôle pour vérifier que les versions de l'application et du plugin sont bien alignées : beta/beta ou stable/stable
    - Ajout d'une option pour sauvegarder automatiquement la configuration de l'application (est réalisée lors du démarrage de l'appli) de façon régulière (par défaut : `jamais`)
    - Ajout d'une option pour recharger automatiquement la configuration Jeedom (est réalisée lors du démarrage de l'appli) de façon régulière (par défaut : `tous les jours`)
    - Ajouts des fonctions `modifiedDate` et `collectDate`, ainsi que la librairie `momentjs` pour les textes dynamiques
    - Inversion possible des sliders dans les paramètres personnalisés :
      - horizontal : droite `<->` gauche
      - vertical : haut `<->` bas
      - circulaire : horaire `<->` antihoraire

- Bug fixes :
  - Connections multiples quand le démarrage de l'app est sécurisé
  - Corrections sur le Geofencing
  - Remontée de la prochaine alarme à `-1` si aucune alarme programmée

## Version 1.4.1 (29/08/2022)

- Bugs fixes sur la partie Geofencing/Localisation du plugin :
  - Affichage d'un message si aucun équipement n'est sélectionné pour être affiché sur la carte `Localisation`
  - Fix erreur si aucun élément n'est affiché
  - En modifiant une zone geofence de l'équipement, on perd le lien avec le modèle

## Version 1.4.0 (27/08/2022)

- Nouveautés :
  - Reconnaissance Vocale et interaction :
    - Ajout de la reconnaissance vocale dans l'application. Possibilité d'envoyer vers les interactions Jeedom, une commande message ou un scénario
    - Détection de mots clés vocaux personnalisés (ie : `hotword`) pour activer la reconnaissance vocale. Chaque mot clé peut avoir un comportement différent (interaction, commande, scénario) => `"hey mon super assistant, ouvre les volets"`, `hey darkvador, éteins les lumières`)
    - [Android] La détection du `hotword` fonctionne en permanence lorsque le service d'arrière plan est activé.
    - [Android] Option pour ne pas inclure le son du microphone dans le stream RTSP (à activer pour la reconnaissance vocale)
    - Ajout du login de l'utilisateur qui lance une interaction

  - Géolocalisation :
    - Définition des positions de geofencing depuis le plugin
      - Possibilité de créer et partager des positions de geofencing depuis le plugin
      - Ajout d'une barre de recherche pour localiser précisément une adresse postale et créer la zone correspondante
      - Possibilité de partager une zone de geofencing créée sur un équipement à tout le reste de la famille (bouton `+` sur une zone dans la partie `mon équipement`)
    - Visualiser la localisation de l'ensemble de vos équipements JC sur une carte. Les positions sont mises à jour dynamiquement à chaque déplacement d'un appareil. (Pensez à autoriser l'affichage sur la carte globale sur la page configuration de chaque équipement sur le plugin)
    - Widget `Géolocalisation` : vous pouvez personnaliser le pin (et la couleur) du repère
    - `Géolocalisation` (app):
      - Ajout d'un bouton sur la carte pour passer en plein écran,
      - Nouveaux paramètres : configurer le type de carte (Standard, Satellite ou Relief), le thème sombre/clair, et afficher les geofences (seulement si l'option `gefencing` est activée sur l'équipement)
      - Corrections de bugs, et ajout d'une option pour améliorer le geofencing
    - Possibilité d'ajouter un widget (Jeedom, pas JC) pour afficher la carte des localisations JC sur le Dashboard de votre Jeedom
  
  - QR-Code :
    - Affichage du QR-Code de chaque équipement visible directement sur la page principale du plugin, à chaque survole d'un équipement par la souris (choix à faire au niveau de la page `configuration` du plugin, après un rafraichissement)
    - Le QR-Code de l'équipement est masqué dès lors qu'une modification essentielle est en cours sur l'équipement. Celui-ci est automatiquement regénéré à la sauvegarde de l'équipement
    - Les QR-Codes de l'ensemble des équipements JC sont automatiquement regénérés si les urls de connexions sont modifiées sur la page de configuration du plugin. (Si les modifications interviennent au niveau de la configuration `Réseaux` de Jeedom, alors la génération devra être réalisée à la main)
  
  - Général - Côté plugin :
    - Ajout d'une fenêtre de synthèse sur les équipements JC : configurez un certain nombre d'éléments en un clic l'ensemble de vos équipements JC
    - Lors de la définition d'un nouvel équipement JC : choix de `polling` par défaut si connexion par DNS Jeedom détectée
    - Ajout d'un filtre possible sur les types de widget pour les modales de sélection de widgets
    - Ajout des tooltips pour avoir le nom des commandes sur les champs des commandes parfois tronqués (comme "Informations supplémentaires" & co...)
    - Refonte de toute la partie configuration des Notifications sur le plugin
    - Ajout de l'information `tendance` pour les commandes historisées (utilisation: `tendance(#cmd#)`) : retourne 'up', 'down', 'stable' ou 'null' (si non dispo)
    - Les informations historisées (moyenne, min, max, tendance) sont utilisables dans les conditions des images sous conditions  

  - Général - Côté Application :
    - Ajout de la gestion des swipes up/down et action sur les menus bas directement depuis l'application
    - Exécution d'un scénario : ajout du tag `eqId` qui permet de récupérer l'id de l'équipement qui lance l'exécution du scénario

## Version 1.3.1 (03/07/2022)

- Ajout d’une option sur la page configuration pour définir si le plugin doit gérer les connexions IPV6 ou non → ‹ non › étant le défaut  

## Version 1.3.0 (30/06/2022)

- Nouveautés :
  - L'application peut être utilisée en mode hors connexion, lorsque l'appareil n'est pas connecté au réseau (bien entendu les actions sont impossibles, et les infos peuvent ne plus être à jour...!)
  - Amélioration des performances et de l'ergonomie de l'appli
  - Affichage d'une fenêtre d'information pour préciser qu'il faut nous partager les informations d'installation pour chaque nouveau post sur community (sera affiché 3 jours de suite, si vous quittez la fenêtre en appuyant sur le "bon bouton" :), sinon s'affichera beaucoup plus longtemps ...)
  - Nouveau widget `Lecteur multimedia`
  - Traduction de l'application en Anglais, en Espagnol et en Catalan
  - Double authentification et restriction des utilisateurs en local lors de la connexion (si configurée dans Jeedom)
  - Option pour configurer la transparence des widgets
  - Ajout du paramètre de personnalisation `Bloquer vue détails`
  - Possibilité de détacher un appareil sur un équipement JC depuis l'appli (admin uniquement)
  - Reset valeur par défaut dans les slider de personnalisation
  - Choix de la couleur du titre des groupes
  - Option pour historique en mode Barre
  - [Android] Serveur RTSP pour streamer sur le réseau les caméras et microphone de l'appareil
  - [Android] Détection des visages en temps réel (commande binaire créée dans chaque équipement)
  - Possibilité d'agrandir le menu bas
  - `Générique texte` : personnalisation du texte de statut dans le widget
  - `Widget multimedia` : possibilité de définir la jaquette à partir d'un chemin de fichier local
  - Edition de widget dans l'appli : ajout automatique du nom de widget quand une commande est choisie. Pour la sélection des autres commandes, l'équipement est présélectionné
  - Sélecteur de widget : pull to refresh pour recharger la liste
  - Ajout activation de l'option `polling` sur chaque équipement du plugin
  - Ajout activation de l'option `websocket` dans l'application
  - La mise à jour du plugin JC n'est plus proposée par l'application, si la connexion active est en websocket
  - Clic possible n'importe où sur la tuile (et plus uniquement l'icône) si un widget en mode vignette bloque l'accès à la vue détail
  - Option pour retourner horizontalement la vidéo streamée (certaines caméras frontales ont un effet miroir)
  - Option pour bloquer l'accès détails d'un résumé de widget
  - Sur la configuration d'un widget depuis le plugin, ajout des noms des équipements sur lesquels le widget est paramétré
  - Sauvegarde quotidienne des fichiers de configuration
  - Ajout des options `averageValue`, `minValue`, `maxValue` (récupérées sur les commandes historisées uniquement). (utilisation: `average(#cmd#)` ou `min(#cmd#)` ou `max(#cmd#)`)
  - Vérification et affichage d'un message d'information si le démon est en marche (et automatique) alors qu'aucun équipement n'utilise le websocket
  - Ajout de la version de l'os/api sur chaque équipement dans le résumé d'infos
  - Flaguer les widgets sans nom (visible avec le bouton "erreur")
  - Gestion de l'IPv6 pour la connexion Websocket  
  
<details>

<summary>Bugs fixes</summary>
  
- Arrière-plan automatique pour les widgets lumières.
- Icône lumière quand intensité &lt; 5 %.
- Sélecteur de fichiers sur iOS.
- Notifications iOS quand l'application est fermée.
- Crash au démarrage si un objet vide est présent dans la configuration Jeedom.
- Crash au démarrage sur certains appareils Android.
- Mode immersif sur certains appareils Android.
- Min/max de l'axe vertical du widget `Historique`.
- Nombre de plugins à mettre à jour corrigé.
- Encodage des caractères dans les notifications.
- Bug de la lecture des vidéos depuis l'extérieur.
- Les personnalisations étaient parfois perdues après un changement/création de widget.
- Message vide si changement d'équipement non possible.
- Édition d'un scénario sans nom.
- Masquer le bouton de mise à jour lorsque seule la version de Jeedom est à mettre à jour.
- Crash sur certaines configurations sans menus bas.
- Affichage de la barre du haut sur iOS.
- Authentification au démarrage par Face ID.

</details>

## Version 1.2.0 (12/04/2022)

- Nouveautés :
  - Ajout des raccourcis sur l'application : vous pouvez définir jusqu'à 4 raccourcis sur l'application. Ces actions sont accessibles après un appuie long sur l'icône de l'application JC sur votre bureau. Vous pouvez choisir d'éxecuter une commande, un scénario, ou l'affichage d'une page.
  - Prise en compte des droits utilisateurs (pour une connexion avec un `utilisateur limité`) sur l'exécution des scénarios et des commandes
  - Switch d'un équipement à l'autre sans se déconnecter/reconnecter possible depuis le menu `Paramètres de connexion`
  - Réorganisation du menu `Paramètres de connexion` : Afficher les informations de connexion, Permet la déconnexion, Gère l'option de polling
  - Personnalisation des sliders : choix des couleurs, taille, format (horizontale, verticale, circulaire), ...
  - Nouveau sélecteur de couleurs dans l'appli, dispo aussi dans les widgets `Lumières de couleurs` et `Groupe de lumières`
  - Ajout du `Centre de Messages`
  - Ajout de la `Timeline`
  - Permet la recopie des personnalisations sur un autre équipement JC
  - Le paramètre `Grille avancée` peut se configurer sur chaque page  
  - Ajout du choix du volume sur la commande `TTS`
  - Permet la regénération de la clé API d'un équipement (/!\ l'application doit être arrêtée et tuée avant de faire la manip sur le plugin /!\ )
  - Personnalisation possible du titre de la notification lors d'un `ASK` (utiliser la synthaxe : `title= Mon super Nouveau Titre | message=Ma question ?`)
  - Ajout des infos utilisateur (id et nom) lors de l'exécution d'un scénario (via widget ou menu) pour récupérer l'info dans les logs
  - Ajout du tag `#userJC#` lors de l'execution d'un scenario
  - Mise en place du `pull to refresh` sur les pages : santés, plugins, messages, timeline
  - Lorsqu'une page est en mode édition (grille avancée), pour une meilleur utilisation lors des redimensionnements il n'est pas possible d'ouvrir le menu principal de JC
  - Prise en compte du code html dans le widget `texte` (=> `<br>` pour un saut de ligne)
  - Ajout du widget `Evénement` : permet de mettre à jour une commande de type info
  - Ajout raccourci vers la page `Messages`
  - Fond d'écran : possibilité de régler plus finement les gradients de couleurs
  - Arrière plan des widgets : possibilité d'utiliser des cmd info pour les couleurs (par exemple mettre sur un widget lumières de couleurs le même fond que la couleur de la lumière)
  - Nouvelle gestion des images persos dans l'appli avec une page dédiée dans les préférences
  - Possibilité de supprimer ou ajouter des images persos depuis l'appli
  - Nouvelles options pour la personnalisation des sliders
  - Personnalisation de la taille de l'image d'un widget
  - Widget `WebView` : affichage de la page en mode carte (option), possibilité d'utiliser une commande pour l'URL, et possibilité d'injecter du code JavaScript dans la page
  - Widget `Images` : La taille s'ajuste automatiquement lors du redimensionnement du widget en grille avancée. Arrière plan automatique en option avec couleur qui dépend de l'image
  - Ajout de l'option de couleur automatique en fonction du thème dans le sélecteur de couleurs pour les arrières plans
  - Ajout de l'information `pièce` d'un widget dans les listes de widget (groupe, widget supplémentaires, ...)
  - Possibilité de vider le cache de l'appli directement depuis le menu `Préférences`
  - Possibilité d'utiliser la date de collecte d'une commande via la fonction `collect()`
  - L'affichage d'une page web dans un widget `webview` est par défaut désactivé
  - Choix plus élargi pour la taille des boutons des widgets
  - Widget `Lanceur d'application` : choix de l'appli lors de l'édition/création depuis l'appli
  - Ajout de l'option min/max sur le widget historique
  - Utilisation du nom perso d'une commande dans la modale de confirmation d'action
  - Ajout du pack d'icônes `kiko`  

## Version 1.1.0 (04/01/2022)

- Nouveautés [Android only]:
  - Mise en place du Service d'arrière plan qui permet une communication permanente entre JC et le plugin. Les infos sur l'appareil et les actions depuis Jeedom seront exécutées quelque soit l'état de l'application.
  - Ajout de nouvelle commandes info : `Etat écran`, `En charge`, `Etat Bluetooth`, `Etat Wifi`, `Adresse IP`, `Réseau wifi (SSID)`, `Prochaine Alarme`
  - Ajout de nouvelles commandes actions : `Allumer l'écran`, `Eteindre l'écran`, `Jouer un son`, `Commande shell`

- Nouveautés :
  - Ajout de nouvelles commandes actions : `TTS`
  - Widget `scénario` : ajout des options de sécurité pour executer le scenario
  - Accès direct à la configuration des widgets et des notifications sur un équipement depuis la page principale du plugin
  - Ajout du lien vers le forum community, dans le menu `A propos`
  - Ajout des informations nécessaires à la création d'un post sur community sur l'application
  - Possibilité de choisir une des 3 tailles sur les boutons d'actions des widgets
  - Possibilité de définir l'arrondi des boutons d'actions
  - Séparation des commandes infos et actions sur les équipements pour un visuel plus facile
  - Ajout de l'option `Modes dans la carte` pour les widgets `Thermostat` et `Climatisation`
  - Possibilité d'utiliser un fichier/image pour le scan du QR code
  - Petite refonte de la page `Préférence` de l'appli
  - Mise à jour des librairies de notification (dont compatibilité avec Android 12)  
  - Récupère l'intégralité des logs des plugins
  
- Bug fixes :
  - Boutons d'actions prennent maintenant la couleur du thème
  - Trie des widgets sur le bouton `Widgets supplémentaites`
  - Titre dans la barre du haut quand pas de menu bas
  - Positionnement des marqueurs sur les cartes
  - Statut du widget Lumière de couleurs
  - Position du badge sur l'icône Plugin
  - Rayon min pour définir un geofence à 30m
  - Fix compteur du badge de notification sur iOS
  - Fix crash avec l'horloge
  - Fix édition des widgets
  - Erreur lorsqu'un équipement JC n'a pas d'utilisateur qui lui est rattaché
  - Correction de la récupération de la valeur de la prochaine alarme
  - Ajoute la possibilité de ne choisir aucune sécurisation sur un widget scénario
  - Corrige l'affichage des choix disponibles d'un widget type `liste de choix` lorsqu'ajouté comme widget supplémentaire
  - Lancement à nouveau possible depuis le menu `Scénario`
  - Widget `Historique` prise en compte de l'intervalle défini dans le widget, et pas celui défini dans l'application (menu/pref/zoom)

## Version 1.0.0+1 (17/12/2021)

maj plugin uniquement !
fix mineur liens / documentation

## Version 1.0.0 (10/12/2021)

- Nouveautés :
  - Ajout d'un bouton `Infos Community` : ouvre une fenêtre qui affiche toutes les informations qui nous sont nécessaires lorsque vous créez un nouveau sujet sur le forum. Il vous suffit simplement de cliquer sur le bouton `Copier`, puis sur le forum coller ces infos. Tout est déjà préformaté !
  - Création de widgets en masse (depuis le plugin et depuis l'app !) : ces créations sont possibles uniquement si les commandes de vos équipements sont correctement configurées avec des types génériques (normalement à la charge des développeurs des plugins que vous utilisez).  
  Pour vérifier/modifier vos commandes avec les bons types génériques, vous pouvez utiliser le bouton `Config types génériques` <i>(pour les personnes qui seraient déjà en version beta/alpha sur le core de jeedom (4.2.x) vous pouvez utiliser `Outils/Types d'équipement`)</i>  
  L'outil peut détecter des widgets déjà existants, dans ce cas ils seront mis en surbrillance et décochés.  
  - Création de widget (unitaire) en automatique : si vous choisissez de créer un widget de façon unitaire, vous avez la possibilité de pré-charger les différentes commandes nécessaires pour le widget en cliquant sur le bouton `Création automatique` (même pré-requis que le point précédent) et en sélectionnant l'équipement qui sera utilisé pour créer le widget.  
  - Mode grille avancée (à activer dans `menu/préférences`) : permet de choisir la taille des widgets et les placer à l'endroit désiré sur l'écran. Vous n'êtes plus limité dans une grille standard de 3 ou 4 widgets par lignes avec tous les mêmes tailles, mais vous pouvez organiser chaque page comme bon vous semble, avec des espaces, des widgets grands, petits, longs, hauts, ...
  - Nouvelle fenêtre pour configurer les commandes `Notifier tous` sur la page principale du plugin
  - Widget `Climatisation` :
    - Possibilité d'ajouter autant de modes que voulu - **Obligation de re-créer les modes**
    - Possibilité pour la ventilation d'utiliser une info `string` et une action `select`
  - Ajout de la variable `#value#` dans les widgets compatibles
  - Pré-sélectionne automatiquement la pièce lors du choix des commandes en fonction de la pièce sélectionnée sur le widget
  - Notification iOs - Option pour qu'une notification arrive en `alerte critique` et possibilité de régler le volume du son (sonnera même si le son est coupé ou en mode `Ne pas déranger`)
  - Personnalisation possible de l'affichage forcée avec le nouveau mode `Grand widget`
  - L'historique est masqué si la commande n'est pas historisée
  - Personnalisation du statut pour la vue `Vignette`
  - Personnalisation des valeurs min/max sur les historiques
  - Affichage du `widgetId` dans l'application
  - Possibilité de dupliquer un widget
  - L'accès à la page de notifications ne requière plus d'être connecté
  - Possibilité de définir la mise en page des widgets dans un groupe (mode grille avancée)
  - Possibilité de configurer le nombre de positions stockées par la géolocalisation (0 pour désactiver la base : la position est alors envoyée immédiatement ou perdue à jamais)
  - Personnalisation des sous-titres en mode Grand widget (taille et couleur)
  - Possibilité de masquer l'aperçu dans la personnalisation
  - Ajout d'un lien `Changelog` dans la fenêtre `A propos`
  - Ajout des types génériques `Climatiseur` et `Géolocalisaton` (/!\ ces types sont propres à JC pour le moment)
  - Accès aux logs des scénarios et plugins depuis l'appli (uniquement pour les utilisateurs admin)
  - Widget `géolocalisation` : option pour définir le zoom par défaut, mode animation de la carte auto en option, et ajout d'un marqueur sur la dernière position sur un tracé
  - Widget `Modes` : option pour mettre les modes dans la contenu de la carte (plutôt qu'une modale)
  - Modification du menu `Mise à jour plugins` par `Plugins` : visualisation de l'ensemble des plugins dispo, documentation, et logs (uniquement logs principales pour le moment)
  - Possibilité de supprimer une image dans le dossier "images personnelles"

<details>
<summary>Nombreux Bug fixes</summary>
<p>

- Problèmes de connexion au démarrage
- Sauvegarde des notifications reçues
- Crash de la modale de partage des paramètres persos
- Son des notifications sous iOS
- Possible fix du problème d'appui sur widget sur iOS
- Envoie du niveau de batterie
- Animation des images au format gif
- Nombre d'éléments (comptage) dans les widgets groupe
- Affichage des infos supplémentaires dans la vue détails
- Accès aux images et vidéos dans les notifications avec l'URL locale si sur le réseau local
- Page de personnalisation du widget slider générique
- L'ajout de variables dans l'édition de textes se fait à la position du curseur
- Affichage des boutons de zoom ne reste plus grisés
- Le zoom de l'historique n'est pas changé en cas de nouvelles données dans l'historique
- Affichage des images dans un sous-dossier
- Affichage des badges sur les icônes dans le drawer
- Renfort sécurité pour la 4.2 : gestion des autorisations de téléchargements
- Clic long sur widget pour iOS
- Correction du contenu des sous-groupes lorsqu'il y a plusieurs colones
- Amélioration de la connexion
- Image du `groupe de PIR` qui reste "rouge" meme si le nombre d'alertes est à 0
- Widget mode : retrait de l'icone en doublon (était également affiché sur la valeur active)
- Sauvegarde de l'image de notification dès sa réception
- Fix animation décentrée des icônes FA
- Bouton lock/unlock dans le grand widget thermostat
- Problème d'affichage des widgets dans un groupe
- Les groupes désactivés sont masqués
- Empêche la connexion au websocket si connexion en cours
- Pas de polling si option activée mais en websocket
- Création de widget depuis l'appli était cassée (pas d'id affecté)
- Rafraichissement des images dans le widget `Images`
- Crash dans la grille principale si vide
- Fix ordre des infos supplémentaires
- Masquer prévisualisation de la carte en personalisation
- Amélioration du rafraichissement de tous les états
- Pleins d'autres petits bug corrigés, amélioration...

</p>
</details>
<br/>

## Version 0.23.0 (07/10/2021)

- Nouveautés :
  - Nouveau widget `Historique` (graphique dans la grille)
  - Historiques : paramètres de personnalisation (couleurs, type de courbe, affichage par défaut...)
  - Nouvelle commande pour afficher un `Pop-Up` dans l'application (si JC n'est pas en cours d'utilisation [Android uniquement], alors on l'affiche à l'écran)
  - Widget `Géolocalisation` : affichage de la carte dans le widget en mode carte
  - Ask dans les notifications natives sur iOS
  - Notifications : suppression manuelle ou auto de notifications
  - Notifications : possibilité de filter par type de notifications
  - Changements graphiques du centre de notifications
  - Widget `générique action` : options d'affichage disponible en personnalisation
  - Ajout de la variable `#value#` dans le widget Volet
  - Affichage de commande(s) orpheline(s) sur les widgets (page principale du plugin, pas sur la page Jeedom !)
  - Ajout de la commande `Notifier tous les appareils JC` qui permet d'envoyer une notification commune sur les appareils éligible (case à cocher depuis l'assistant des notifications, sur les notifications à utiliser dans ce cas)
  - Ajout d'un système de logs dans l'application
  - Nouveau widget `Image` qui permet d'afficher une image à partir d'une URL ou une commande info
  - Nouvelle commande pour envoyer des SMS (Version APK seulement). Fonctionne quelque soit l'état de l'application
  - Nouvelles commandes action pour gérer les préférences de l'application depuis Jeedom (pour l'instant tracking, recharger les données)
  - Options de personnalisations des vues résumés de widgets
  - Mise en place du DeepLink (pour intéractions avec d'autres applis comme Tasker)
  - Mise à jour de (presque) toutes les libs de l'appli, et nouvelle version du moteur d'affichage (20 à 30% plus rapide sur iOS)
  - Les commandes `Lancer App`, `Afficher page` et `Pop-Up` ne prennent plus en compte qu'un seul champ dans les scénarios (anciennement `message`). Si jamais vous utilisiez le champs `Titre` il convient de modifier légèrement votre scénario pour basculer les informations dans le champ `message`. (Si la modif a lieu après la maj du plugin, il convient de supprimer l'action et de la re-créer dans le scénario).
  - Ajout d'un délai possible entre deux authentifications
  - Ajout de la commande `Modifier Préférences Appli` : permet de modifier certaines options de votre application. Faites un choix dans la liste déroulante, puis indiquez la valeur à mettre si nécessaire : `ON`, `OFF`, `MARCHE`, `ARRET`
  - Prise en compte des options indiquées dans les notifications
  - Possibilité d'envoyer n'importe quel type de fichier dans les notifications
  - Ajout de l'option perso pour cacher le statut en mode carte
  - Amélioration de la connectivité
  - Envoie de l'utilisateur et du widget à chaque exécution de commande
  - Nombreux bug fix

## Version 0.22.0 (07/09/2021)

- Nouveautés
  - Page batteries / piles
  - Option pour activer le polling en http
  - Page Santé : permet de voir la page santé de votre jeedom, et gérer les démons de vos plugins : statut/start/stop (start/stop uniquement possible si l'utilisateur rattaché à l'équipement connecté appartient au groupe admin)
  - Page Mise à jour des plugins : permet de voir le nombre de mise à jour disponible sur vos plugins et réaliser tout ou partie de ces maj (maj uniquement possible si l'utilisateur rattaché à l'équipement connecté appartient au groupe admin)
  - Paramètres avancés pour la géolocalisation :
  - Sélection de l'affichage ou non du niveau de batterie de son équipement JC sur la page `Equipement` de votre Jeedom (et donc la page JC correspondante)
  - Edition des widgets depuis l'application (appui long sur un widget)
  - Paramètres personnalisés pour les widgets pour chaque appareil
  - Edition des menus depuis l'application (appui long)
  - Sauvegarde / restauration des paramètres de l'appli
  - Icônes / images : filtres et animations
  - Historique : possibilité de régler individuellement l'affichage en mode détaillé
  - Sécurisation des pages Préférences et Interface web
  - Vérouillage de l'interface
  - Possibilité de mettre une URL locale dans les webview
  - Couleurs en fond d'écran (image, dégradés, gestion de la transparence)
  - Couleurs ou image sur fond des widgets (avec ou sans conditions)
  - Choix des couleurs titre/sous-titre pour chaque widget
  - Gestion des pièces et des résumés depuis l'application (pensez à recharrger les données [menu préférences])
  - Bouton de ré-initialisation des paramètres perso dans chaque widget
  - Couleur de thème, plus de choix de couleurs, et mode auto noir/blanc
  - Groupe : choix de l'arrière plan (via l'appli)
  - Taille des titres et sous-titres pour chaque widget
  - Déplacement d'un widget ou d'un groupe à la place d'un autre widget
  - Titres et sous-titres sous conditions : possibilité de mettre du code JavaScript (ex: `#[Réseau][PC bureau][Online]# == 1 ? "En ligne" : "Hors ligne"`)
  - Personnalisation du fond d'écran en vue Détails (screenId=10), pour l'instant commun à toutes les vues Détails
  - Widget générique slider : mode Heure (format Jeedom, ex: 145 -> 01H45, 1805 -> 18H05)
  - Widget générique slider : accès boîte de dialogue avec slider en vue vignette
  - Widget générique actions : 2 nouvelles options pour personnaliser l'affichage
  - Widget Alarme : option pour les modes
  - Nouvelle option de personnalisation : masquer contenu de la carte
  - Option pour ajouter l'altitude, le type d'activité et le niveau de batterie à la commande de position
  - iOS : pastille de notifications non lues sur l'icône de l'appli
  - iOS : image / vidéo dans la notification native
  - iOS : actions rapides dans la notification native
  - Nombreuses corrections de bugs

## Version 0.21.0 (31/05/2021)

- Nouveautés appli :
  - Mode immersif (permet de masquer les barres de statut et de navigation d'Android)
  - Fond d'écran : possibilité de le définir avec des conditions sur la page courante ou de commandes.
  - Barre du haut : possibilité d'ajouter et trier des boutons de racourcis
  - Barre du haut : possibilité d'afficher horloge + météo (2 styles)
  - Menu haut : mode flotant
  - Menu du bas : possibilité de le positionner à gauche
  - Menu du bas : possibilité de mettre des images à la place d'icônes
  - Possibilité de choisir le mode d'action sur icône
  - Affichage modifié dans la page des préférences
  - Possibilité de sécuriser le démarrage de l'application par mot de passe ou empreinte biométrique
  - Possibilité de cacher les titres des menus bas
  - Changement d'organisation de la grille des widgets sur écran large
  - Nouvelle commande `Afficher page` : permet de naviguer vers une page de l'appli lorsque celle-ci est en premier plan
  - Nouvelle commande `Lancer app` qui permet de lancer une application lorsque l'appli est en premier plan (Android uniquement)
  - Nouveau widget `Lanceur d'application` qui permet de lancer une application (Android uniquement)
  - Option pour centrer les widgets
  - Authentification pour le flux caméra  
  - Mode launcher : JeeConnect peut se substituer à votre launcher Android
  - Page lanceur d'applications à ajouter dans les boutons de la barre du haut. Créez aussi des liens vers vos apps favorites (appuie long sur l'application, puis `ajouter/supprimer en favoris`)
  - Notifications :
    - Prise en charge dans l'application du code HTML des messages
    - Ouverture des liens dans le navigateur.
    - Boutons d'actions alignés verticalement
  - Widgets en mode vignettes : choix d'utiliser l'ancien ou le nouveau design  
  - Configuration : définir le trie des widgets par défaut (appliqué sur la page principale du plugin, et dans la liste déroulante de sélection des widgets sur l'assistant)
  - Niveau de batterie
  - Option pour n'afficher qu'une seule vignette par ligne

- Nouveautés plugin :
  - Vue d'ensemble qui permet de faire de l'édition de masse sur les widgets (uniquement sur les données communes)
  - Conditions des images plus flexible : possibilité d'enchaîner les conditions
  - Option pour ajouter l'altitude à la commande position
  - Conserve les filtres et ordres défini sur la page principale du plugin
  - Sur l'assistant widget : ajout d'un icone sur les widgets désactivés
  - Bouton export (format csv) sur la "vue d'ensemble" des widgets
  - Ajout d'une commande info pour le snapshot caméra
  - Assistant widget : ajout de filtres (pièces, présents) pour l'ajout de widgets
  - Nouvelle commande pour détacher l'appareil lié à un équipement
  - Bouton `Copier vers` qui permet de copier la conf d'un équipement vers un autre
  - Ajout de nouvelles fonctionnalités pour traitement en masse, cf [post dédié](https://community.jeedom.com/t/jeedom-connect-bloc-code-pour-realiser-diverses-operations/61818)

- Bug fixes :
  - Correction du timestamp pour les données de géolocalisation
  - Bug des sous-widget de la vue détail corrigé
  - Bug des widgets supprimés alors qu'ils existent dans un "widget parent"
  - Disparition des informations sur l'onglet équipement (après ouverture de la modale choix d'icone)
  - Affichage du texte complet dans les notifications
  - Point de géolocalisation correctement situé
  - Résumé avec un widget en double
  - Arrondis widgets humidité et luminosité
  - Modale du widget Mode scrollable
  - Cacher les éléments s'applique au mode carte
  - Crash de l'appli au démarrage
  - Rafraichissement de l'historique
  - Temps écoulé dans les groupes de widgets : prise en compte du plus récent changement
  - Alignement dans le widget résumé
  - Etat des scénarios en connexion http
  - Rotation écran après affichage d'une webview

## Version 0.20.0 (20/04/2021)

- Nouveautés :
  - Ajout du widget caméra !
  - Personnalisation des icones sur les résumés : nouveau menu "Résumé" à configurer dans l'assistant widget
  - Prise en compte des résumés "non-standard" (ie: ajoutés par l'utilisateur)
  - Prise en compte de tous les types `action message` dans le widget `Générique Action`
  - Prise en compte des tags dans le **widget** `Scenario`
  - Ajout de l'option "désactiver l'accélération matérielle" sur le widget Webview
  - Dans la vue vignette possibilité de cacher différents éléments : nom, sous-titre, status et/ou image
  - Ajout des vidéos dans les notifications
  - Clic sur l'icône de la vignette réalise une action : changement d'état d'une lumière/switch, générique action : déclenche la 1ère action paramétrée, ...
  - Modification de l'affichage des widgets
  - Affichage d'un widget en erreur, si sa configuration n'est pas bonne (il ne devrait plus y avoir d'écran blanc !)
  - Modification de l'affichage d'un slider : ajout des icônes + et - de chaque côté, et informations au-dessus du slider
  - Support du nouveau system de DNS Jeedom (automatique)
  - Boîte de dialogue `A propos`
  - `Drag & drop` l'ensemble des objets sur les assistants & widgets
  - Création automatique d'une sauvegarde de la définition des widgets à chaque backup de Jeedom
  - Affichage du nom de l'équipement en cours de modification (sur la modale assistant)
  - Ajout la possibilité d'intégrer d'autres widgets à l'intérieur d'un widget (sur la vue détail)
  - Ajout de l'`unité` sur les informations supplémentaires
  - Permet de définir le `pas` d'un slider (1 par défaut)
  - Permet de `cacher le titre` du widget à l'affichage sur l'application (mode carte)
  - Ajout d'une action automatique lorsqu'une page du menu bas est affichée (similaire au swipe Up ou Down, mais là systématiquement et automatiquement)
  - Prise en compte des `tags` pour les `scenario` sur les actions `SwipeUp`, `SwipeDown` et `Action` des menus bas
  - Commande Position : ajout de l'altitude (nouveau format :`latitude,longitude,altitude`)
  - Nouvelle commande info `Activité` (valeurs possibles : still, on_foot, running, on_bicycle and in_vehicle)
  - Possibilité de définir le type de connexion pour chaque équipement (http ou websocket). Pensez à re-générer vos QR-code

- Bug fixes :
  - Titres coupés dans menu haut sur One Plus
  - Effacement des notifications android lorsque l'on supprime les notifs dans l'application
  - Ordre des résumés de pièces
  - recherche des icônes non sensible à la casse
  - liste des widgets triées par ordre alphabétique

## Version 0.19.0 (01/04/2021)

- Nouveautés :  
  - SplashScreen qui pique pas les yeux  
  - Possibilité de sécuriser les action avec un code alphanumérique  
  - Possibilité de personnaliser le chemin des images persos (par défaut `plugins/JeedomConnect/data/img/user_files/`)  
  - Widget `liste de choix` (générique pour les commandes `action` sous-type `select`)  
  - Widget `générique message`  
  - Mode RTL (Right To Left) dans l'appli (on se refait le film à l'envers)
  - La barre de navigation Android (Retour, Accueil, Récent) s'adapte au théme sombre (si présent à l'écran)  
  - Thème sombre pour les cartes
  - Ajout d'une option pour masquer les historiques
  - Ajout d'une option pour définir le zoom par défaut sur les historiques

- Améliorations :  
  - Widget WebView :
    - accélération matérielle activée.
    - Login automatique sur les pages de Jeedom  
  - Meilleures performances sur l'Historique  
  - Lors de la suppression d'un widget, affichage du nom des équipements auxquels il est attaché
  - Widget fenêtre : Statut accepte les valeurs numériques maitenant (en + de binaire)
  - Toutes les actions d'un `générique action` sont affichées en mode carte

- Bug Fix :  
  - Correction des heures mal affichées ou avec retard d'une heure  
  - Correction des informations 'NaN' sur les titres/sous-titres
  - Alignement dans les widgets Favoris, Résumé, et dans les vignettes sans statut  
  - Interdictoin de sélectionner plusieurs fois la même pièce dans l'onglet du même nom  
  - Récupération des scénarios sur l'appli (via le menu)  
  - Fix historique sur le widget Géolocalisation
  - Fix icône thermostat
  - Fix crash possible au démarrage
  - Fix crash sur retour du webview

## Version 0.18.2 (18/03/2021)  

Dorénavant l'application (apk) sera disponible au téléchargement directement et uniquement sur le Store, aussi bien pour la version stable que pour la version bêta (dans ce dernier cas, un enregistrement est nécessaire -- [lire la doc](/docs/documentation/faq.md#qBeta))  

- Changement du logo et du splash-screen
- Possibilité de passer en mode Vignette/Cartes sur la page des Pièces
- Accès aux notifications depuis l'icône 'Sonnerie' en haut à droite de l'écran
- Bug Fix :  
  - prise en compte de l'inversion des états pour les volets roulant

Côté plugin :

- Possibilité d'exporter & d'importer l'ensemble des widgets (sur page configuration du plugin)
- Ajout du lien d'inscription au programme bêta-testeur
- Bug Fix :  
  - importer plusieurs fois des fichiers à la suite

## Version 0.17.1 (15/03/2021)

- Possibilité d'envoyer plusieurs images dans les notifications

- Images dans les notifications accessibles en cliquant dessus (plein écran, zoom et scroll)
- Widget clim : fanSpeed non limité

- Nouveau slider pour la température de blanc dans les widgets de lumière
- Nouveau widget Web View qui permet d'afficher un design, le dashboard ou n'importe quelle page web

- Bug fix

## Version 0.16.0 (22/02/2021)

- Notifications : Possibilité d'envoyer des images

- Geolocalisation : mode Tracking pour le suivi constant de l'appareil (nouvelle commande `Position` dans les équipements)
- Fix widgets non supprimés

## Version 0.15.4 (11/02/2021)

- Notification : comptibilité avec l'architecture X32

- Option pour afficher la barre du haut

## Version 0.14.3 (27/01/2021)

- Correction bug status lumières
- Ajout icônes groupeus lumières
- Option pour inverser un binaire
- Assistant widget: remplissage auto de certains champs info
- Appli : option pour retour haptique sur action champs info
- Bugs corrigés sur l'assistant de config action
- Bug échelle historiquesistant de config
- Bug échelle historique

## Version 0.14.0 (19/01/2021)

- Widget Portail : status en option
- Widget Portail : status en option
- Widget Lumière On/Off : le status peut être numérique
- Fix : titre des fenêtres dans l'assistantre numérique
- Fix : titre des fenêtres dans l'assistant
- Nouveaux widgets : Groupe PIR - Groupe génériques binaires - Générique slider
- Nouveaux widgets : Groupe PIR - Groupe génériques binaires - Générique slider
- Ajout des icônes Font Awesome
- Ajout des icônes Font Awesome
- Appli fix : images des notifications
- Appli : Option pour définir les arrondis des éléments
- Un groupe vide fera passer à la ligne en mode vignettes
- Un groupe vide fera passer à la ligne en mode vignettes

## Version 0.13.3 (18/01/2021)

- Ajout de la connexion en http
- Ajout de la connexion en http
- Possibilité de donner 2 adresses (locale et externe). Le switch se fait automatiquement pas l'appli
- Possibilité de donner 2 adresses (locale et externe). Le switch se fait automatiquement pas l'appli
- Nouveau widget Prise
- Nouveau widget Prise
- Fix : image perso sur le générique switch
- Fix : image perso sur le générique switch
- Fix : Arrondi sur valeur intensité lumière
- Volets : status et action stop en optionre
- Maj de la docus et action stop en option
- Maj de la doc

## Version 0.12.0

- Historique : correction du bug des boutons de zoom
- Historique : correction du bug des boutons de zoom
- Historique : accès à l'historique de toutes les commandes info via la page détails
- Notification : ajout de la compatibilité avec les machines ARM 64 bitspage détails
- Assistant : ajout des pièces dans la liste des widgetsines ARM 64 bits
- Scénarios : option pour l'accès à la page des scénarios. correction d'un bug sur cette page
- Page de login : meilleur rendu en mode paysagescénarios. correction d'un bug sur cette page
- Page de login : meilleur rendu en mode paysage

## Version 0.11.0

- Notifications : possibilité de mettre à jour le contenu d'une notification existante
- Notifications : possibilité de mettre à jour le contenu d'une notification existante
- Possibilité d'ajouter des conditions sur status pour le choix de l'image sur les widgets (gérérique numérique - Température - Humidité - Puissance)
- Scénarios : Ajout d'une page dédiée récupérant tous les scénarios. Un appui sur l'icône lance le scénario (si actif). Icône grisée si désactivénce)
- Les lumières d'un groupe sont affichées dans la vue détailsnarios. Un appui sur l'icône lance le scénario (si actif). Icône grisée si désactivé
- Changement de l'icône de notificationes dans la vue détails
- Amélioration de la géolocalisation. La localisation est récupérée même si l'appareil a été éteind ou en mode avion.
- Widget volets : Possibilité de mettre un binaire pour l'état. Stop et slider facultatifsté éteind ou en mode avion.
- Corrections de bugssibilité de mettre un binaire pour l'état. Stop et slider facultatifs
- Corrections de bugs

## Version 0.10.0

- Ajout de la géolocalisation

## Version 0.5.0

- Ajout d'un widget Mode
- Ajout d'un widget Action Générique (other)

## Version 0.1.0

- Version initiale
