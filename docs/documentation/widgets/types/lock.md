---
title: "Serrure"
hide_title: true
description: "Une serrure connectée, avec l'état de la porte, la batterie et la dernière personne passée."
keywords: ["serrure", "verrou"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="lock" name="Serrure" summary="Une serrure connectée, avec l'état de la porte, la batterie et la dernière personne passée." family="Sécurité et présence" familyId="securite" since="2.0.0" />

<WidgetShots type="lock" name="Serrure" />

<AtGlance tap="Verrouille ou déverrouille la serrure." view="L'état de la serrure et ses boutons : verrouiller, déverrouiller et, si elle le permet, ouvrir la porte." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Statut" type="Commande info" required generic="LOCK_STATE">

Etat de la serrure (Verrouillée=1, Déverrouillée=0)

</Option>

<Option name="Verrouiller" type="Commande action" required generic="LOCK_CLOSE">

Verrouillage de la serrure

</Option>

<Option name="Déverrouiller" type="Commande action" required generic="LOCK_OPEN">

Déverrouillage de la serrure

</Option>

<Option name="Ouvrir la porte" type="Commande action">

Serrure capable de tirer le pêne : la porte s'ouvre

</Option>

<Option name="Porte" type="Commande info" generic="OPENING">

Contact de la porte (Fermée=0, Ouverte=1)

</Option>

<Option name="Batterie" type="Commande info" generic="BATTERY">

Niveau de batterie en %

</Option>

<Option name="Dernier utilisateur" type="Commande info">

Nom de la dernière personne ayant utilisé la serrure

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil, Contrôle depuis l'écran de verrouillage. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Statut 'Verrouillée' ou 'Déverrouillée' |
| `#battery#` | Niveau de batterie |
| `#user#` | Dernier utilisateur |

<!-- AUTO:CONFIG:END -->
