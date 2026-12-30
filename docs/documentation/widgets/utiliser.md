---
title: Utiliser les widgets
description: "Toucher, glisser, appui long, grande vue : les gestes des widgets en style Dynamique."
---

Cette page décrit le style **Dynamique**, celui de l'application par défaut. En style **Classique**, toucher un widget ouvre sa page de détails. Pour passer de l'un à l'autre, voir [Apparence des widgets](./apparence.md).

## Les gestes {#gestes}

<Figures>
  <Figure src="/img/app/widgetStyleCards.png" alt="Une page en cartes" width="280px">Des cartes</Figure>
  <Figure src="/img/app/widgetStyleVignettes.png" alt="La même page en vignettes" width="280px">Les mêmes widgets en vignettes</Figure>
</Figures>

| Geste | Effet |
|---|---|
| **Toucher l'icône** | L'action principale : allumer, ouvrir, lancer... S'il y a plusieurs choix possibles, la grande vue s'ouvre |
| **Toucher le widget** | Ouvre sa [grande vue](#grande-vue) |
| **Glisser vers la gauche ou la droite** | Règle l'intensité, le volume, la vitesse d'un ventilateur... |
| **Glisser vers le haut ou le bas** | Règle la position d'un volet |
| **Toucher deux fois** | Ouvre la [page de détails](/docs/documentation/app/pages/details) |
| **Appui long**, ou clic droit sur un ordinateur | Ouvre le menu : éditer, personnaliser, déplacer, retirer, programmer |

Chaque fiche du [catalogue](./catalogue.md) dit ce que font ces gestes pour ce widget.

:::tip Bon à savoir
- La commande part quand vous **levez le doigt**. Si vous revenez au point de départ, rien n'est envoyé.
- Pour faire défiler la page à partir d'un volet, posez le doigt sur le **haut** du widget.
- Le nouvel état s'affiche tout de suite. Si Jeedom ne le confirme pas dans les 5 secondes, le widget revient à l'état réel.
:::

### Widgets de contenu

Toucher une caméra, une image, une courbe, une carte, une page web, un résumé ou des favoris ouvre directement leur **page de détails**.

Dans un [Résumé](./types/widgets-summary.md) ou des [Favoris](./types/favorites.md), un appui long sur une icône lance son action.

### Changer ce que fait un appui {#action-sur-widget}

Appui long → **Personnaliser ce widget** → **Action sur widget**. Vous pouvez par exemple choisir `Page détails` pour l'ouvrir directement.

## La grande vue {#grande-vue}

Elle s'ouvre par-dessus la page, avec des commandes adaptées à l'appareil : intensité et couleur d'une lampe, position d'un volet, consigne et modes d'un thermostat, historique d'un capteur, membres d'un groupe...

<Figures>
  <Figure src="/img/app/widgetStyleLight.png" alt="Grande vue d'une lampe" width="230px">Lampe</Figure>
  <Figure src="/img/app/widgetStyleShutter.png" alt="Grande vue d'un volet" width="230px">Volet</Figure>
  <Figure src="/img/app/widgetStyleThermostat.png" alt="Grande vue d'un thermostat" width="230px">Thermostat</Figure>
</Figures>

En haut à droite, un bouton ouvre la page de détails et la croix ferme la vue.

## Glisser pour confirmer {#confirmer}

Quand une commande [demande une confirmation](./reglages.md#securite), un curseur apparaît. Glissez-le **jusqu'au bout** pour envoyer la commande. Relâché avant la fin, il revient en place et rien n'est envoyé.

<Figures>
  <Figure src="/img/app/widgetStyleSlide.png" alt="Curseur de confirmation" width="380px" />
</Figures>

Les commandes protégées par un mot de passe ou par l'empreinte affichent leur propre demande.

## La courbe des capteurs {#capteurs}

En carte, un capteur numérique (température, humidité, puissance, luminosité...) affiche en plus :

- la courbe des dernières 24 heures ;
- le minimum et le maximum du jour, à moins d'avoir choisi un sous-titre, qui prend alors leur place ;
- une flèche quand la valeur monte ou descend nettement par rapport à l'heure précédente.

Il faut pour cela que la commande soit **historisée dans Jeedom**.
