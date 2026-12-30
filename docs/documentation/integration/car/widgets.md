---
title: Les widgets en voiture
description: "Ce que chaque widget affiche sur l'écran de la voiture, et ce que fait un appui."
---

Un appui sur une tuile agit tout de suite quand il n'y a qu'une chose à faire. Sinon, il ouvre la liste des commandes.

<Figures>
  <Figure src="/img/app/carShutter.png" alt="Les commandes d'un volet dans la voiture" width="350px">Un volet</Figure>
  <Figure src="/img/app/carPanel.png" alt="Les commandes d'un thermostat dans la voiture" width="350px">Un thermostat</Figure>
</Figures>

L'icône est celle du widget dans l'application, avec ses [images conditionnelles](../../widgets/apparence.md) et vos propres images. Sur CarPlay, chaque favori est une ligne de liste, et l'appui fait la même chose.

## Éclairage, prises et ouvertures {#eclairage}

| Widget | Affiche | Appui |
|---|---|---|
| **Lumière, prise, interrupteur** | ON ou OFF | Allume ou éteint |
| **Lumière à variation ou de couleurs** | État et luminosité : « ON · 60 % » | Marche, arrêt et intensité à 25, 50, 75 ou 100 % |
| **Volet** | Position, ou Ouvert / Fermé | Monter, stop, descendre, et 0, 50 ou 100 % si le volet connaît sa position |
| **Portail** | Ouvert / Fermé | Ouvre ou ferme si l'état est connu, sinon ouvrir, partiel ou fermer |
| **Porte de garage** | Ouvert / Fermé | Ouvre ou ferme si l'état est connu, sinon ouvrir ou fermer |
| **Vanne, arrosage** | Ouverte / Fermée | Ouvre ou ferme \* |

## Sécurité et présence {#securite}

| Widget | Affiche | Appui |
|---|---|---|
| **Serrure** | Verrouillée / Déverrouillée | Verrouille ou déverrouille |
| **Alarme** | Armée, désarmée, ou le mode | Armer, désarmer, ou liste des modes |
| **Sirène** | Prête / En marche | L'arrête. Elle ne peut pas être déclenchée depuis la voiture |
| **Porte, fenêtre, mouvement** | État | – |
| **Présence** | Les personnes à la maison, ou « Maison vide » | – |

## Climat et eau {#climat}

| Widget | Affiche | Appui |
|---|---|---|
| **Thermostat** | Température → consigne · mode | Consigne − / + et modes |
| **Climatiseur** | État · consigne · mode | Marche, arrêt, consigne − / +, modes |
| **Ventilation** | Mode et vitesse, ou Arrêté | Allume ou éteint \* |
| **Humidificateur** | Humidité et état, ou l'état du réservoir | Allume ou éteint \* |
| **Chauffe-eau** | Température et état | Allume ou éteint \* |
| **Qualité de l'air** | Niveau et mesure la plus mauvaise | – |
| **Météo** | Température et temps actuel | – |

## Scénarios, modes et actions {#actions}

| Widget | Affiche | Appui |
|---|---|---|
| **Scénario** | – | Le lance |
| **Mode, liste de choix** | Le choix actif | Liste des choix, l'actif coché |
| **Générique actions** | – | Lance l'action, ou la liste s'il y en a plusieurs |
| **Curseur** | Valeur | − / +, et valeurs minimum, milieu et maximum |
| **Robot** | Ce qu'il fait et sa batterie : « Nettoie · 74 % » | Le démarre, ou le renvoie à sa base s'il travaille |
| **Composant Bouton** | Le texte du bouton | Lance ses commandes et ses scénarios. Ses autres actions, comme un changement de page, restent réservées à l'application |

## Multimédia {#multimedia}

| Widget | Affiche | Appui |
|---|---|---|
| **Lecteur multimédia** | Titre et artiste | Lecture, pause, précédent, suivant, volume, muet, marche, arrêt |
| **Télécommande** | Source et chaîne, ou Éteint | Allume ou éteint \* |

## Mesures et informations {#mesures}

Ces widgets s'affichent sans rien commander.

| Widget | Affiche |
|---|---|
| **Température, humidité, luminosité, puissance, numérique, texte, événement** | La valeur |
| **Énergie** | Consommation de la maison · production solaire · échange avec le réseau |
| **Tarif Tempo** | Couleur du jour · heures creuses ou pleines · couleur de demain |
| **Agenda** | L'événement en cours et sa fin, ou le prochain |
| **Minuteur** | En cours ou en pause, et les minutes restantes |
| **Compteur** | La valeur et l'objectif |

## Groupes {#groupes}

| Widget | Affiche | Appui |
|---|---|---|
| **Groupe** de lumières, de prises, de volets... | Combien sont allumés ou ouverts : « 2/5 » | Ouvre le groupe : tout allumer, tout éteindre, tout monter ou tout descendre, puis chaque élément |
| **Résumé, favoris** | Nombre d'éléments | Ouvre la liste de ses widgets |

\* Si le widget a un état et ses deux commandes. Sinon, il ne fait qu'afficher.

## Confirmation et code {#confirmation}

- Une action qui demande une **confirmation** dans l'application la demande aussi dans la voiture.
- Une action protégée par un **code** n'est pas disponible : il n'y a pas de clavier en roulant. Si toutes les actions d'un widget sont protégées, il n'affiche que son état.

## Ce qui ne s'affiche pas {#exclus}

- **Caméra, Frigate, image, page web, historique** : pas de vidéo, de page web ni de graphique en voiture.
- **Générique message** : il faudrait taper un texte.
- **Lanceur d'application, JC, géolocalisation, résumé de pièce**, et les composants image et séparateur.
