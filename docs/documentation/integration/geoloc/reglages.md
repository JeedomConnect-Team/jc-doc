---
title: Précision et batterie
description: "Fiabiliser les lieux, régler la fréquence et la précision des positions, garder les trajets sans réseau."
keywords: ["GPS", "consommation de batterie", "autonomie"]
---

Les réglages d'origine conviennent dans la plupart des cas. Si vos lieux réagissent mal, commencez par ces vérifications.

## Fiabiliser ses lieux {#geofencingTips}

1. **Un rayon d'au moins 200 m** pour chaque lieu.
2. **Les autorisations** : localisation sur `Toujours autoriser`, position exacte activée.
3. **Sur Android, pas d'économie de batterie** pour JeeConnect. Certaines marques ont leur propre réglage en plus de celui d'Android.
4. **Le [tracking](./index.md#tracking)** si quelques minutes de retard vous gênent.

## Paramètres avancés {#advanced}

Ils sont dans `Préférences` → `Géolocalisation` → `Paramètres avancés`.

<Figures>
  <Figure src="/img/app/geoAdvanced.png" alt="Les paramètres avancés de la géolocalisation" width="300px" />
</Figures>

| Réglage | Effet | D'origine |
|---|---|---|
| **Précision** | Haute, moyenne, faible ou très faible. Plus elle est haute, plus la batterie travaille | Haute |
| **Distance** | Distance à parcourir entre deux positions, en mètres | 10 |
| **Désactiver l'élasticité** | L'application espace les positions quand vous allez vite. Cette option garde la distance fixe | Non |
| **Multiplicateur d'élasticité** | Plus il est élevé, plus les positions sont espacées à grande vitesse | 1 |
| **Intervalle de mise à jour** *(sauf iPhone)* | Temps entre deux positions, en millisecondes. Sert seulement si la distance est à 0 | 1000 |
| **Points d'enregistrements** | Positions gardées sans réseau ([voir](#maxRecords)) | Illimité |
| **Précision geofencing élevée** *(Android, version APK)* | Lieux plus réactifs, au prix de la batterie. Moins fiable que le tracking | Non |
| **Debug** | Un son à chaque changement d'état, pour vérifier que tout fonctionne | Non |
| **Accès aux logs** | Le journal de la géolocalisation, à joindre à une demande d'aide | |

Un ordinateur n'a que la précision, la distance, l'intervalle et les logs. La page permet aussi de choisir le **fond de carte**.

## Sans réseau {#maxRecords}

Sans connexion, l'appareil garde ses positions et les envoie quand elle revient. **Points d'enregistrements** choisit combien en garder :

- **Illimité** : tout le trajet est envoyé, l'historique est complet ;
- **Le dernier seulement** : seule la dernière position est envoyée ;
- **Aucun** : les positions relevées sans réseau sont perdues.

Les entrées et sorties de lieu sont toujours gardées, quel que soit ce choix.
