// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Félix

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `<div class=""></div>`;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  gsap.from(".ch3-p1", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch3-p1",
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch3-p2", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch3-p2",
      start: "top 40%",
      markers: false,
    },
  });

  // frame 5 à 8
  gsap.from(".ch3-p3-frame1", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch3-p3-frame1",
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch3-p3-frame2", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch3-p3-frame2",
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch3-p3-frame3", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch3-p3-frame3",
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch3-p3-frame4", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch3-p3-frame4",
      start: "top 40%",
      markers: false,
    },
  });


  gsap.from(".ch3-p4", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch3-p4",
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch3-p5", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch3-p5",
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch3-p6", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch3-p6",
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch3-p7", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch3-p7",
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch3-p8", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch3-p8",
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch3-p9", {
    y: 50,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
      trigger: ".ch3-p9",
      start: "top 30%",
      markers: false,
    },
  });
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".foret")
}