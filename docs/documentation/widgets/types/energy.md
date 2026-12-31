---
title: "Énergie"
hide_title: true
description: "D'où vient l'électricité et où elle va : panneaux solaires, batterie, réseau et maison."
keywords: ["panneaux solaires", "photovoltaïque", "Linky", "compteur", "batterie", "consommation"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="energy" name="Énergie" summary="D'où vient l'électricité et où elle va : panneaux solaires, batterie, réseau et maison." family="Énergie" familyId="energie" since="2.0.0" />

<WidgetShots type="energy" name="Énergie" />

<AtGlance view="Le schéma des échanges en direct, puis le bilan du jour." />
<!-- AUTO:HEADER:END -->

## Choisir les commandes

Seule la commande **Réseau** est obligatoire. Ajoutez ensuite ce que vous avez : une source sans commande n'est pas affichée.

| Votre installation | Commandes à choisir |
|---|---|
| Compteur seul | **Réseau** |
| Panneaux solaires, compteur avec une seule valeur (positive ou négative) | **Réseau**, **Solaire** |
| Panneaux solaires, compteur avec deux valeurs (Linky en mode producteur) | **Réseau** (soutirage), **Réseau : injection**, **Solaire** |
| Avec une batterie | En plus : **Batterie** et **Niveau de la batterie** |

Les puissances peuvent être en W, VA ou kW, et les énergies du jour en Wh ou kWh : l'unité de la commande est utilisée. Sans unité, le widget compte en W et en kWh.

La **Création automatique** ne propose pas ce type : les commandes viennent en général de plusieurs équipements (compteur, onduleur, batterie), il faut les choisir à la main.

## Sens des puissances

Une puissance est **positive quand elle va vers la maison** et négative quand elle en repart :

| Commande | Valeur positive | Valeur négative |
|---|---|---|
| **Réseau** | La maison achète (soutirage) | La maison injecte |
| **Batterie** | La batterie alimente la maison | La batterie charge |

- Si votre compteur ou votre batterie fait l'inverse, cochez **Réseau : sens inversé** ou **Batterie : sens inversé**
- Si votre matériel donne deux valeurs toujours positives, choisissez la seconde dans **Réseau : injection** ou **Batterie : charge**
- Sous 10 W, le widget considère que rien ne circule : cela évite d'afficher la veille d'un onduleur

## Consommation de la maison

Si elle est mesurée, choisissez-la dans **Maison**. Sinon elle est calculée : solaire + batterie + réseau, chacun avec son signe.

Avec un compteur seul, sans panneaux ni batterie, c'est simplement la puissance du compteur.

## Bilan du jour

Avec les commandes d'énergie du jour, le widget affiche la production, la consommation, le soutirage et l'injection, et calcule :

- l'**autoconsommation** : la part de votre production que vous n'avez pas injectée. Il faut **Production du jour** et **Injection du jour**
- l'**autonomie** : la part de votre consommation qui ne vient pas du réseau. Il faut **Soutirage du jour** et la consommation du jour

Sans **Consommation du jour**, celle-ci est calculée à partir de la production, du soutirage et de l'injection. Avec une batterie ce calcul serait faux : choisissez alors la commande, sinon l'autonomie n'est pas affichée.

## Utilisation

- **Vignette** : la consommation de la maison et l'échange avec le réseau (« Soutirage 320 W », « Injection 900 W », « Autonome »)
- **Carte** : en plus, une barre qui montre d'où vient l'électricité consommée, puis la puissance de chaque source. La flèche vers le bas veut dire « vers la maison »
- **Pleine largeur** (dans **Affichage forcé**, style Dynamique) : le schéma complet des flux entre les panneaux, la batterie, le réseau et la maison, avec le bilan du jour à côté si l'écran est assez large
- **Grand widget** et page de détails : le schéma et le bilan du jour. Dans la grande vue ouverte en touchant le widget, un point se déplace sur chaque ligne dans le sens du courant (sauf si votre téléphone est réglé pour réduire les animations)
- La page de détails contient aussi l'historique de toutes les puissances historisées, sur un même graphique

<WidgetShots type="energy" only="wide" name="Énergie" label="Carte en pleine largeur, sur une tablette" />

En style Dynamique, le schéma et le bilan du jour peuvent être masqués dans la [personnalisation du widget](/docs/documentation/widgets/apparence#personnaliser).

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Réseau" type="Commande info numérique" required>

Puissance échangée avec le réseau : positive quand la maison achète, négative quand elle injecte. Si votre compteur donne deux valeurs (Linky), la puissance soutirée

</Option>

<Option name="Réseau : injection" type="Commande info numérique">

Puissance injectée, si votre compteur la donne dans une commande séparée (valeur positive)

</Option>

<Option name="Solaire" type="Commande info numérique">

Puissance produite par les panneaux

</Option>

<Option name="Batterie" type="Commande info numérique">

Puissance de la batterie : positive quand elle alimente la maison, négative quand elle charge. Avec deux commandes, la puissance de décharge

</Option>

<Option name="Batterie : charge" type="Commande info numérique">

Puissance de charge, si elle est dans une commande séparée (valeur positive)

</Option>

<Option name="Niveau de la batterie" type="Commande info numérique">

Charge de la batterie, en %

</Option>

<Option name="Maison" type="Commande info numérique">

Consommation de la maison, si elle est mesurée. Sinon elle est calculée à partir des autres puissances

</Option>

<Option name="Production du jour" type="Commande info numérique">

Énergie produite aujourd'hui (kWh ou Wh)

</Option>

<Option name="Soutirage du jour" type="Commande info numérique">

Énergie achetée aujourd'hui (kWh ou Wh)

</Option>

<Option name="Injection du jour" type="Commande info numérique">

Énergie injectée aujourd'hui (kWh ou Wh)

</Option>

<Option name="Consommation du jour" type="Commande info numérique">

Énergie consommée par la maison aujourd'hui (kWh ou Wh). Avec une batterie, elle est nécessaire pour l'autonomie du jour

</Option>

</Options>

### Réglages

<Options>

<Option name="Réseau : sens inversé" type="Case à cocher">

À activer si la commande Réseau est négative quand la maison achète. Sans effet avec une commande d'injection séparée

</Option>

<Option name="Batterie : sens inversé" type="Case à cocher">

À activer si la commande Batterie est positive pendant la charge. Sans effet avec une commande de charge séparée

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#value#` | Consommation de la maison, en W |
| `#solar#` | Production solaire, en W |
| `#grid#` | Réseau, en W (négatif = injection) |
| `#battery#` | Batterie, en W (négatif = charge) |
| `#level#` | Niveau de la batterie, en % |
| `#autonomy#` | Autonomie du jour, en % |

<!-- AUTO:CONFIG:END -->
