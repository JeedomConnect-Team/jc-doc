---
title: Remplacer des commandes
description: "Retrouver les widgets qui utilisent une commande Jeedom, et remplacer un équipement sans refaire ses widgets."
---

## Savoir quels widgets utilisent une commande {#utilise-par}

Jeedom affiche les widgets de Jeedom Connect dans ses listes **Utilisé par** :

- la configuration avancée d'une commande ;
- la confirmation de suppression d'un équipement ;
- le graphe des liens.

Un widget y figure pour toutes les commandes, tous les scénarios et tous les équipements qu'il utilise, y compris dans les personnalisations faites dans l'application. Le lien ouvre directement le widget.

## Remplacer un équipement ou une commande {#remplacer}

Vous avez changé une ampoule ou un module ? Inutile de refaire les widgets.

:::warning
L'outil **Remplacer** de Jeedom (Outils → Remplacer) ne modifie pas les widgets de Jeedom Connect. Utilisez celui du plugin.
:::

<Steps>

1. Ouvrez la page du plugin, puis **Plus d'options → Remplacer des commandes**.
2. Dites ce qui remplace quoi, de l'une des trois façons ci-dessous.
3. Cliquez sur **Aperçu** : il liste les widgets qui seront modifiés, et signale les associations impossibles ou douteuses.
4. Cliquez sur **Remplacer**. Les widgets et leurs personnalisations sont modifiés pour tous les équipements, et vos appareils reçoivent la nouvelle configuration.

</Steps>

| Pour... | Utilisez |
|---|---|
| Remplacer **tout un équipement** | **Associer leurs commandes** : choisissez l'ancien et le nouveau. Le plugin associe leurs commandes deux par deux. Vérifiez, et complétez celles qui n'ont pas trouvé leur équivalent |
| Réparer des widgets après une **suppression** | **Commandes supprimées utilisées par les widgets** : choisissez une remplaçante pour chaque commande disparue |
| Remplacer **une seule commande** | **Ajouter une commande** |

Le plugin associe les commandes du même type (info ou action) d'après leur identifiant logique, sinon leur nom, sinon leur type générique.

Pour annuler, faites le remplacement inverse.
