// js/chapitres/ch-01.js
// Chapitre 1 : responsable, Félix

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `<section></section>`;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  // frame 4
  gsap.from(".ch1-p2-frame1", {
    y: 50,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch1-p2-frame1",
      start: "top 30%",
      markers: false,
    },
  });

  // frame 5
  gsap.from(".ch1-p2-frame2", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch1-p2-frame2",
      start: "top 30%",
      markers: false,
    },
  });

  // frame 6 à 8
  gsap.from(".ch1-p3", {
    x: -50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch1-p3",
      start: "top 30%",
      markers: false,
    },
  });

  // frame 9 et 10
  gsap.from(".ch1-p4-frame1", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch1-p4-frame1",
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch1-p4-frame2", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch1-p4-frame2",
      start: "top 35%",
      markers: false,
    },
  });

  // frame 11 à 14
  gsap.from(".ch1-p5", {
    x: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch1-p5",
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch1-p6", {
    x: -50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch1-p6",
      start: "top 40%",
      markers: false,
    },
  });

  // frame 15 et 16
  gsap.from(".ch1-p7-frame1", {
    y: 50,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
      trigger: ".ch1-p7-frame1",
      start: "top 40%",
      markers: false,
    },
  });
  gsap.from(".ch1-p7-frame2", {
    y: 80,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch1-p7-frame2",
      start: "top 30%",
      markers: false,
    },
  });
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".--")
}