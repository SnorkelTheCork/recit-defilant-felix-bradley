// js/chapitres/ch-05.js
// Chapitre 5 : responsable, Félix

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `<div class=""></div>`;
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
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch5-2", {
    y: 50,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch5-2",
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch05-1-container-1", {
    x: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch05-1-container-1",
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch05-1-container-2", {
    x: -50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch05-1-container-2",
      start: "top 90%",
      markers: false,
    },
  });
  gsap.from(".ch05-2-1", {
    x: -50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch05-2-1",
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch05-2-2", {
    x: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch05-2-2",
      start: "top 50%",
      markers: false,
    },
  });
  gsap.from(".ch05-2-3", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch05-2-3",
      start: "top 60%",
      markers: false,
    },
  });
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".foret")
}