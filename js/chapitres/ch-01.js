// js/chapitres/ch-01.js
// Chapitre 1 : responsable, Félix

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
      <div class="ch1-p1">
        <img class="ch1-p1-frame" src="assets/images/ch-01/ch01-01.webp">
        <img class="ch1-p1-frame" src="assets/images/ch-01/ch01-02.webp">
        <img class="ch1-p1-frame" src="assets/images/ch-01/ch01-03.webp">
      </div>
      <img class="ch1-p2-frame1" src="assets/images/ch-01/ch01-04.webp">
      <img class="ch1-p2-frame2" src="assets/images/ch-01/ch01-05.webp">
      <div class="ch1-p3">
        <img class="ch1-p3-frame" src="assets/images/ch-01/ch01-06.webp">
        <img class="ch1-p3-frame" src="assets/images/ch-01/ch01-07.webp">
        <img class="ch1-p3-frame" src="assets/images/ch-01/ch01-08.webp">
      </div>
      <div class="ch1-p4">
        <img class="ch1-p4-frame1" src="assets/images/ch-01/ch01-09.webp">
        <img class="ch1-p4-frame2" src="assets/images/ch-01/ch01-10.webp">
      </div>
      <div class="ch1-p5">
        <img class="ch1-p5-frame" src="assets/images/ch-01/ch01-11.webp">
        <img class="ch1-p5-frame" src="assets/images/ch-01/ch01-12.webp">
      </div>
      <div class="ch1-p6">
        <img class="ch1-p6-frame" src="assets/images/ch-01/ch01-13.webp">
        <img class="ch1-p6-frame" src="assets/images/ch-01/ch01-14.webp">
      </div>
      <img class="ch1-p7-frame1" src="assets/images/ch-01/ch01-15.webp">
      <img class="ch1-p7-frame2" src="assets/images/ch-01/ch01-16.webp">
  `;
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
      start: "top 25%",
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
      start: "top 25%",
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
      start: "top 20%",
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
      start: "top 30%",
      markers: false,
    },
  });
  gsap.from(".ch1-p4-frame2", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    delay: 0.2,
    scrollTrigger: {
      trigger: ".ch1-p4-frame2",
      start: "top 30%",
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
      start: "top 30%",
      markers: false,
    },
  });
  gsap.from(".ch1-p6", {
    x: -50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch1-p6",
      start: "top 30%",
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
      start: "top 35%",
      markers: false,
    },
  });
  gsap.from(".ch1-p7-frame2", {
    y: 80,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch1-p7-frame2",
      start: "top 25%",
      markers: true,
    },
  });
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".--")
}