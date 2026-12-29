---
title: Widgets
sidebar_position: 2
---

## Gestion des widgets {#gestionWidget}

Pour créer un widget, cliquez sur "Ajouter un widget", sélectionnez ensuite le type de widget que vous souhaitez créer dans la liste déroulante de gauche puis renseignez les différents champs affichés à l'écran avant de finaliser la création en appuyant sur le bouton "Sauvegarder".  

Quelques éléments sont standard et seront demandés pour l'ensemble des widgets :  

- **Actif** : Le widget sera (ou pas) affiché dans l'application. Pratique si vous voulez par exemple gérer un groupe de lumières, mais ne pas afficher certaines d'entre elles.
- **Visible sous condition** : Permet d'ajouter une condition pour afficher ou masquer cet élément (uniquement si 'actif' est coché).
- **Pièce** : Sélection de la pièce associée (identique aux objets gérés dans Jeedom)
- **Nom** : Nom du widget, affiché sur le widget
- **Nom d'affichage** : Nom affiché sur les pages de configuration. Si vide, alors le nom est utilisé.
- **Sous-titre** Information complémentaire affichée dans l'application. Le mode personalisé permet de mettre une phrase quelconque, ou un texte dynamique
- **Affichage forcé** : De façon standard, chaque widget (sauf exception) possède 4 types d'affichage : carte, vignette, grand widget et détail. Les affichages carte et vignettes peuvent être choisis via l'icône en haut à droite dans l'application. L'affichage détail est une page entière affichée quand on clique sur le widget. Vous pouvez ici forcer un widget à s'afficher d'une de ces 4 façons. Un cinquième choix, **Pleine largeur**, affiche une carte sur toute la ligne, quel que soit le nombre de cartes par ligne : utile en paysage ou sur une tablette. Le widget [Énergie](./energy.md) y montre son schéma complet.  
   Attention pour le mode détail, le widget doit être seul sur sa page.
- **Sécuriser les actions** : Toutes les commandes de type action peuvent être sécurisées à l'aide de ces trois boutons :  
     ![](/img/screen-secureBtn.png)
   Le premier permet de faire une simple demande de confirmation de l'action.  
   Le second demande une donnée biométrique (empreinte digitale, reconnaissance faciale) pour exécuter l'action (sur appareils disposant d'un capteur).  
   Le dernier demandera le mot de passe configuré dans les paramètres de l'équipement JC.  
- **Images** : Les images de l'application sont stockées dans le dossier `plugins/JeedomConnect/data/img/`. Si vous souhaitez ajouter des images persos, utilisez l'assistant, ou bien copiez vos images dans `plugins/JeedomConnect/data/img/user_files/`. Il est conseillé d'utiliser des images PNG en 128x128. Vous pouvez aussi mettre des GIF animés.
- **Images sous conditions** : Vous pouvez dans certains widgets définir une image en fonction des valeurs d'une commande. L'ordre de ces conditions sera pris en compte par l'appli (les plus hautes sont prioritaires).  
- **Ajouter des infos** : vous permet d'ajouter des commandes de type `info` de votre Jeedom et de vous en servir pour les autres champs du formulaire 'Images sous conditions', 'Nom', 'Sous-titre'.

### Textes dynamiques {#textes-dynamiques}

Les champs `Nom` et `Sous-titre`, ainsi que les conditions d'affichage d'images peuvent être personnalisés. Ils sont évalués dans l'application en JavaScript. Les raccourcis suivants sont aussi disponibles (liste non exhaustive mais disponible dans la configuration de chaque widget côté plugin) :

- `#room#` : Nom de la pièce associée au widget
- `#status#` ou `#value#` (selon les widgets) : donne la valeur courante de la commande info principale du widget
- `#formatedValue#` (selon les widgets) : valeur formatée en mot de la commande info principale (par exemple `Allumé`, `Eteint`)
- `#elapsedTime#` : durée depuis laquelle la commande info principale du widget a été modifiée
  Exemple :
  `La lumière de #room# est formatedValue depuis elapsedTime et consomme power W`  
   pourra donner :  
   `La lumière de jardin est allumée depuis 1h12min et consomme 15W`  

