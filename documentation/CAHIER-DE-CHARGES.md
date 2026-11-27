# Cahier de charges : Contes émeraude 

**Équipe** : Bradley Fosu, Félix Lévesque
**Thème** : L’origine de Green Lantern
**Brainstorm FigJam** : https://www.figma.com/board/hROK2SYMKJxDjwXYth5wpm/Untitled?node-id=0-1&t=9mr7ji5ffpatXR7E-1
**Storyboard Figma** : https://www.figma.com/design/dvIPrbd6sXCeAuKpRsP0Xg/Storyboard_projet_scroll_felix_bradley?node-id=0-1&p=f&t=ht9SEZ86SrJIaETV-0

## 1. Le concept

Il s’agit de l’origine de Green Lantern et du fonctionnement du Green Lantern Corps. Le visiteur pourra en apprendre davantage à ce sujet. Le récit s’adresse à ceux qui ne connaissent rien sur Green Lantern.

**En une phrase** : L’origine de Green Lantern dans le monde de DC comics.

## 2. Le storyboard

Le récit commence avec la façon dont les Gardiens ont créé le premier anneau, ce qui mène à la création du premier Green Lantern. Après quelques explications sur le fonctionnement du Green Lantern Corps, cela termine par une invitation à les rejoindre. https://www.figma.com/design/dvIPrbd6sXCeAuKpRsP0Xg/Storyboard_projet_scroll_felix_bradley?node-id=0-1&p=f&t=ht9SEZ86SrJIaETV-0

## 3. Les chapitres

6 à 8 chapitres, environ 100 à 250 mots chacun. Au plus 1 animation signature par chapitre, et au plus 2 sections épinglées dans tout le récit.

| # | Titre | Ce que le chapitre raconte | Animation signature | Technique | Médias | Responsable |
|---|---|---|---|---|---|---|
| 1 | La planète émeraude. | Tout d’abord, on nous montre la planète Oa, la planète principale des Green Lanterns. | [Ex. Parallaxe des arbres au défilement] | [CSS au défilement] | [Ex. Image en calques, 3 plans] | Félix |
| 2 | Première lumière. | Nous voyons les Gardiens exploiter la lumière verte. | | | | Bradley |
| 3 | Appel à l’action. | Nous voyons les anneaux de Green Lantern parcourir l’univers à la recherche de candidats. | | | | Félix |
| 4 | Le Jour le plus lumineux. | On voit quelqu’un enfiler l’anneau et devenir un Green Lantern. | | | | Bradley |
| 5 | Servir et protéger. | On apprend combien il y a de Green Lanterns, combien il existe de secteurs et combien de planètes ils doivent protéger. | | | | Félix |
| 6 | Feu vert. | Nous découvrons quels pouvoirs possède un Green Lantern et comment il les utilise. | | | | Bradley |
| 7 | La Nuit la plus noire. | Nous en apprenons davantage sur les ennemis du Corps des Green Lantern et sur les prophéties dangereuses. | | | | Bradley |
| 8 | La lumière de Green Lantern. | Enfin, nous découvrons les différents membres du Corps, ainsi qu’une invitation à les rejoindre. | | | | Bradley |

Vérification : chaque technique (CSS au défilement, GSAP + ScrollTrigger, IntersectionObserver) apparaît au moins une fois.

## 4. La matrice de responsabilités

| Élément | Responsable | Ce que ça comprend |
|---|---|---|
| Chapitres 2, 4, 6, 8 | Bradley | Contenu, intégration, animations |
| Chapitres 1, 3, 5, 7 | Félix | Contenu, intégration, animations |
| Média animable 1 : [format] | Bradley | Préparation et intégration |
| Média animable 2 : [format] | Félix | Préparation et intégration |
| Composant Vue : barre de progression | Félix | |
| Composant Vue : navigation de chapitres | Bradley | |
| *Fetch* externe et dataviz | Félix | |
| Chargement des chapitres (JSON) | Félix | |
| Structure commune (HTML, CSS de base, mise en page) | Ensemble | |
| Extension GSAP : SplitText, chapitres 1-8 | Bradley, Félix | L'effet et son intégration |
| Extension GSAP : DrawSVG, chapitre 8 | Bradley | L'effet et son intégration |
| Extension GSAP : ScrollTo, chapitres 1-8 | Bradley, Félix | L'effet et son intégration |

## 5. Le modèle de données

Un exemple d'objet chapitre, tel qu'il sera dans votre fichier JSON :

```json
{
  "id": 1,
  "titre": "...",
  "texte": "...",
  "medias": [
    { "type": "image", "src": "assets/images/image.webp", "alt": "..." },
    { "type": "image", "src": "assets/images/image.webp", "alt": "..." },
    { "type": "image", "src": "assets/images/image.webp", "alt": "..." }
  ]
}
```


## 6. La dataviz

L'API sera choisie au cours du mer. 11 nov. Pour l'instant, décrivez l'idée.

- **Chapitre** : 5
- **Genre de données souhaitées** : nombre de planètes habitables dans l'univers, population de la Terre
- **Ce qu'elles racontent dans le récit** : nombre de planètes protégées par le Green Lantern corp, nombre d'humains protégés par le Green Lantern corp
- **Pistes d'API, si vous en avez trouvé** : arcsecond.io

## 7. L'inventaire des médias

| Média | Chapitre | Source (produit, banque, IA) | Format | Responsable |
|---|---|---|---|---|
| | Tous | Produit, banque | PNG, JPG | Bradley |

Médias animables choisis :

- Bradley : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]
- Félix : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]

## 8. Les choix technologiques

[Pour chaque outil, 1 ou 2 phrases : pourquoi lui, pour ce projet.]

- **GSAP + ScrollTrigger** : [...]
- **Vue.js (CDN)** : [...]
- **Hébergement** : [...]
- **Autres** (Anime.js, Chart.js, etc., s'il y a lieu) : [...]

## 9. Vos prochaines étapes (d'ici le mer. 28 oct.)

Ce que chacun aura fait d'ici le cours du mer. 28 oct. : 2 ou 3 lignes par personne, sans code. Ex. trouver ou produire les images sources de ses chapitres, commencer à préparer son média animable, écrire le texte d'un chapitre.

**[Bradley]**

- Storyboard
- Inventaire

**[Félix]**

- JSON
- API

## 10. Les risques et le plan B

Si nous n'avons pas le temps de faire les 8 chapitres, nous supprimerons les chapitres #1 et #3.
