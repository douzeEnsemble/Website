---
name: douzeEnsemble
description: Un classeur sobre, un intercalaire de couleur par section et par application.
colors:
  orange-marque: "#fe8a18"
  orange-encre: "#b85c00"
  bleu-prestations: "#2f80ed"
  bleu-prestations-encre: "#1d5fbf"
  vert-realisations: "#27ae60"
  vert-realisations-encre: "#17753f"
  violet-apropos: "#9b59d0"
  violet-apropos-encre: "#7a38ab"
  rose-contact: "#eb5a7b"
  rose-contact-encre: "#b5304f"
  turquoise-carte: "#14b8a6"
  turquoise-carte-encre: "#0d7d71"
  intercalaire-bleu: "#2e86de"
  intercalaire-vert: "#17a589"
  intercalaire-rose: "#d63384"
  fond: "#ffffff"
  fond-nuit: "#0f1419"
  surface-nuit: "#182029"
  texte: "#05131d"
  texte-nuit: "#e8eaed"
  texte-doux: "#3d4650"
  texte-doux-nuit: "#b4bac2"
  texte-pale: "#6b7480"
  bordure: "#d5d8dc"
  bordure-nuit: "#3a424c"
  filet: "#eef0f2"
  app-koikimanke: "#1a7a49"
  app-keskejevoeux: "#7a4cc2"
  app-cadeausecret: "#b3261e"
  app-plusun: "#2563eb"
  app-dansmahotte: "#0f766e"
  app-onmangequoi: "#66800f"
  app-quine: "#c2255c"
  app-minecarte: "#0e7490"
  app-moremobsheads: "#546478"
  app-demo: "#a23a9a"
  app-jourajour: "#3f4bd8"
  app-devinequoi: "#c58a00"
  encre-monogramme: "#14110f"
  papier-monogramme: "#fffdf9"
typography:
  display:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(1.5rem, 9vw, 7rem)"
    fontWeight: 800
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(2rem, 1rem + 5vw, 5rem)"
    fontWeight: 800
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 700
  accroche:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(1rem, 0.7rem + 1.5vw, 1.6rem)"
    fontWeight: 400
  body:
    fontFamily: "sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  body-carte:
    fontFamily: "sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "sans-serif"
    fontSize: "0.8rem"
    fontWeight: 700
    letterSpacing: "0.05em"
rounded:
  sm: "0.5rem"
  md: "0.75rem"
  lg: "1.1rem"
  pill: "2rem"
spacing:
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.25rem"
  xl: "2rem"
  2xl: "2.5rem"
components:
  bouton-pilule:
    backgroundColor: "{colors.fond}"
    textColor: "{colors.texte}"
    rounded: "{rounded.pill}"
    padding: "0.45em 1.1em"
  bouton-principal:
    textColor: "{colors.fond}"
    rounded: "{rounded.pill}"
    padding: "0.6em 1.1em"
  carte-intercalaire:
    textColor: "{colors.texte}"
    rounded: "{rounded.md}"
    padding: "{spacing.lg}"
  pastille:
    textColor: "{colors.texte}"
    rounded: "{rounded.pill}"
    padding: "0.15em 0.6em"
  bouton-rond:
    backgroundColor: "{colors.fond}"
    textColor: "{colors.texte}"
    size: "2.75rem"
  dialogue:
    backgroundColor: "{colors.fond}"
    textColor: "{colors.texte}"
    rounded: "{rounded.lg}"
    padding: "1.1rem"
---

# Design System: douzeEnsemble

Ce document décrit le site douzeensemble.fr. Il fait autorité pour toute la famille douzeEnsemble ; la section « Famille » de l'Overview dit ce que les applications en reprennent.

## Overview

**Creative North Star: "Le classeur à onglets"**

Un même classeur sobre, et un intercalaire de couleur pour chaque rubrique. La page est neutre, claire ou sombre ; la couleur ne vient que de l'onglet où l'on se trouve : soulignement du titre, filet en tête de carte, légère teinte du fond de carte. On sait où l'on est sans que la page change de forme.

Les titres ont du caractère (Bricolage Grotesque, très gras), le texte courant reste dans la police du système. Les surfaces sont plates au repos. Quelques objets se manipulent, comme la carte de visite qu'on fait tourner et le ticket de partage posé de travers : ce sont les seules fantaisies, et aucune ne gêne la lecture.

La famille ne doit jamais ressembler à un gabarit SaaS, à un site d'agence tape-à-l'œil, à une application enfantine ou à un outil administratif.

