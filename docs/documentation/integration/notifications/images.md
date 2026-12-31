---
title: Envoyer des images
description: "Joindre une photo de caméra ou un fichier à une notification, et comprendre pourquoi il n'arrive pas."
keywords: ["photo", "capture de caméra", "pièce jointe"]
---

L'option `files` joint une ou plusieurs images à une notification : la photo du portier, une capture de caméra, un graphique.

Dans le champ `Titre` d'une commande de notification :

```
title=Portier | gotoPageIdOnTap=262 | files=/var/www/html/data/img/portier.jpg
```

Dans un bloc code, avec plusieurs images :

```php
cmd::byString("#[Maison][Mon téléphone][Notification]#")->execCmd(array(
  "title"   => "Mouvement détecté",
  "message" => "Entrée et garage",
  "files"   => array(
    "/var/www/html/data/img/entree.jpg",
    "/var/www/html/data/img/garage.jpg"
  )
));
```

## Ce que vous verrez {#affichage}

- **Android** : une première image (`jpg`, `jpeg`, `png`, `gif`, `webp`) s'affiche en grand dans la notification.
- **iPhone** : un aperçu du premier fichier.
- **Partout** : tous les fichiers sont dans la page [Notifications](/docs/documentation/app/pages/notifications) de l'application.

## L'image n'arrive pas ? {#probleme}

Le plugin n'envoie pas l'image, mais un lien : c'est **l'appareil qui la télécharge** depuis votre Jeedom quand la notification arrive. Vérifiez dans l'ordre :

1. **Jeedom est joignable de l'extérieur.** Le lien utilise l'`Adresse http externe` de la configuration du plugin ou, si elle est vide, l'accès externe de Jeedom. Elle doit fonctionner en Wi-Fi comme en 4G/5G.
2. **Le chemin est absolu**, par exemple `/var/www/html/data/img/portier.jpg`. Un chemin relatif ou une adresse `http://...` ne fonctionne pas.
3. **Le fichier est dans le dossier de Jeedom** (`/var/www/html/...`), pas dans `/tmp`. `/var/www/html/data/` convient bien à vos fichiers.
4. **Le fichier existe au moment de l'envoi.** Un fichier introuvable est ignoré, sans message d'erreur. Si le scénario prend une photo juste avant, attendez qu'elle soit terminée.
5. **L'utilisateur y a droit.** Le fichier est demandé avec l'utilisateur Jeedom de l'équipement. S'il n'est pas administrateur, il n'accède qu'aux dossiers publics des plugins, et pas aux chemins contenant `log`, `backup`, `scenario`, `.tar` ou `.gz`. Les fichiers `.php` sont toujours refusés.
