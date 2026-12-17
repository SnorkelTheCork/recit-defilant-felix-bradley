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
| 1 | Vol d'essai. | Tout d’abord, on voit la mort du père de Hal Jordan. | fade-in des cases | gsap scrollTrigger | images webp chapitre 1 | Félix |
| 2 | Comme lui. | On voit Hal devenir pilote, tout comme son père. | fade-in des cases | gsap scrollTrigger | images chapitre 2 | Bradley |
| 3 | Passer le flambeau. | On découvre le crash d’Abin Sur sur Terre et sa rencontre avec Hal. | fade-in des cases | gsap scrollTrigger | images webp chapitre 3 | Félix |
| 4 | Premier vol. | On voit Hal accepter l’anneau et devenir un Green Lantern. | fade-in des cases | gsap scrollTrigger | images chapitre 4 | Bradley |
| 5 | Servir et protéger. | On apprend combien il y a de Green Lanterns, combien il existe de secteurs et combien de planètes ils doivent protéger. | fade-in des textes, dataviz | gsap scrollTrigger, API externe | images webp chapitre 5, textes dans le fichier json, API externe | Félix |
| 6 | Feu vert. | Nous découvrons quels pouvoirs possède un Green Lantern et comment il les utilise. | extension splitText | gsap scrollTrigger | contour symbol Green Lantern | Bradley |
| 7 | La Nuit la plus noire. | Nous en apprenons davantage sur les ennemis du Corps des Green Lantern et sur les prophéties dangereuses. | parallax, fade-in | gsap scrollTrigger, animation scroll css | images webp chapitre 7, textes dans le fichier json | Félix |
| 8 | La lumière de Green Lantern. | Enfin, nous découvrons les différents membres du Corps, ainsi qu’une invitation à les rejoindre. | sections épinglées | gsap timeline | images chapitre 8 | Bradley |

Vérification : chaque technique (CSS au défilement, GSAP + ScrollTrigger, IntersectionObserver) apparaît au moins une fois.

## 4. La matrice de responsabilités

| Élément | Responsable | Ce que ça comprend |
|---|---|---|
| Chapitres 2, 4, 6, 8 | Bradley | Contenu, intégration, animations |
| Chapitres 1, 3, 5, 7 | Félix | Contenu, intégration, animations |
| Média animable 1 : [format] | Bradley | Préparation et intégration |
| Média animable 2 : [format] | Félix | Préparation et intégration |
| Composant Vue : barre de progression | Félix | intégration |
| Composant Vue : navigation de chapitres | Bradley | |
| *Fetch* externe et dataviz | Félix | intégration |
| Chargement des chapitres (JSON) | Félix | contenu et intégration |
| Structure commune (HTML, CSS de base, mise en page) | Ensemble | contenu et intégration |
| Extension GSAP : SplitText, chapitres 1-8 | Bradley, Félix | L'effet et son intégration |
| Extension GSAP : DrawSVG, chapitre 8 | Bradley | L'effet et son intégration |
| Extension GSAP : ScrollTo, chapitres 1-8 | Bradley, Félix | L'effet et son intégration |

## 5. Le modèle de données

Un exemple d'objet chapitre, tel qu'il sera dans votre fichier JSON :

```json
{
  "id": "chapitre01",
  "numero": 1,
  "titre": "Vol d'essai",
  "responsable": "Félix",
  "texte": ["Premier paragraphe...", "Deuxième paragraphe..."],
  "contenu": {
    "texte": [
      "paragraphe 1",
      "paragraphe 2",
      "paragraphe 3"
    ]
    "images": [
      "assets/images/ch-01/ch01-01.webp",
      "assets/images/ch-01/ch01-02.webp",
      "assets/images/ch-01/ch01-03.webp"
    ]
  }
},
```


## 6. La dataviz

- **Chapitre** : 5
- **Genre de données souhaitées** : La population totale de la Terre
- **Ce qu'elles racontent dans le récit** : nombre d'humains protégés par le Green Lantern corp
- **Pistes d'API** : worldbank.org (https://api.worldbank.org/v2/country/WLD/indicator/SP.POP.TOTL?format=json)

## 7. L'inventaire des médias

| Média | Chapitre | Source (produit, banque, IA) | Format | Responsable |
|---|---|---|---|---|
| | Tous | Produit, banque | PNG, JPG | Bradley |

Médias animables choisis :

- Bradley : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]
- Félix : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]

## 8. Les choix technologiques

[Pour chaque outil, 1 ou 2 phrases : pourquoi lui, pour ce projet.]

- **GSAP + ScrollTrigger** : [Utilisé pour la majorité des animations. Mieux supporté que le CSS pour les animations au scroll.]
- **Vue.js (CDN)** : [Utilisé pour la barre de progression et la navigation de chapitres. Plus facile à utiliser que du Java Script pur.]
- **Hébergement** : [Github pages est plus simple pour un projet de une seule page qui n'a pas besoin d'accueillir beaucoup de trafic.]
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
