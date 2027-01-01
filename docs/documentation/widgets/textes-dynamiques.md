---
title: Textes dynamiques
description: "Afficher des valeurs de Jeedom dans le nom ou le sous-titre d'un widget, et écrire des conditions."
keywords: ["variable", "valeur d'une commande", "tag", "format de date"]
---

Le **Nom** et le **Sous-titre** d'un widget peuvent contenir des valeurs qui changent toutes seules. Les mêmes écritures servent pour les **conditions** : images, affichage du widget, couleurs...

| Vous écrivez | L'application affiche |
|---|---|
| `#room#` | Salon |
| `Il fait #1234# °C` | Il fait 21.4 °C |
| `#1234# > 25 ? 'Trop chaud' : 'Agréable'` | Agréable |
| `Vu le date(#1234#)` | Vu le 30 déc. - 18:42 |

## Les variables {#variables}

### Celles du widget

Chaque type de widget a ses variables, écrites entre deux `#` : la pièce, la valeur, l'état en toutes lettres, la batterie... La liste est dans la fiche du widget, au titre **Variables**, et dans ses réglages.

Les plus courantes :

| Variable | Valeur |
|---|---|
| `#room#` | La pièce du widget |
| `#value#` | La valeur principale |
| `#statusText#` | L'état en toutes lettres : Allumé, Fermé... |

### Vos commandes Jeedom {#commandes}

Pour utiliser la valeur d'une autre commande :

<Steps>

1. Ajoutez-la dans **Ajouter des infos**, dans les réglages du widget.
2. Insérez-la dans votre texte. Elle s'écrit avec son numéro entre deux `#`, par exemple `#1234#`.

</Steps>

Tant que la valeur n'est pas connue, rien n'est écrit à sa place.

### Dans le sous-titre {#mots}

Le sous-titre accepte aussi ces mots, **sans** les `#` :

| Mot | Remplacé par |
|---|---|
| `formatedValue` | L'état en toutes lettres |
| `elapsedTime` | Le temps écoulé depuis le dernier changement |
| `value` | La valeur principale |
| `room` | La pièce |
| `power` | La puissance |

Par exemple, `formatedValue depuis elapsedTime` affiche « Allumé depuis 1 h 12 min ».

## Les conditions {#conditions}

:::tip
Dans l'application, la plupart des conditions se [choisissent dans des listes](/docs/documentation/app/apparence/fond-ecran#choisir-la-condition), sans rien écrire. Ce qui suit sert dans le plugin, et pour les conditions plus compliquées.
:::

Une condition compare des valeurs. Elle doit être **vraie** ou **fausse** :

| Condition | Vraie quand... |
|---|---|
| `#1234# == 1` | la commande vaut 1 |
| `#1234# > 25` | elle dépasse 25 |
| `#1234# == 'Absent'` | elle contient le texte Absent |
| `#1234# > 18 && #1235# == 0` | les **deux** sont vraies |
| `#1234# > 28 \|\| #1235# == 1` | **au moins une** est vraie |

Écrivez les textes entre apostrophes, mais pas les variables : l'application s'en charge.

:::note
Une condition sans aucune variable est considérée comme vraie.
:::

## Les calculs {#calculs}

Un texte qui contient une variable peut aussi être un calcul en JavaScript :

| Vous écrivez | Résultat |
|---|---|
| `#1234# / 1000 + ' kW'` | 2.15 kW |
| `#1234# == 1 ? 'Ouvert' : 'Fermé'` | Ouvert |
| `` `Reste ${#1234#} min` `` | Reste 12 min |

L'application reconnaît toute seule ce qui est un calcul et ce qui est un texte : `Mode : #1234#` reste un texte ordinaire.

:::tip Un calcul au milieu d'un texte
Entourez tout le texte d'accents graves (`` ` ``) et chaque calcul de `${` et `}`, comme dans le dernier exemple.
:::

## Les fonctions {#fonctions}

Elles s'utilisent avec une commande ajoutée au widget, dans un texte ou dans un calcul.

| Fonction | Résultat |
|---|---|
| `time(#1234#)` | Le temps écoulé depuis le dernier changement de valeur |
| `date(#1234#)` | La date et l'heure de ce changement |
| `collect(#1234#)` | La date et l'heure de la dernière lecture, même si la valeur n'a pas changé |

Celles-ci demandent une commande **historisée dans Jeedom** :

| Fonction | Résultat |
|---|---|
| `average(#1234#)` | La moyenne |
| `min(#1234#)`, `max(#1234#)` | Le minimum, le maximum |
| `tendance(#1234#)` | `up` (en hausse), `down` (en baisse) ou `stable` |

### Mettre une date en forme {#momentjs}

`modifiedDate(#1234#)` et `collectDate(#1234#)` donnent les mêmes dates que `date` et `collect`, mais sous forme de nombre, à mettre en forme avec `moment` :

```js
`Au repos depuis le ${moment(modifiedDate(#1234#)).format('DD MMMM à HH:mm')}`
```

affiche « Au repos depuis le 30 septembre à 13:31 ». Les lettres possibles sont dans la [documentation de Moment.js](https://momentjs.com/docs/#/displaying/format/).
