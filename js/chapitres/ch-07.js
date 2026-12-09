// js/chapitres/ch-07.js
// Chapitre 7 : responsable, Félix

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
    <div class="ch7-1 ch07-red">
        <div class="ch07-1-container-1">
          <h3 class="ch07-title ch07-red-title">Red Lantern Corps</h3>
          <p class="ch07-text ch07-red-text">Émotion : Rage.</p>
          <p class="ch07-text ch07-red-text">Monde d'origine : Ysmault.</p>
        </div>
        <div class="ch07-container-2">
          <p class="ch07-text ch07-red-text">Histoire : Nés des survivants du massacre des Manhunters (l'ancienne police androïde des Gardiens) dans le Secteur 666, regroupés sous le nom des "Cinq Inversions" avec Atrocitus à leur tête pour détruire les Gardiens.</p>
          <p class="ch07-text ch07-red-text">Pouvoirs : Le sang des membres est remplacé par un plasma ardent semblable à du napalm craché par la bouche. Le feu rouge brûle même dans le vide spatial.</p>
          <p class="ch07-text ch07-red-text">Faiblesses : Incapables de penser clairement ou de raisonner (ils agissent comme des bêtes sauvages), guidés par la rage pure. La lumière bleue de l'espoir peut éteindre leur flamme.</p>
        </div>
      </div>
      <div class="ch7-1 ch07-orange">
        <div class="ch07-1-container-1">
          <h3 class="ch07-title ch07-orange-title"> Agent Orange</h3>
          <p class="ch07-text ch07-orange-text">Émotion : Avarice.</p>
          <p class="ch07-text ch07-orange-text">Monde d'origine : Okaara, Système Vega.</p>
        </div>
        <div class="ch07-container-2">
          <p class="ch07-text ch07-orange-text">Histoire : Représenté par Larfleeze (seul gardien survivant du pacte secret passé avec les Gardiens de l'Univers il y a des millénaires). </p>
          <p class="ch07-text ch07-orange-text">Pouvoirs : Capacité de créer des avatars orange constitués des êtres qu'il a tués, volant ainsi leur identité post-mortem.</p>
          <p class="ch07-text ch07-orange-text">Faiblesses : L'anneau orange ne peut pas drainer l'énergie d'un anneau bleu, et son utilisation entraîne une dépendance maladive et insatiable.</p>
        </div>
      </div>
      <div class="ch7-1 ch07-yellow">
        <div class="ch07-1-container-1">
          <h3 class="ch07-title ch07-yellow-title">Sinestro Corps</h3>
          <p class="ch07-text ch07-yellow-text">Émotion : Peur.</p>
          <p class="ch07-text ch07-yellow-text">Monde d'origine : Qward.</p>
        </div>
        <div class="ch07-container-2">
          <p class="ch07-text ch07-yellow-text">Histoire : Fondé par Sinestro (ancien Green Lantern banni dans l'Univers antimatière) après avoir rassemblé des milliers d'êtres les plus horribles et sadiques de l'univers pour imposer la terreur.</p>
          <p class="ch07-text ch07-yellow-text">Pouvoirs : Similaires aux anneaux verts, mais alimentés par la peur pour façonner des constructions cauchemardesques.</p>
          <p class="ch07-text ch07-yellow-text">Faiblesses : Perturbés par la proximité des Blue Lanterns ; partagent les mêmes contraintes de recharge.</p>
        </div>
      </div>
      <div class="ch7-1 ch07-blue">
        <div class="ch07-1-container-1">
          <h3 class="ch07-title ch07-blue-title">Blue Lantern Corps</h3>
          <p class="ch07-text ch07-blue-text">Émotion : Espoir.</p>
          <p class="ch07-text ch07-blue-text">Monde d'origine : Odym.</p>
        </div>
        <div class="ch07-container-2">
          <p class="ch07-text ch07-blue-text">Histoire : Fondé par Ganthet et Sayd après leur bannissement des Gardiens pour avoir embrassé les émotions. </p>
          <p class="ch07-text ch07-blue-text">Pouvoirs : Leurs anneaux créent des constructions basées sur l'espoir d'autrui et peuvent transformer des soleils mourants en jeunes étoiles. Ils rechargent les anneaux verts et affaiblissent les anneaux jaunes.</p>
          <p class="ch07-text ch07-blue-text">Faiblesses : Sans la proximité d'un Green Lantern, leurs anneaux disposent de capacités très limitées (vol et protection de base).</p>
        </div>
      </div>
      <div class="ch7-1 ch07-indigo">
        <div class="ch07-1-container-1">
          <h3 class="ch07-title ch07-indigo-title">Indigo Tribe</h3>
          <p class="ch07-text ch07-indigo-text">Émotion: Compassion</p>
          <p class="ch07-text ch07-indigo-text">Monde d'origine : Inconnu.</p>
        </div>
        <div class="ch07-container-2">
          <p class="ch07-text ch07-indigo-text">Histoire et Pouvoirs : Une tribu mystérieuse dont l'existence demeure largement méconnue de l'univers. Leurs pouvoirs précis et faiblesses exactes ne sont pas encore détaillés à ce stade. </p>
          <p class="ch07-text ch07-indigo-text">Pouvoirs: Inconnus</p>
          <p class="ch07-text ch07-indigo-text">Faiblesses Inconnues</p>
        </div>
      </div>
      <div class="ch7-1 ch07-violet">
        <div class="ch07-1-container-1">
          <h3 class="ch07-title ch07-violet-title">Star Sapphires</h3>
          <p class="ch07-text ch07-violet-text">Émotion : Amour.</p>
          <p class="ch07-text ch07-violet-text">Monde d'origine : Zamaron.</p>
        </div>
        <div class="ch07-container-2">
          <p class="ch07-text ch07-violet-text">Histoire : Une faction séparatiste de femelles Oan qui ont choisi d'embrasser l'amour plutôt de le rejeter, découvrant le cœur de lumière violette sur Zamaron et formant une armée dédiée à le répandre.</p>
          <p class="ch07-text ch07-violet-text">Pouvoirs : Les anneaux sondent le cœur pour révéler le plus grand amour de l'utilisateur, créant des liens vers des amours en danger pour leur porter secours.</p>
          <p class="ch07-text ch07-violet-text">Faiblesses : Le violet étant situé à l'extrémité du spectre émotionnel, les processus de pensée d'une Star Sapphire peuvent parfois s'en trouver altérés.</p>
        </div>
      </div>
  `;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  gsap.from(".ch07-red", {
    y: 50,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch07-red",
      start: "top 100%",
      end: "top 40%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  gsap.from(".ch07-orange", {
    x: -50,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch07-orange",
      start: "top 100%",
      end: "top 40%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  gsap.from(".ch07-yellow", {
    y: 50,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch07-yellow",
      start: "top 100%",
      end: "top 40%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  gsap.from(".ch07-blue", {
    x: -50,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch07-blue",
      start: "top 100%",
      end: "top 40%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  gsap.from(".ch07-indigo", {
    y: 50,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch07-indigo",
      start: "top 100%",
      end: "top 40%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  gsap.from(".ch07-violet", {
    x: -50,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch07-violet",
      start: "top 100%",
      end: "top 40%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".foret")
}