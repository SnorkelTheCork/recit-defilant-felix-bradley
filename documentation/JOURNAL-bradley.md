# **Bloc 1**
## Qu'est-ce que j'ai accompli depuis le dernier bloc?
On a trouvé notre thème.
## Quelle a été ma principale difficulté et comment je l'ai surmontée?
De trouver un thème. On a <<brainstorm>> ensemble jusqu'a ce que nous trouvions le thème.
## Qu'est-ce que j'ai appris que je ne savais pas avant?
Les types de scrollytelling.
## Quelle est ma prochaine étape concrète?
Finir le storyboard.
## Si j'ai utilisé l'IA comme source pour un média : qu'est-ce que j'ai préparé moi-même, et qu'est-ce que ça m'a appris?
Je n'ai pas utilisé de l'IA.

# **Bloc 2**

## Qu'est-ce que j'ai accompli depuis le dernier bloc?
J'ai terminé le storyboard.
## Quelle a été ma principale difficulté et comment je l'ai surmontée?
Le storyboard V1 n'était pas bon. J'ai suivi les règles pour faire un bon V2.
## Qu'est-ce que j'ai appris que je ne savais pas avant?
Les animations GSAP.
## Quelle est ma prochaine étape concrète?
De commencer ma première chapitre.
## Si j'ai utilisé l'IA comme source pour un média : qu'est-ce que j'ai préparé moi-même, et qu'est-ce que ça m'a appris?
Je n'ai pas utilisé de l'IA.

# **Bloc 3**

## Qu'est-ce que j'ai accompli depuis le dernier bloc?
J'ai terminé les versions V1 de mes chapitres.
## Quelle a été ma principale difficulté et comment je l'ai surmontée?
L’outil Suppression ne fonctionnait pas bien dans Photoshop. J’ai fermé Photoshop, attendu quelques heures et j'ai recommencé.
## Qu'est-ce que j'ai appris que je ne savais pas avant?
Comment effacer des parties d’images dans Photoshop.
## Quelle est ma prochaine étape concrète?
D'animer mes médias.
## Si j'ai utilisé l'IA comme source pour un média : qu'est-ce que j'ai préparé moi-même, et qu'est-ce que ça m'a appris?
J'ai utilisé de l'IA pour enlever les bulles de textes des médias et pour traduire les textes anglais en français.

# **Bloc 4**

## Qu'est-ce que j'ai accompli depuis le dernier bloc?
J'ai commencé les animations de mes chapitres.
## Quelle a été ma principale difficulté et comment je l'ai surmontée?
De trouver une facon de créer des bulles de texte. Je l'ai pas encore surmontée.
## Qu'est-ce que j'ai appris que je ne savais pas avant?
Le composant vue.
## Quelle est ma prochaine étape concrète?
De terminer d'animer mes médias.
## Si j'ai utilisé l'IA comme source pour un média : qu'est-ce que j'ai préparé moi-même, et qu'est-ce que ça m'a appris?
Je n'ai pas utilisé de l'IA.

## QA croisée (QA que j'ai fait du récit d'une autre équipe)

- Dépôt testé (Dépot GitHub du récit de l'autre équipe) : https://github.com/Amelieve/recit-defilant-amelie-stanley
- Récit testé (Site web live du récit de l'autre équipe) : https://amelieve.github.io/recit-defilant-amelie-stanley/
- Mon rapport de tests croisés : https://github.com/Amelieve/recit-defilant-amelie-stanley/issues/13

# Techniques: Pin et Composant Vue.
J'aimerais utiliser le Pin pour ajouter des effets à des images et le Composant Vue pour aider les lecteurs à se repèrer.

# Inspiration: The Boat.

https://www.figma.com/board/hROK2SYMKJxDjwXYth5wpm/Untitled?node-id=0-1&t=9mr7ji5ffpatXR7E-1

Pour ma part, j'ai voulu tenter de créer un « lobby ». Comment est-on censé concevoir un jeu multijoueur si l'on ne peut pas rassembler les joueurs afin qu'ils puissent lancer la partie ensemble?

### Recherche de guide

Comme c'est la première fois que je tente de réaliser un projet de ce genre, j'ai cherché un guide expliquant comment créer une salle d'attente. Après quelques recherches, je suis tombé sur la vidéo « [Making a MULTIPLAYER Game? Join your Players with LOBBY!](https://www.youtube.com/watch?v=-KDlEBfCBiU&t=27s) » de « Code Monkey ». Cette vidéo m'a beaucoup aidé à appréhender le mode multijoueur dans Unity.

### Paquets

Pour rendre le script fonctionnel, j'ai dû installer les paquets « Lobby », « Relay » et « Netcode for GameObjects ». Le « Multiplayer Play Mode » n'est pas indispensable, mais il m'a aidé à tester ma version du projet.

### Comment ca marche

Pour commencer, l'hôte doit appuyer sur le bouton « créer un salon ». Il obtient alors un code qu'il peut partager avec les autres joueurs. Une fois ce code saisi, les autres joueurs peuvent cliquer sur le bouton « rejoindre via un code » pour accéder au serveur de l'hôte. Ils ont également la possibilité de consulter la « liste des salons » pour voir s'il en existe des disponibles.

Lorsque tout est prêt, l'hôte peut cliquer sur le bouton « démarrer » pour lancer la partie, ce qui a pour effet de faire entrer lui-même ainsi que les autres joueurs dans le jeu.

### Vidéo de démonstration


<iframe width="560" height="315" src="https://www.youtube.com/embed/0I2wWLPYiXc?si=rpOogQZr-JwuqGVn" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
