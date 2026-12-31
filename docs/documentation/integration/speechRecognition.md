---
title: Reconnaissance vocale
description: "Commander Jeedom à la voix, avec un bouton ou un mot clé."
keywords: ["micro", "voix", "commande vocale", "mot clé", "assistant vocal", "hotword", "interactions"]
---

Dites « allume le salon » et Jeedom s'en charge. L'écoute se lance de deux façons :

- **un appui** sur le micro de la barre du haut ;
- **un mot clé** à prononcer, sans toucher l'appareil.

<Figures>
  <Figure src="/img/app/prefVoice.png" alt="Les préférences de la reconnaissance vocale" width="300px">La reconnaissance vocale</Figure>
  <Figure src="/img/app/prefHotword.png" alt="Le choix du mot clé et sa sensibilité" width="300px">Le mot clé</Figure>
</Figures>

## Mettre en route {#activer}

Ouvrez `Préférences` → `Reconnaissance vocale`.

<Steps>

1. Activez **Afficher l'icône** pour avoir le micro dans la barre du haut.
2. Avec **Envoyer vers**, choisissez ce que devient votre phrase (tableau ci-dessous).
3. Pour parler sans toucher l'appareil, activez aussi le **[mot clé](#mot-cle)**.

</Steps>

| Envoyer vers | Ce qui se passe |
|---|---|
| **Interactions** | Jeedom comprend la phrase avec ses interactions et répond. **Réponse** : dans un pop-up, à voix haute ou dans une commande |
| **Commande** | La phrase est envoyée à la commande choisie |
| **Scénario** | Le scénario choisi est lancé avec la phrase |

:::tip Rien n'est compris ?
Avec **Interactions**, c'est Jeedom qui interprète la phrase. Vérifiez qu'il connaît la demande dans `Outils` → `Interactions`, avec son bouton de test.
:::

### Qui écoute ? {#moteur}

- **Android et iPhone** : le moteur vocal du téléphone. S'il n'y en a pas sur votre appareil Android, installez [celui de Google](https://play.google.com/store/apps/details?id=com.google.android.googlequicksearchbox).
- **Ordinateur** : un modèle à télécharger une fois, un par langue, avec **Activer la reconnaissance vocale**. Tout se passe ensuite sur l'ordinateur : votre voix n'en sort jamais.

## Le mot clé {#mot-cle}

L'application attend un mot, puis écoute votre phrase. Cette détection se fait **entièrement sur l'appareil**, avec le moteur [openWakeWord](https://github.com/dscripka/openWakeWord) : aucun compte, aucun service en ligne.

- **Activation** lance l'écoute. L'autorisation du micro est demandée si besoin.
- **Configuration** choisit le mot et sa sensibilité.

Trois mots sont fournis : **Hey Jarvis**, **Alexa** et **Computer**. La **sensibilité** est de 60 % à l'origine : plus haute, le mot est mieux entendu, mais l'application peut se déclencher toute seule.

### Son propre mot {#personnaliser}

Vous pouvez importer un mot entraîné avec openWakeWord, en français par exemple. Il se crée avec son [carnet d'entraînement](https://github.com/dscripka/openWakeWord/blob/main/notebooks/automatic_model_training.ipynb), qui donne un fichier `.tflite`.

Touchez **+** en haut de la carte `Mot clé` et choisissez le fichier : le mot rejoint la liste. Pour le supprimer, glissez-le sur le côté ; un bandeau permet d'annuler quelques secondes.

### Quand l'application n'est pas à l'écran {#fonctionnement-en-arrière-plan}

| | Le mot clé est écouté... |
|---|---|
| **Android, version APK** | Tout le temps, avec le [service](./service/android.md) activé |
| **Android, version Play Store** | Application affichée seulement : Google ne permet pas de garder le micro |
| **iPhone, iPad** | Application affichée seulement : Apple ne permet pas de garder le micro |
| **Ordinateur** | Tant que l'application est ouverte, même [sans fenêtre](./service/ordinateur.md) |

:::note Licence
Le mot `Alexa` utilise un modèle [openWakeWord](https://github.com/dscripka/openWakeWord) de David Scripka, sous licence [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.fr).
:::
