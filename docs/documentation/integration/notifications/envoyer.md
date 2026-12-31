---
title: Envoyer une notification
description: "La commande de notification : titre, page à ouvrir, boutons, question et retrait."
keywords: ["push", "alerte", "ask", "question", "boutons", "réponse", "scénario"]
---

Une notification s'envoie avec une commande de l'équipement, depuis un scénario, une interaction, un bloc code ou tout ce qui sait lancer une commande Jeedom. Elle a deux champs :

| Champ | Contenu |
|---|---|
| **Message** | Le texte de la notification |
| **Titre** | Un titre simple, ou des [options](#options) : titre, page à ouvrir, images... |

Un titre et un message suffisent dans la plupart des cas. La suite de cette page sert à aller plus loin.

## Les options {#options}

| Option | Valeur | Effet |
|---|---|---|
| `title` | texte | Le titre |
| `gotoPageIdOnTap` | `id` d'une page | Un **appui sur la notification** ouvre cette page. Sans cette option, il ouvre la page *Notifications*. Accepte aussi `notifications`, `scenarios`, `rooms`, `timeline`, `messages` et `webview` |
| `gotoPageId` | `id` d'une page | Ajoute un **bouton** qui ouvre la page |
| `gotoWidgetId` | `widgetId` d'un widget | Ajoute un **bouton** qui ouvre le détail du widget |
| `files` | chemins de fichiers sur Jeedom | Joint des [images ou des fichiers](./images.md) |
| `launchActivity` | *package* d'une application, par exemple `com.android.chrome` | *Android seulement.* Lance cette application en touchant la notification ou un de ses boutons. Demande la même autorisation que la commande [`Lancer App`](/docs/documentation/plugin/equipment/actions#autorisations) |
| `message` | texte | Remplace le champ `Message`. Seulement dans le champ `Titre` |

:::info Où trouver les identifiants ?
- L'`id` d'une page s'affiche en survolant les menus avec la souris, dans la configuration de l'appareil du plugin.
- Le `widgetId` se lit dans la configuration du widget sur l'équipement.

La page ou le widget doit être utilisé par l'appareil qui reçoit la notification. Sinon, le bouton n'est pas ajouté et l'appui ne change pas de page.
:::

### Dans le champ Titre {#titre}

Écrivez les options sous la forme `clé=valeur`, séparées par un `|`. Cette écriture fonctionne partout.

```
title=Y'a du courrier | gotoPageIdOnTap=10 | files=/var/www/html/data/img/courrier.png
```

La notification s'appelle « Y'a du courrier », montre l'image, et un appui ouvre la page 10.

- Les espaces autour des `|` et des `=` ne comptent pas, ni les guillemets autour d'une valeur.
- Une valeur ne peut pas contenir de `|`.
- Plusieurs fichiers se séparent par une virgule : `files=/var/www/html/data/img/a.jpg,/var/www/html/data/img/b.jpg`.

:::warning Un titre avec un signe =
Dès que le champ `Titre` contient un `=`, il est lu comme une liste d'options. Avec `Température = 20°C`, la notification n'aurait donc pas de titre : écrivez `title=Température 20°C`.
:::

### Dans un bloc code {#code}

Passez les options directement, comme clés du tableau envoyé à la commande :

```php
cmd::byString("#[Maison][Mon téléphone][Notification]#")->execCmd(array(
  "title"           => "Portier maison",
  "message"         => "Quelqu'un sonne à la porte",
  "gotoPageIdOnTap" => "262",
  "files"           => array('/var/www/html/data/img/portier.jpg')
));
```

`files` accepte un tableau, ou des chemins séparés par des virgules. Vous pouvez mélanger les deux écritures : si une option est donnée deux fois, c'est la clé du tableau qui compte.

## Poser une question (Ask) {#ask}

L'action **Demander** (*Ask*) d'un scénario Jeedom fonctionne avec les notifications JeeConnect. La notification montre alors un bouton par réponse, ou un champ pour écrire librement.

- Donnez autant de réponses que vous voulez : celles qui ne tiennent pas dans la notification restent proposées dans la page [Notifications](/docs/documentation/app/pages/notifications) de l'application.
- Avec un délai, il n'est plus possible de répondre une fois ce délai dépassé.
- Les boutons d'actions de la notification ne s'affichent pas pendant une question.

## Retirer une notification {#retirer}

Envoyez le message `cancel` avec la même commande : la notification affichée disparaît. Cela fonctionne sur Android et sur ordinateur, pour une notification réglée sur [**Mettre à jour l'existante** ou **Persistance**](./configurer.md#reglages).

*Exemple* : une notification persistante « La fenêtre est ouverte », que le scénario retire quand la fenêtre se ferme.