**Famille.** Chaque application est un intercalaire du même classeur. Elle reprend : le monogramme « dE », les neutres, les titres en Bricolage Grotesque et le texte en police système, la carte à filet de couleur, le bouton pilule (rempli pour l'action principale), le bouton « Apparence et accessibilité » en haut à droite. Elle choisit un seul accent qui lui est propre. L'orange de marque reste au monogramme et à douzeensemble.fr. Les accents attribués sont listés dans Colors. Une exception : JourAJour garde ses cartes en relief, sans filet.

**Key Characteristics:**
- Fond neutre, couleur par intercalaire.
- Cartes teintées à filet supérieur, plates au repos.
- Titres très gras, texte courant discret.
- Thème Auto / Clair / Sombre et contraste élevé sur chaque page.

## Colors

Un fond neutre froid et des intercalaires francs, un à la fois.

### Primary
- **Orange de marque** (orange-marque) : monogramme, accueil et page 404, bordure des boutons d'appel. Pour du texte coloré sur fond clair, l'**Orange encre** (orange-encre) le remplace.

### Secondary
Les accents de section. Chacun va par paire : la teinte vive pour les traits et soulignements, l'encre pour le texte.
- **Bleu prestations**, **Vert réalisations**, **Violet à propos** (avec points forts et faibles, déroulé, qui suis-je), **Rose contact**, **Turquoise carte**.

En thème sombre, et en contraste élevé, l'encre prend une valeur claire de la même teinte (voir `style.css`).

### Accents des applications
La teinte vive (jetons `app-*`) sert aux traits, filets et fonds teintés ; le texte coloré prend l'encre. Ces accents sont la cible : chaque application les adopte à son chantier d'alignement.

| Application | Accent | Encre | Encre nuit | Contraste élevé | Contraste élevé nuit |
|---|---|---|---|---|---|
| KoiKiManke | Vert (app-koikimanke) | `#1a7a49` | `#539b76` | `#145c37` | `#8cbca4` |
| KesKeJeVoeux | Violet (app-keskejevoeux) | `#7a4cc2` | `#9e7cd2` | `#603c99` | `#bca6e0` |
| CadeauSecret | Rouge (app-cadeausecret) | `#b3261e` | `#cd706a` | `#962019` | `#dea09c` |
| PlusUn | Bleu (app-plusun) | `#2562e9` | `#5c8af0` | `#1b48ac` | `#92b1f5` |
| DansMaHotte | Sarcelle (app-dansmahotte) | `#0f766e` | `#4d9a94` | `#0b5a54` | `#89bcb8` |
| OnMangeQuoi | Olive (app-onmangequoi) | `#5e760e` | `#82973a` | `#45570a` | `#abb97b` |
| Quine | Framboise (app-quine) | `#c2255c` | `#d4668d` | `#951c47` | `#e299b2` |
| MineCarte | Cyan diamant (app-minecarte) | `#0e7490` | `#4a97ac` | `#0a576c` | `#86bac8` |
| MoreMobsHeadsChecklist | Ardoise (app-moremobsheads) | `#546478` | `#828e9c` | `#445161` | `#aab2bc` |
| Demo | Prune (app-demo) | `#a23a9a` | `#bd73b7` | `#7e2d78` | `#d2a0cf` |
| JourAJour | Indigo (app-jourajour) | `#3f4bd8` | `#8f99ff` | `#353fb5` | `#a5aaed` |
| DevineQuoi | Ocre (app-devinequoi) | `#8a5d00` | `#c58a00` | `#6c4900` | `#d5ab47` |

Pokenini n'a pas d'accent attribué. Les paires proches (DansMaHotte et MineCarte, PlusUn et JourAJour) se distinguent par le nom, pas par la couleur seule. L'ocre de DevineQuoi reste distinct de l'orange de marque (réservé au monogramme) : plus jaune et plus sombre.

### Tertiary
- **Intercalaires de grille** (orange-marque, intercalaire-bleu, intercalaire-vert, intercalaire-rose) : rotation de couleur entre cartes voisines, pour les distinguer. Ils ne disent pas où l'on se trouve.

### Neutral
- **Fond** et **Fond nuit** : la page. **Surface nuit** : cartes, dialogues et boutons ronds en thème sombre.
- **Texte**, **Texte doux** (descriptions, menu), **Texte pâle** (notes), avec leurs valeurs de nuit.
- **Bordure** pour les contours, **Filet** pour les séparateurs internes.
- **Encre et papier du monogramme** : la tuile « dE » et les deux faces de la carte de visite, identiques dans les deux thèmes.

### Named Rules
**The Un Seul Onglet Rule.** Une page ou une application a un accent, pas deux. La rotation des intercalaires de grille est réservée aux listes de cartes du site.

**The Encre Lisible Rule.** La teinte vive ne porte jamais de texte sur fond clair. Le texte coloré prend l'encre : au moins 4,5:1, et 7:1 en contraste élevé.

**The Couleur Jamais Seule Rule.** La couleur accompagne un titre, un libellé ou un numéro, elle ne les remplace pas.

## Typography

**Display Font:** Bricolage Grotesque (auto-hébergée, variable, sous-ensemble latin, licence OFL), repli `sans-serif`.
**Body Font:** la police `sans-serif` du système.

**Character:** des titres serrés et pleins, qui portent l'identité ; un texte courant sans effet, qui se charge sans attendre.

### Hierarchy
- **Display** : le nom sur l'accueil, en orange encre (orange de marque la nuit).
- **Headline** : titre de page, souligné de l'accent (trait de 0.35rem, décalé de 0.5rem).
- **Title** : titre de carte ou de catégorie (1.2rem à 1.5rem selon le bloc).
- **Accroche** : la phrase sous le nom ; l'introduction d'une page suit une échelle voisine (`clamp(1.05rem, 0.95rem + 0.4vw, 1.25rem)`).
- **Body** : texte d'accueil, mesure de 40rem. **Body carte** : descriptions dans les cartes.
- **Label** : acteur d'une étape, en capitales.

### Named Rules
**The Deux Voix Rule.** Bricolage Grotesque pour les titres, l'accroche et les numéros. Jamais pour un paragraphe, un bouton ou un menu.

**The Rem Rule.** Toute taille suit le rem, pour que « Texte plus grand » (125 %) agrandisse tout.

## Layout

Une colonne centrée, qui défile normalement. Accueil : 64rem au plus. Pages à cartes : 60rem. Pages de texte : 40rem. Marge latérale d'au moins 1.25rem.

- L'accueil est une grille « bento » réglée par la largeur de son conteneur : une colonne, deux au-delà de 34rem, quatre au-delà de 52rem, où Réalisations occupe deux colonnes et deux rangées.
- Les grilles de cartes s'ajustent seules (`minmax(min(100%, 15rem), 1fr)` pour les réalisations, `22rem` pour les prestations), avec 1.25rem d'écart.
- Seuil unique de petit écran : 40rem. Le menu devient un bouton, la frise passe sur une colonne.
- Zones fixes : monogramme en haut à gauche, menu en haut à droite, bouton « Apparence et accessibilité » tout à droite de la même ligne, partage en bas à droite. Le contenu commence sous les 3.5rem du menu.
- Sur les pages à cartes, le bouton de contact reste collé en bas pendant le défilement.
- Un contenu court est centré dans la hauteur de l'écran ; le pied de page reste en bas.

## Elevation & Depth

Plat au repos : la profondeur vient de la teinte et du filet, pas de l'ombre.

### Shadow Vocabulary
- **Survol** (`0 0.5rem 1.25rem var(--ombre)`) : carte survolée ou ayant le focus. Une carte entièrement cliquable se lève en plus de 0.125rem et sa flèche avance de 0.25rem.
- **Captures** (`0 0.25rem 0.75rem var(--ombre)`) : les écrans de téléphone en éventail.
- **Filet du monogramme** (`0 0 0 1px var(--bordure)`) : détache la tuile sombre d'un fond sombre.

`--ombre` est un noir bleuté à 12 % le jour, un noir à 40 % la nuit.

### Named Rules
**The Lever Si Cliquable Rule.** Seule une carte qui est un lien en entier se lève. Une carte de texte change de bordure et prend l'ombre, sans bouger, pour ne pas passer pour un bouton.

## Shapes

Des coins adoucis, à quatre tailles : petit pour les champs, images et monogramme ; moyen pour les cartes ; grand pour les dialogues et le ticket ; pilule pour les boutons d'action. Les boutons d'icône sont ronds. Le trait fait 1px sur les cartes, 2px sur les boutons et dialogues. La signature est le filet supérieur de 4px à la couleur de l'intercalaire. Le seul objet incliné est le ticket de partage (-2°), avec les captures en éventail de l'accueil (±6°).

## Components

### Buttons
Des pilules au trait franc. En contour par défaut, remplies pour l'action principale d'un écran d'application.
- **Action principale** (applications) : « Ajouter », « Créer », « Valider ». Fond à l'encre de l'accent, texte sur fond (blanc le jour, presque noir la nuit). Survol et focus : fond mêlé à 15 % de la couleur du texte. Anneau de focus décalé de 2px.
- **Pilule** : contour 2px (orange de marque pour l'appel « Un projet ? Parlons-en »), texte gras. Survol et focus : fond teinté à 18 % de la couleur du texte.
- **Rond** : 44px, contour bordure, fond surface ; la bordure passe à l'accent au survol et au focus.
- **Réglages** : un seul bouton rond (disque à moitié plein) en haut à droite de chaque écran, sur le site comme dans les applications ; jamais flottant sur la saisie. Il ouvre « Apparence et accessibilité » : thème en trois segments (Auto, Clair, Sombre), puis les cases « Texte plus grand », « Contraste élevé » et « Réduire les animations ».
- **Appel collé** : la même pilule en plus grand (1.3rem), sur un dégradé vers le fond.
- **Ticket de partage** : la pilule pleine du site (texte sur fond inversé). Les appels du site restent en contour : ce sont des liens, pas des actions.

### Chips
- **Pastille** : fond teinté à 18 % ou 22 % de l'intercalaire, texte normal, non interactive.

### Cards / Containers
La carte intercalaire est la signature.
- Fond : intercalaire à 10 % sur la surface (24 % pour la carte de contact de l'accueil).
- Contour 1px bordure, filet supérieur 4px à la couleur de l'intercalaire, coins moyens.
- Survol et focus : bordure mêlée à 50 % d'intercalaire et ombre de survol, en 0,2 s.
- Lien de carte : texte en gras suivi d'une flèche « → » à l'accent, en bas à droite.

### Tables
Sobres et aérées, à l'intérieur d'une carte : en-têtes en petites capitales et texte doux, lignes séparées par un filet, montants alignés à droite. Pas de fond alterné.

### Inputs / Fields
- Champ d'adresse du ticket : contour de la couleur du texte, coins petits, fond transparent.
- Case à cocher : 1.25rem, `accent-color` à l'accent, ligne cliquable de 44px de haut.

### Navigation
- Menu en texte doux ; page courante, survol et focus en texte plein, soulignés de 2px à l'accent.
- Sous 40rem : barre pleine largeur avec bouton pilule « Menu ▾ », liste déroulée, entrées séparées par des filets. Échap referme. Sans script, la liste reste visible.
- Pied de page : liens secondaires soulignés ; version et langues volontairement très discrètes (exception assumée, exemptée du contraste, lisible en contraste élevé).

### Dialogs
`<dialog>` natif, coins grands, contour 2px, fond assombri. Fermeture « × » de 44px. Échap et retour du focus gérés par le navigateur.

### Frise d'un projet
Axe central de 2px, pastille ronde numérotée en chiffres romains, cartes à gauche (douzeEnsemble, bleu), à droite (vous, vert) ou au centre (ensemble, orange). Sous 40rem, une seule colonne.

## Do's and Don'ts

### Do:
- **Do** laisser le fond neutre et mettre la couleur sur l'onglet : soulignement, filet, teinte de carte.
- **Do** remplir à l'accent l'action principale de chaque écran d'application, et elle seule ; les autres actions restent en contour.
- **Do** donner à chaque application l'accent qui lui est attribué, et lui seul.
- **Do** déclarer chaque couleur en `light-dark()` et prévoir sa valeur de contraste élevé.
- **Do** offrir thème Auto / Clair / Sombre, texte plus grand, contraste élevé et animations réduites.
- **Do** couper le mouvement sous `prefers-reduced-motion` et sous le réglage du site.
- **Do** donner au focus clavier le même effet qu'au survol, et au moins 24px à toute cible (44px pour les boutons).
- **Do** auto-héberger la police de titres.

### Don't:
- **Don't** faire un gabarit SaaS : dégradés violets, verre dépoli, grands chiffres, discours marketing.
- **Don't** faire un site d'agence tape-à-l'œil : animations plein écran, défilement détourné, effets avant le contenu.
- **Don't** faire une application enfantine : mascottes, emojis partout, gamification.
- **Don't** faire un outil administratif : gris partout, tableaux serrés, ton froid.
- **Don't** donner à une application l'orange de marque comme accent.
- **Don't** reprendre ailleurs la version à 20 % d'opacité : c'est une exception du pied de page.
