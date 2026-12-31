---
title: "Sirène"
hide_title: true
description: "Une sirène : voir si elle sonne, l'arrêter, la déclencher ou la tester."
keywords: ["sirène"]
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="siren" name="Sirène" summary="Une sirène : voir si elle sonne, l'arrêter, la déclencher ou la tester." family="Sécurité et présence" familyId="securite" since="2.0.0" />

<WidgetShots type="siren" name="Sirène" />

<AtGlance tap="Arrête la sirène si elle sonne. Sinon ouvre la grande vue : elle n'est jamais déclenchée depuis la page." view="L'état de la sirène et ses boutons : déclencher, arrêter et tester." />
<!-- AUTO:HEADER:END -->

## Utilisation



- **Déclencher** : ce bouton n'est jamais directement sur la grille. Il se trouve dans la page de détails du widget et, avec le style Dynamique, dans sa grande vue. Pour éviter un déclenchement par erreur, vous pouvez aussi demander une confirmation ou un code dans les réglages de la commande.
- **Arrêter** : quand la sirène est en marche, un appui sur son icône l'arrête, et un bouton stop apparaît sur la carte.
- **Tester** : à renseigner seulement si votre sirène a sa propre commande de test. JeeConnect ne déclenche pas la sirène pour l'arrêter ensuite de lui-même.

Avec le style Dynamique, la page d'une pièce affiche une pastille rouge « Sirène » tant que l'une de ses sirènes est en marche.

Dans la voiture et dans les contrôles d'appareils Android, seul l'arrêt est proposé.

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Statut" type="Commande info" required generic="SIREN_STATE">

Etat de la sirène (En marche=1, Prête=0)

</Option>

<Option name="Déclencher" type="Commande action" generic="SIREN_ON">

Commande pour déclencher la sirène

</Option>

<Option name="Arrêter" type="Commande action" required generic="SIREN_OFF">

Commande pour arrêter la sirène

</Option>

<Option name="Tester" type="Commande action">

Commande de test de la sirène, si elle en a une

</Option>

<Option name="Batterie" type="Commande info" generic="BATTERY">

Niveau de batterie en %

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires, Masquer l'appareil, Contrôle depuis l'écran de verrouillage. Voir les [réglages communs](../reglages.md).

## Variables {#variables}

À écrire dans le nom, le sous-titre ou une condition : l'application les remplace par leur valeur. Voir les [textes dynamiques](../textes-dynamiques.md).

| Variable | Valeur |
|---|---|
| `#room#` | Pièce |
| `#statusText#` | Statut 'Prête' ou 'En marche' |
| `#battery#` | Niveau de batterie |

<!-- AUTO:CONFIG:END -->
