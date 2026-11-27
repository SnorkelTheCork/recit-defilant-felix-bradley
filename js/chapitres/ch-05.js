// js/chapitres/ch-05.js
// Chapitre 5 : responsable, Félix

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  return `
    <img class="ch5-1" src="assets/images/ch-05/ch05-1.webp">
    <img class="ch5-2" src="assets/images/ch-05/ch05-2.webp">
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
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".foret")
}