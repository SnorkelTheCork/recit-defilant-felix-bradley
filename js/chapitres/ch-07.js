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
  gsap.from(".ch7-1", {
    y: 50,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch7-1",
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch7-2", {
    x: -50,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch7-2",
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch7-3", {
    x: 50,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch7-3",
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch7-4", {
    x: -50,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch7-4",
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch7-5", {
    x: 50,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch7-5",
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch7-6", {
    y: 50,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch7-6",
      start: "top 40%",
      markers: false,
    },
  });
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".foret")
}