### Fonctions disponibles {#momentjs}

Les fonctions suivantes sont également disponibles, pour une commande info notée ici #cmd# :

- `time(#cmd#)` : durée depuis laquelle la commande info principale du widget a été modifiée
- `date(#cmd#)` : date et heure de dernière modification de la valeur, au format "DD MMM - HH:mm"
- `collect(#cmd#)` : date et heure de dernière collecte de la valeur, au format "DD MMM - HH:mm"
- `average(#cmd#)` : moyenne des valeurs de la commande (#cmd# doit être historisée)
- `min(#cmd#)` : minimum des valeurs de la commande (#cmd# doit être historisée)
- `max(#cmd#)` : maximum des valeurs de la commande (#cmd# doit être historisée)
- `tendance(#cmd#)` : renvoie `up`, `down` ou `stable` selon la tendance des valeurs (#cmd# doit être historisée)
- `modifiedDate(#cmd#)` : donne le timestamp en ms de la dernière modification
- `collectDate(#cmd#)` : donne le timestamp en ms de la dernière collecte

De plus, pour la manipulation des dates, vous avez accès à la bibliothèque `momentjs` ([documentation](https://momentjs.com/docs/#/displaying/)). Exemple :

`` `La tondeuse est {#cmd# > 0 ? "en marche" : "au repos"} depuis le moment(modifiedDate(#cmd#)).format("DD MMMM à HH-mm")` ``
pourra donner :
`La tondeuse est au repos depuis le 30 Septembre à 13:31`
(notez l'usage des backquote qui entourent le texte)

La duplication d'un widget est réalisable dès que celui-ci a été sauvegardé une première fois. Cliquez simplement sur le bouton "Dupliquer", réalisez vos modifications (ou pas), et enregistrez (impérativement) en validant avec le bouton "Sauvegarder".  

La suppression est également possible. Attention toutefois, si un widget est supprimé, alors il disparaîtra de l'ensemble des équipements auxquels il avait été ajouté !  

### Commandes utilisées par les widgets {#utilise-par}

Les widgets Jeedom Connect apparaissent dans les listes « Utilisé par » de Jeedom : configuration avancée d'une commande, confirmation de suppression d'un équipement et graphe des liens. Ils y sont listés pour les commandes, scénarios et équipements qu'ils utilisent, y compris dans leurs personnalisations faites dans l'application (infos supplémentaires, badges, couleurs). Le lien ouvre directement le widget dans le plugin.

### Remplacer des commandes {#remplacer}

L'outil « Remplacer » de Jeedom (Outils → Remplacer) ne modifie pas les widgets Jeedom Connect. Pour remplacer un équipement ou une commande dans les widgets, utilisez **Plus d'options → Remplacer des commandes** sur la page du plugin :

- **Associer leurs commandes** : choisissez l'équipement remplacé et le nouvel équipement. Chaque commande de l'ancien équipement utilisée par un widget est associée à la commande du nouveau de même type (info ou action) ayant le même identifiant logique, sinon le même nom, sinon le même type générique. Vérifiez l'association et complétez les commandes sans correspondance.
- **Commandes supprimées utilisées par les widgets** : liste les commandes qui n'existent plus (équipement supprimé…) mais restent dans des widgets, pour leur choisir une remplaçante.
- **Ajouter une commande** : remplacement d'une commande précise.

**Aperçu** liste les widgets qui seront modifiés et signale les incohérences (une commande info ne peut pas remplacer une commande action ; un sous-type différent est signalé). **Remplacer** modifie les widgets et leurs personnalisations dans tous les équipements, puis les appareils reçoivent la nouvelle configuration. Pour annuler, faites le remplacement inverse.

## Widgets disponibles

Cliquez sur un widget pour accéder à sa page détaillée (options, commandes attendues, variables).

Chaque page montre le widget en vignette et en carte, puis sa grande vue (ou sa page de détails), et enfin son affichage en style Classique. Voir [Apparence des widgets](/docs/documentation/app/preferences/interface/widgetStyle).

<!-- AUTO:LIST:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->

### Éclairage et prises

| | Widget | Description |
|:---:|---|---|
| <WidgetIcon type="single-light-switch" name="Lumière On/Off" size={32} /> | [Lumière On/Off](./single-light-switch.md) | Gère une lumière simple à deux états allumé/éteint |
| <WidgetIcon type="single-light-dim" name="Lumière à variation" size={32} /> | [Lumière à variation](./single-light-dim.md) | Gère une lumière à intensité variable |
| <WidgetIcon type="single-light-color" name="Lumière de couleurs" size={32} /> | [Lumière de couleurs](./single-light-color.md) | Gère une lumière à couleurs |
| <WidgetIcon type="group-light" name="Groupe de lumières" size={32} /> | [Groupe de lumières](./group-light.md) | Gère un groupe de plusieurs widgets lumières |
| <WidgetIcon type="plug" name="Prise" size={32} /> | [Prise](./plug.md) | Widget pour gérer une prise électrique |
| <WidgetIcon type="group-plug" name="Groupe de prises" size={32} /> | [Groupe de prises](./group-plug.md) | Gère un groupe de plusieurs widgets prises |

### Ouvrants

| | Widget | Description |
|:---:|---|---|
| <WidgetIcon type="door" name="Porte" size={32} /> | [Porte](./door.md) | Donne l'état ouvert/fermé d'une porte |
| <WidgetIcon type="group-door" name="Groupe de portes" size={32} /> | [Groupe de portes](./group-door.md) | Gère un groupe de plusieurs widgets portes |
| <WidgetIcon type="window" name="Fenêtre" size={32} /> | [Fenêtre](./window.md) | Donne l'état ouvert/fermé d'une fenêtre |
| <WidgetIcon type="group-window" name="Groupe de fenêtres" size={32} /> | [Groupe de fenêtres](./group-window.md) | Gère un groupe de plusieurs widgets fenêtres |
| <WidgetIcon type="shutter" name="Volet" size={32} /> | [Volet](./shutter.md) | Gère un volet roulant ou un store à lamelles |
| <WidgetIcon type="group-shutter" name="Groupe de volets" size={32} /> | [Groupe de volets](./group-shutter.md) | Gère un groupe de plusieurs widgets volets |
| <WidgetIcon type="frontgate" name="Portail coulissant" size={32} /> | [Portail coulissant](./frontgate.md) | Gère un portail coulissant |
| <WidgetIcon type="garage" name="Porte de garage" size={32} /> | [Porte de garage](./garage.md) | Gère une porte de garage (une commande par sens, ou une seule commande à impulsion) |

### Capteurs

| | Widget | Description |
|:---:|---|---|
| <WidgetIcon type="temperature" name="Température" size={32} /> | [Température](./temperature.md) | Affiche la température en °C |
| <WidgetIcon type="humidity" name="Humidité" size={32} /> | [Humidité](./humidity.md) | Donne l'humidité en % |
| <WidgetIcon type="weather" name="Météo" size={32} /> | [Météo](./weather.md) | Affiche la météo actuelle et les prévisions des 4 prochains jours |
| <WidgetIcon type="air-quality" name="Qualité de l'air" size={32} /> | [Qualité de l'air](./air-quality.md) | Qualité de l'air d'une pièce ou de l'extérieur : CO2, particules, COV, indice |
| <WidgetIcon type="brightness" name="Luminosité" size={32} /> | [Luminosité](./brightness.md) | Donne la luminosité en Lux |
| <WidgetIcon type="power" name="Puissance" size={32} /> | [Puissance](./power.md) | Donne la puissance consomée en W |
| <WidgetIcon type="energy" name="Énergie" size={32} /> | [Énergie](./energy.md) | Montre d'où vient et où va l'électricité : solaire, batterie, réseau et maison |
| <WidgetIcon type="tempo" name="Tarif Tempo" size={32} /> | [Tarif Tempo](./tempo.md) | Couleur du jour et du lendemain du tarif Tempo d'EDF, heures creuses et jours restants |
| <WidgetIcon type="counter" name="Compteur" size={32} /> | [Compteur](./counter.md) | Affiche un compteur, avec un objectif et des boutons pour ajouter, enlever ou remettre à zéro |
| <WidgetIcon type="pir" name="PIR" size={32} /> | [PIR](./pir.md) | Donne l'état d'un capteur de mouvements |
| <WidgetIcon type="group-pir" name="Groupe de PIR" size={32} /> | [Groupe de PIR](./group-pir.md) | Gère un groupe de plusieurs capteurs de mouvements |

### Chauffage, air et eau

| | Widget | Description |
|:---:|---|---|
| <WidgetIcon type="thermostat" name="Thermostat" size={32} /> | [Thermostat](./thermostat.md) | Gère un thermostat. Compatible avec le plugin officiel |
| <WidgetIcon type="air-con" name="Climatiseur" size={32} /> | [Climatiseur](./air-con.md) | Gère un climatiseur |
| <WidgetIcon type="fan" name="Ventilation" size={32} /> | [Ventilation](./fan.md) | Gère un ventilateur ou une VMC : marche, vitesses, oscillation et modes |
| <WidgetIcon type="humidifier" name="Humidificateur" size={32} /> | [Humidificateur](./humidifier.md) | Gère un humidificateur ou un déshumidificateur : humidité, consigne, réservoir et modes |
| <WidgetIcon type="water-heater" name="Chauffe-eau" size={32} /> | [Chauffe-eau](./water-heater.md) | Gère un chauffe-eau ou un ballon d'eau chaude : température, chauffe, modes et consommation |
| <WidgetIcon type="valve" name="Vanne / arrosage" size={32} /> | [Vanne / arrosage](./valve.md) | Gère une vanne d'eau, de gaz ou d'arrosage : ouverture, durée, débit et humidité du sol |

### Sécurité

| | Widget | Description |
|:---:|---|---|
| <WidgetIcon type="alarm" name="Alarme" size={32} /> | [Alarme](./alarm.md) | Gère une alarme |
| <WidgetIcon type="group-alarm" name="Groupe d'alarmes" size={32} /> | [Groupe d'alarmes](./group-alarm.md) | Gère un groupe d'alarmes |
| <WidgetIcon type="lock" name="Serrure" size={32} /> | [Serrure](./lock.md) | Gère une serrure connectée |
| <WidgetIcon type="siren" name="Sirène" size={32} /> | [Sirène](./siren.md) | Gère une sirène |
| <WidgetIcon type="presence" name="Présence" size={32} /> | [Présence](./presence.md) | Montre qui est à la maison |

### Caméras et multimédia

| | Widget | Description |
|:---:|---|---|
| <WidgetIcon type="camera" name="Caméra" size={32} /> | [Caméra](./camera.md) | Permet d'afficher une caméra |
| <WidgetIcon type="frigate" name="Caméra Frigate" size={32} /> | [Caméra Frigate](./frigate.md) | Permet d'afficher le live et l'historique d'une caméra Frigate |
| <WidgetIcon type="media-player" name="Lecteur multimedia" size={32} /> | [Lecteur multimedia](./media-player.md) | Gère un équipement multimedia |
| <WidgetIcon type="tv-remote" name="Télécommande" size={32} /> | [Télécommande](./tv-remote.md) | Télécommande d'un téléviseur ou d'un boîtier : navigation, volume, chaînes, lecture et sources |
| <WidgetIcon type="image" name="Image" size={32} /> | [Image](./image.md) | Permet d'afficher une image |
| <WidgetIcon type="webview" name="Web View" size={32} /> | [Web View](./webview.md) | Permet d'afficher un design, le dashboard ou n'importe quelle page Web. Astuce : Pour un affichage direct dans un menu, configurez l'affichage forcé sur Détail (ce widget doit être unique dans le menu) |

### Génériques

| | Widget | Description |
|:---:|---|---|
| <WidgetIcon type="generic-info-binary" name="Générique binaire" size={32} /> | [Générique binaire](./generic-info-binary.md) | Widget générique pour afficher les infos d'une commande binaire |
| <WidgetIcon type="group-generic-info-binary" name="Groupe de génériques binaires" size={32} /> | [Groupe de génériques binaires](./group-generic-info-binary.md) | Gère un groupe de plusieurs widgets générique info binaire |
| <WidgetIcon type="generic-info-numeric" name="Générique numérique" size={32} /> | [Générique numérique](./generic-info-numeric.md) | Widget générique pour afficher les infos d'une commande info numérique |
| <WidgetIcon type="generic-info-string" name="Générique texte" size={32} /> | [Générique texte](./generic-info-string.md) | Widget générique pour afficher les infos d'une commande info texte (sous-type string) |
| <WidgetIcon type="generic-switch" name="Générique switch" size={32} /> | [Générique switch](./generic-switch.md) | Widget générique pour un switch (commande ON/OFF) |
| <WidgetIcon type="generic-slider" name="Générique slider" size={32} /> | [Générique slider](./generic-slider.md) | Gère un slider |
| <WidgetIcon type="generic-action-other" name="Générique actions" size={32} /> | [Générique actions](./generic-action-other.md) | Permet des lancer des commandes action (de tous types) |
| <WidgetIcon type="generic-message" name="Générique message" size={32} /> | [Générique message](./generic-message.md) | Permet l'utilisation d'une commande de type message |
| <WidgetIcon type="choices-list" name="Liste de choix" size={32} /> | [Liste de choix](./choices-list.md) | Gère une liste |
| <WidgetIcon type="mode" name="Mode" size={32} /> | [Mode](./mode.md) | Affiche une liste de modes et permet de les sélectionner |
| <WidgetIcon type="event" name="Evénement" size={32} /> | [Evénement](./event.md) | Permet de réaliser la mise à jour d'une commande info |

### Historiques

| | Widget | Description |
|:---:|---|---|
| <WidgetIcon type="history" name="Historique" size={32} /> | [Historique](./history.md) | Permet d'afficher un historique de commande |
| <WidgetIcon type="group-history" name="Groupe d'historiques" size={32} /> | [Groupe d'historiques](./group-history.md) | Permet d'afficher des historiques de commandes |

### Localisation

| | Widget | Description |
|:---:|---|---|
| <WidgetIcon type="geoloc" name="Géolocalisation" size={32} /> | [Géolocalisation](./geoloc.md) | Permet d'afficher un point de localisation |
| <WidgetIcon type="group-geoloc" name="Groupe de géolocalisation" size={32} /> | [Groupe de géolocalisation](./group-geoloc.md) | Permet d'afficher plusieurs géolocalisation sur une seule et même carte |

### Résumés et favoris

| | Widget | Description |
|:---:|---|---|
| <WidgetIcon type="widgets-summary" name="Résumé" size={32} /> | [Résumé](./widgets-summary.md) | Affiche un résumé de plusieurs widgets |
| <WidgetIcon type="room" name="Résumé de pièce" size={32} /> | [Résumé de pièce](./room.md) | Affiche le résumé d'une pièce associée à un objet Jeedom |
| <WidgetIcon type="favorites" name="Favoris" size={32} /> | [Favoris](./favorites.md) | Affiche des widgets favoris |

### Autres

| | Widget | Description |
|:---:|---|---|
| <WidgetIcon type="scenario" name="Scénario" size={32} /> | [Scénario](./scenario.md) | Gestion d'un scénario |
| <WidgetIcon type="calendar" name="Agenda" size={32} /> | [Agenda](./calendar.md) | Montre les événements d'un ou plusieurs agendas du plugin Agenda |
| <WidgetIcon type="robot" name="Robot" size={32} /> | [Robot](./robot.md) | Gère un robot aspirateur ou un robot tondeuse : état, batterie, démarrage, retour à la base, pièces et programmes |
| <WidgetIcon type="timer" name="Minuteur" size={32} /> | [Minuteur](./timer.md) | Affiche et commande un minuteur ou un compte à rebours |
| <WidgetIcon type="appLauncher" name="Lanceur d'application" size={32} /> | [Lanceur d'application](./appLauncher.md) | Permet de lancer une application. !! Uniquement compatible Android !! |

<!-- AUTO:LIST:END -->
