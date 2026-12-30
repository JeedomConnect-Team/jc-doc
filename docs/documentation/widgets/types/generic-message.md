---
title: "Générique message"
hide_title: true
description: "Un champ pour écrire un message et l'envoyer à une commande : annonce vocale, SMS, notification..."
---

<!-- AUTO:HEADER:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
<WidgetHero type="generic-message" name="Générique message" summary="Un champ pour écrire un message et l'envoyer à une commande : annonce vocale, SMS, notification..." family="Génériques" familyId="generiques" />

<WidgetShots type="generic-message" name="Générique message" />

<AtGlance tap="Ouvre la grande vue pour écrire le message." view="Le message à écrire ou à dicter, et le bouton d'envoi." />
<!-- AUTO:HEADER:END -->

<!-- AUTO:CONFIG:START - généré par scripts/generateWidgetDocs.js, ne pas modifier -->
## Configuration {#configuration}

### Commandes

<Options>

<Option name="Action" type="Commande action message" required>

Commande de type message qui reçoit votre texte

</Option>

</Options>

### Réglages

<Options>

<Option name="Champ Titre" type="Case à cocher">

Ajoute un champ pour le titre du message

</Option>

<Option name="Garder le dernier message" type="Case à cocher">

Garde votre dernier message, pour ne pas avoir à le réécrire

</Option>

<Option name="Image Envoyer" type="Image">

Icône du bouton d'envoi

</Option>

</Options>

Et comme pour tous les widgets : Nom, Nom d'affichage, Sous-titre, Image, Images sous conditions, Affichage forcé, Widgets supplémentaires. Voir les [réglages communs](../reglages.md).

<!-- AUTO:CONFIG:END -->
