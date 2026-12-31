---
title: "Présence"
hide_title: true
description: "Qui est à la maison, et où sont les autres."
keywords: ["qui est là", "personnes", "occupation"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="presence" name="Présence" summary="Qui est à la maison, et où sont les autres." family="Sécurité et présence" familyId="securite" since="2.0.0" />

<WidgetShots type="presence" name="Présence" />

<AtGlance view="Une ligne par personne, avec le lieu et depuis quand elle y est." />
<!-- AUTO:HEADER:END -->

## Ajouter les personnes

Ajoutez dans **Personnes** une commande info par personne (ou par animal), puis donnez à chacune :

- un **nom** : ses initiales sont affichées s'il n'y a pas de photo
- une **image** si vous voulez : une photo importée dans les images personnelles, ou une icône

L'ordre de la liste est celui du widget. Toutes les sources conviennent : téléphone (géolocalisation de JeeConnect, Wi-Fi), badge, plugin de présence...

## Valeurs reconnues

| Valeur de la commande | Affichage |
|---|---|
| 1, oui, home, maison, à la maison, présent | À la maison |
| 0, non, away, absent, parti, dehors | Absent |
| Un autre texte (« Travail », « École »...) | Absent, avec le nom du lieu |
| Vide, inconnu, unavailable | Inconnu, la personne n'est pas comptée |

Si votre commande vaut 1 quand la personne est **absente**, cochez **Inverser** dans les réglages de la commande, depuis l'application (**Editer ce widget**).

La **Création automatique** ne propose pas ce type : les commandes viennent en général de plusieurs équipements.

## Utilisation

- **Vignette** : le nombre de présents, « Tout le monde est là » ou « Maison vide »
- **Carte** : en plus, un portrait par personne, entouré de vert si elle est à la maison, avec un petit symbole pour le lieu
- **Grand widget** et page de détails : une ligne par personne, avec le lieu et depuis quand elle y est

Le widget affiche seulement des informations. Dans la voiture, il donne le nom des personnes présentes.

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Personnes" type="Liste de commandes" required>

Une info par personne : 1 si elle est à la maison, 0 si elle est absente, ou le nom du lieu où elle se trouve. Donnez à chacune un nom et, si vous le voulez, une photo

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Etat affiché par le widget |
| `#home#` | Noms des personnes présentes |
| `#away#` | Noms des personnes absentes |
| `#count#` | Nombre de personnes présentes |

<!-- AUTO:CONFIG:END -->
