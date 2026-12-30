---
title: Gestion des données
description: "Recharger la configuration et les données de Jeedom, gérer ses images, vider le cache."
---

L'application garde une copie de ce qu'elle reçoit de Jeedom, pour s'ouvrir plus vite. `Préférences` → **Gestion des données** permet de la mettre à jour ou de l'effacer.

<Figures>
  <Figure src="/img/app/dataManagement.png" alt="Gestion des données" width="360px" />
</Figures>

:::tip Une modification faite dans Jeedom n'apparaît pas ?
- Un menu, une page ou un widget : **Recharger la configuration**.
- Un objet, un équipement, une commande ou un scénario : **Recharger les données**.
:::

<Options>
<Option name="Recharger la configuration">

Relit les menus, les pages et les widgets de l'[équipement](/docs/documentation/plugin/equipment/deviceConfig). Toucher le logo, en haut du menu principal, fait la même chose.

</Option>
<Option name="Recharger les données">

Relit la liste des objets, des équipements, des commandes et des scénarios de Jeedom.

</Option>
<Option name="Rechargement auto">

Recharge les données tous les X jours, semaines ou mois, ou jamais. Cela se fait à l'ouverture de l'application, quand le délai est écoulé.

</Option>
<Option name="Gestion des images">

Vos propres images, celles que vous choisissez pour les widgets, les menus et les fonds. **+** en ajoute une depuis votre appareil, la corbeille supprime celles que vous sélectionnez.

</Option>
<Option name="Vider le cache">

Efface les fichiers temporaires, dont la copie de vos images. Vos réglages sont conservés, et les images sont téléchargées à nouveau quand il le faut.

</Option>
<Option name="Paramètres système">

Ouvre la page de JeeConnect dans les réglages de l'appareil : autorisations, notifications, batterie...

</Option>
</Options>
