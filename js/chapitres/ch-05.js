// js/chapitres/ch-05.js
// Chapitre 5 : responsable, Félix

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
    <div class="ch5-1">
        <div class="ch05-1-container-1">
          <h3 class="ch05-1-title">Green Lantern Corps</h3>
          <p class="ch05-1-text">Émotion : Volonté.</p>
          <p class="ch05-1-text">Monde d'origine : Oa.</p>
        </div>
        <div class="ch05-1-container-2">
          <p class="ch05-1-text">Histoire : Des milliards d'années plus tôt, les Gardiens ont recruté des milliers d'êtres à travers le cosmos pour former cette force de police intergalactique.</p>
          <p class="ch05-1-text">Pouvoirs : Capacité à surmonter une grande peur et à créer des constructions d'énergie pure à partir de la lumière verte, en plus d'offrir le vol, les champs de force, la communication et l'accès à la bibliothèque d'Oa.</p>
          <p class="ch05-1-text">Faiblesses : Vulnérabilité historique face à la couleur jaune (peur), nécessité de recharger l'anneau toutes les 24 heures (temps terrestre).</p>
        </div>
      </div>
      <div class="ch5-2">
        <div class="ch05-2-1">
          <h3 class="ch05-2-1-title">Les Gardiens de l'Univers</h3>
          <p class="ch05-2-1-text">Bio : une race immortelle aussi ancienne que la vie elle-même, les gardiens de l'univers souhaitent une existence paisible et ordonnée pour tous les êtres vivants, ainsi que la poursuite de leurs propres agendas énigmatiques. Ils ne permettent jamais aux émotions d'infecter leurs pensées et leurs actions.</p>
          <p class="ch05-1-1-text">Les gardiens ont créé le green lantern corps, une force de police intergalactique qui patrouille maintenant les 3 600 secteurs spatiaux de l'univers. Chaque secteur est attribué à deux green lanterns, soit un total de 7 200 officiers.</p>
          <p class="ch05-1-1-text">Il y a actuellement neuf gardiens dans le conseil, quatre hommes et cinq femmes. Une femme a été laissée cicatrisée par sa récente rencontre avec l'anti-monitor.</p>
        </div>
        <div class="ch05-2-2">
          <h3 class="ch05-2-2-title">Secteur spatial</h3>
          <p class="ch05-2-2-text">Un secteur spatial est l'une des 3 600 unités territoriales de l'univers désignées par les gardiens. Chaque secteur est patrouillé par deux green lanterns. Chaque secteur a la forme d'un coin triangulaire et pointe vers oa. Par conséquent, un green lantern est en fait toujours dans son secteur lorsqu'il est sur oa.</p>
        </div>
        <div class="ch05-2-3">
          <h3 class="ch05-2-3-title">Citadelle planétaire </h3>
          <p class="ch05-2-3-text">La citadelle planétaire est la forteresse et la salle de réunion des gardiens. Elle contient une carte holographique de l'univers, leur permettant de localiser les perturbations et de suivre leurs green lanterns.</p>
        </div>
      </div>
  `;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  gsap.from(".ch5-1", {
    y: 50,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch5-1",
      start: "top 100%",
      end: "top 40%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  gsap.from(".ch5-2", {
    y: 50,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch5-2",
      start: "top 100%",
      end: "top 40%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  gsap.from(".ch05-1-container-1", {
    x: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch05-1-container-1",
      start: "top 100%",
      end: "top 40%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  gsap.from(".ch05-1-container-2", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch05-1-container-2",
      start: "top 100%",
      end: "top 90%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  gsap.from(".ch05-2-1", {
    x: -50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch05-2-1",
      start: "top 100%",
      end: "top 40%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  gsap.from(".ch05-2-2", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch05-2-2",
      start: "top 100%",
      end: "top 50%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  gsap.from(".ch05-2-3", {
    x: -50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch05-2-3",
      start: "top 100%",
      end: "top 60%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".foret")
}