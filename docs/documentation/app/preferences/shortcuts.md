---
title: Raccourcis
keywords: ["tuile", "réglages rapides", "raccourci", "contrôle des appareils"]
---

Deux types de raccourcis donnent accès à Jeedom sans ouvrir l'application. Ils se règlent dans la carte **Service et actions** des Préférences.

| | Raccourcis d'application | Raccourcis rapides |
|---|---|---|
| Où | Appui long sur l'icône de l'application | Volet des réglages rapides d'Android |
| Nombre | 4 | 10 |
| Actions | Ouvrir une page, exécuter une commande, lancer un scénario | Allumer / éteindre, avec affichage de l'état |
| Android | ✅ | ✅ |
| iOS | ✅ | |

## Raccourcis d'application

Le bouton **+** ajoute un raccourci. La poignée à droite change l'ordre, un glissement sur le côté supprime le raccourci, et un appui ouvre ses réglages :

<Figures>
  <Figure src="/img/app/shortcutEdit.png" alt="Réglages d'un raccourci" width="360px" />
</Figures>

- **Nom** : texte affiché sous l'icône de l'application.
- **Icône** : à choisir parmi celles proposées.
- **Type d'action** :
  - **Afficher page** : un menu du bas ou du haut, un widget, les notifications, l'interface web, les scénarios, les pièces, la timeline ou les messages ;
  - **Exécuter une commande** ;
  - **Lancer un scénario**.

Enregistrez avec l'icône disquette de la barre du haut. Pour utiliser un raccourci, faites un appui long sur l'icône de JeeConnect sur l'écran d'accueil de l'appareil.

## Raccourcis rapides *(Android)* {#quickTiles}

Ce sont les tuiles du volet des réglages rapides d'Android, à côté du Wi-Fi ou de la lampe torche. Dix tuiles sont disponibles.

<Figures>
  <Figure src="/img/app/quickTiles.png" alt="La liste des raccourcis rapides" width="360px" />
</Figures>

### Configurer une tuile

Appuyez sur un raccourci de la liste :

<Figures>
  <Figure src="/img/app/quickTileEdit.png" alt="Réglages d'un raccourci rapide" width="360px" />
</Figures>

- **Importer depuis un widget** : reprend le nom, l'icône et les commandes d'un widget existant. C'est le plus rapide.
- **Titre**, **Sous-titre**, **Icône** : ce qu'affiche la tuile.
- **Commande ON** et **Commande OFF** : un appui envoie la commande ON si la tuile est éteinte, OFF si elle est allumée. Une confirmation ou un mot de passe peut être demandé.
- **Commande Status** : l'info binaire qui donne l'état de la tuile.
- **Bloquer l'action ON / OFF sur l'écran de verrouillage** : ignore l'appui tant que l'appareil est verrouillé. À activer pour un portail ou une alarme.

Enregistrez avec l'icône disquette.

:::note
Une commande qui demande une confirmation ou un mot de passe n'est jamais exécutée depuis l'écran de verrouillage.
:::

### Ajouter la tuile au volet

- **Android 13 ou plus récent** : appuyez sur le **+** du raccourci, Android propose de l'ajouter.
- **Versions plus anciennes** : ouvrez le volet des réglages rapides, passez en modification et glissez la tuile JeeConnect dans la partie active. La liste indique `Actif` ou `Inactif` pour chaque raccourci.

:::tip Plusieurs Jeedom
Chaque raccourci garde le Jeedom affiché au moment où il a été configuré. Pour modifier une tuile d'un autre Jeedom, affichez d'abord ce Jeedom. Voir [Le rôle de chaque Jeedom](/docs/documentation/app/multiJeedom#le-rôle-de-chaque-jeedom).
:::
