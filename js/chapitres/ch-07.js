// js/chapitres/ch-07.js
// Chapitre 7 : responsable, Félix

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `<div class=""></div>`;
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
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch07-orange", {
    x: -50,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch07-orange",
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch07-yellow", {
    x: 50,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch07-yellow",
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch07-blue", {
    x: -50,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch07-blue",
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch07-indigo", {
    x: 50,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch07-indogo",
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch07-violet", {
    y: 50,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch07-violet",
      start: "top 40%",
      markers: false,
    },
  });
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".foret")
}