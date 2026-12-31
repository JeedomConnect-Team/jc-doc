---
title: Commandes actions
description: "Ce que Jeedom peut faire faire à l'appareil et à l'application, avec les champs à remplir."
keywords: ["commande action", "TTS", "synthèse vocale", "afficher une page", "allumer l'écran"]
---

Ces commandes agissent sur l'appareil ou sur l'application, depuis un scénario ou le dashboard. Elles sont dans l'onglet **Commandes Actions** de l'équipement ; un appareil n'a que celles qui existent pour lui.

La plupart ont deux champs, **Titre** et **Message**. Les tableaux indiquent quoi y mettre.

:::info Quand l'action arrive-t-elle ?
- **Android** : tout de suite si l'application est ouverte, sinon par une notification invisible.
- **iPhone, iPad** : seulement si l'application est **ouverte**, sauf les notifications.
- **Ordinateur** : quand l'application est ouverte, même [sans fenêtre](/docs/documentation/integration/service/ordinateur).

Sur Android et sur ordinateur, les actions sur l'appareil doivent aussi y être [autorisées](/docs/documentation/integration/service/actions#autoriser).
:::

## Prévenir et parler {#messages}

| Commande | Champs | Android | iPhone | Ordinateur |
|---|---|:-:|:-:|:-:|
| **Notification** | Les [champs d'une notification](/docs/documentation/integration/notifications/envoyer) | ✅ | ✅ | ✅ |
| **Notifier les appareils JC** | Les mêmes, vers [plusieurs appareils](/docs/documentation/integration/notifications/configurer#plusieurs) | ✅ | ✅ | ✅ |
| **Pop-up** | *Message* : le texte à afficher par-dessus l'écran | ✅ | ✅ | ✅ |
| **TTS** | *Message* : le texte à lire à voix haute<br/>*Titre* : le volume, de `0` à `100` (facultatif) | ✅ | ✅ | ✅ |
| **Envoyer un SMS** | *Titre* : le numéro<br/>*Message* : le texte | [APK](/docs/documentation/faq#qOU) | | |

## Changer ce qui est affiché {#affichage}

| Commande | Champs |
|---|---|
| **Afficher page** | *Id page* : l'[`id` du menu](./deviceConfig.md#id) à ouvrir. L'application doit être à l'écran |
| **Session** | La [session](/docs/documentation/app/multiJeedom#les-sessions) à afficher. Dans un scénario, son nom convient aussi. L'application en change tout de suite si elle est ouverte, sinon à sa prochaine ouverture |
| **Visibilité Menu** | *Visibilité* : `Afficher` ou `Masquer`<br/>*Id du menu* : un ou plusieurs `id`, séparés par des virgules |
| **Visibilité Widget** | *Visibilité* : `Afficher` ou `Masquer`<br/>*widgetId* : un ou plusieurs, séparés par des virgules |
| **Supprimer la personnalisation** | *widgetId* : le widget qui doit retrouver l'apparence définie dans le plugin |

Ces commandes existent sur **tous** les appareils, et n'agissent que sur celui de l'équipement. `Visibilité Menu` agit sur la session affichée.

L'`id` d'un menu et le `widgetId` d'un widget s'affichent quand la souris passe dessus, dans l'[assistant de configuration](./deviceConfig.md).

:::tip Sans scénario
Pour masquer un menu ou un widget selon une valeur de Jeedom, une condition est souvent plus simple : **Visible sous condition** dans les réglages du [menu](/docs/documentation/app/mise-en-page/menus) ou du [widget](/docs/documentation/widgets/reglages).
:::

## Agir sur l'appareil {#appareil}

| Commande | Champs | Android | Ordinateur |
|---|---|:-:|:-:|
| **Allumer écran**, **Eteindre écran** | Aucun | ✅ | ✅ |
| **Modifier Volume** | *Titre* : le volume à régler sur Android, `music`, `call`, `ring`, `alarm`, `notification` ou `system`<br/>*Message* : le niveau, de `0` à `100` | ✅ | ✅ |
| **Mode sonnerie** | *Titre* : `silent`, `normal` ou `vibrate` (Android seulement) | ✅ | ✅ |
| **Ne pas déranger** | *Titre* : `dndOn` ou `dndOff` | ✅ | |
| **Jouer un son** | Voir [ci-dessous](#son) | ✅ | ✅ |
| **Lancer App** | Android : le nom de l'application ou son *package*<br/>Ordinateur : le programme | ✅ | ✅ |
| **Commande shell** | La commande à exécuter. [Exemples](#shellexample) | Root | ✅ |
| **Obtenir infos** | Aucun. Demande à l'appareil d'envoyer ses [informations](./commands.md) | ✅ | ✅ |
| **Effacer données** | *Message* : `erase`. Vide les données de Jeedom gardées par l'application ; elle les relit ensuite | ✅ | ✅ |

L'iPhone ne permet aucune de ces actions. Son équipement contient une commande `Modifier Volume`, mais le système la refuse.

### Les autorisations d'Android {#autorisations}

| Commande | Ce qu'Android demande |
|---|---|
| **Lancer App** | *Superposition sur d'autres applis* |
| **Eteindre écran** | Définir JeeConnect comme *application d'administration* |
| **Mode sonnerie**, **Ne pas déranger** | *Accès au mode « Ne pas déranger »* |
| **Envoyer un SMS** | L'envoi de SMS |
| **Commande shell** | Un appareil *rooté*, et l'accord du gestionnaire de super-utilisateur |

Sur un ordinateur, **Lancer App** et **Commande shell** sont [refusées à l'origine](/docs/documentation/integration/service/actions#autoriser).

### Jouer un son {#son}

Le champ accepte trois écritures :

| Fichier | Exemple |
|---|---|
| Sur Internet ou le réseau local | `https://exemple.fr/sonnette.mp3` |
| Dans Jeedom | `/var/www/html/data/sonnette.mp3` |
| Sur l'appareil | `file:///storage/emulated/0/Music/sonnette.ogg` |

### Exemples de commandes shell {#shellexample}

Sur Android, avec un appareil *rooté* :

| Pour... | Commande |
|---|---|
| Ouvrir JeeConnect | `su -c am start -n com.jeedomconnect.app/.MainActivity` |
| Activer le Wi-Fi | `su -c svc wifi enable` (`disable` pour le couper) |
| Activer le Bluetooth | `su -c service call bluetooth_manager 6` (`8` pour le couper) |
| Redémarrer l'appareil | `su -c reboot` |

## Changer un réglage de l'application {#preferences}

**Modifier Préférences Appli** change un réglage. Choisissez le paramètre dans la liste, et sa valeur dans le second champ :

| Paramètre | Valeur | Pour |
|---|---|---|
| **Schéma thème** | L'identifiant d'un [schéma de couleurs](#scheme) | Tous |
| **Activer mode sombre** | `ON`, `OFF`, ou un autre mot pour le mode automatique | Tous |
| **Activer le tracking** | `ON` ou `OFF`. Voir [Tracking](/docs/documentation/integration/geoloc#tracking) | Tous |
| **Activer le geofence** | `ON` ou `OFF` | Tous |
| **Recharger les données** | N'importe quel texte : le champ ne doit pas être vide | Tous |
| **Service JC** | `ON` ou `OFF`. Voir [Service](/docs/documentation/integration/service/android) | Android |
| **Activer le serveur de streaming** | `ON` ou `OFF`. Voir [L'appareil comme caméra](/docs/documentation/integration/service/camera-tablette) | Android, version APK |

`MARCHE`, `START` et `1` valent `ON` ; `ARRET`, `STOP` et `0` valent `OFF`.

### Les schémas de couleurs {#scheme}

`jeedomConnect` est celui d'origine, `customColors` utilise les couleurs choisies dans l'[apparence](/docs/documentation/app/apparence/theme).

<details>
<summary>Tous les identifiants</summary>

`jeedomConnect`, `material`, `materialHc`, `blue`, `indigo`, `hippieBlue`, `aquaBlue`, `brandBlue`, `deepBlue`, `sakura`, `mandyRed`, `red`, `redWine`, `purpleBrown`, `green`, `money`, `jungle`, `greyLaw`, `wasabi`, `gold`, `mango`, `amber`, `vesuviusBurn`, `deepPurple`, `ebonyClay`, `barossa`, `shark`, `bigStone`, `damask`, `bahamaBlue`, `mallardGreen`, `espresso`, `outerSpace`, `blueWhale`, `sanJuanBlue`, `rosewood`, `blumineBlue`, `reactDash`, `materialBaseline`, `verdunHemlock`, `dellGenoa`, `customColors`

</details>

## Détacher l'appareil {#detacher}

**Détacher** libère l'équipement, comme le bouton du même nom dans ses réglages. L'application est déconnectée, et un [autre appareil](./addEquipment.md#changer) peut s'y attacher.

## Quelques idées {#idees}

- **La nuit**, passer la tablette murale en mode sombre et éteindre son écran.
- **Quand on sonne**, allumer l'écran, afficher la page des caméras et lire « On sonne à la porte ».
- **Quand des amis viennent**, afficher sur la tablette du salon un menu *Invités*, masqué le reste du temps.

D'autres exemples sont dans [Actions sur l'appareil](/docs/documentation/integration/service/actions#idees).
