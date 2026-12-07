// js/chapitres/ch-01.js
// Chapitre 1 : responsable, Félix

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
      <div class="ch1-p1">
        <img class="ch1-p1-frame" src="${chapter.contenu.images[0]}">
        <img class="ch1-p1-frame" src="${chapter.contenu.images[1]}">
        <img class="ch1-p1-frame" src="${chapter.contenu.images[2]}">
      </div>
      <img class="ch1-p2-frame1" src="${chapter.contenu.images[3]}">
      <img class="ch1-p2-frame2" src="${chapter.contenu.images[4]}">
      <div class="ch1-p3">
        <img class="ch1-p3-frame" src="${chapter.contenu.images[5]}">
        <img class="ch1-p3-frame" src="${chapter.contenu.images[6]}">
        <img class="ch1-p3-frame" src="${chapter.contenu.images[7]}">
      </div>
      <div class="ch1-p4">
        <img class="ch1-p4-frame1" src="${chapter.contenu.images[8]}">
        <img class="ch1-p4-frame2" src="${chapter.contenu.images[9]}">
      </div>
      <div class="ch1-p5">
        <img class="ch1-p5-frame" src="${chapter.contenu.images[10]}">
        <img class="ch1-p5-frame" src="${chapter.contenu.images[11]}">
      </div>
      <div class="ch1-p6">
        <img class="ch1-p6-frame" src="${chapter.contenu.images[12]}">
        <img class="ch1-p6-frame" src="${chapter.contenu.images[13]}">
      </div>
      <img class="ch1-p7-frame1" src="${chapter.contenu.images[14]}">
      <img class="ch1-p7-frame2" src="${chapter.contenu.images[15]}">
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
      start: "top 100%",
      end: "top 25%",
      toggleActions: "none play none reset",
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
      start: "top 100%",
      end: "top 25%",
      toggleActions: "none play none reset",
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
      start: "top 100%",
      end: "top 20%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });

  // frame 9 et 10
  gsap.from(".ch1-p4-frame1", {
    y: -50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch1-p4-frame1",
      start: "top 100%",
      end: "top 30%",
      toggleActions: "none play none reset",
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
      start: "top 100%",
      end: "top 30%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });

  // frame 11 à 14
  gsap.from(".ch1-p5", {
    x: -50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch1-p5",
      start: "top 100%",
      end: "top 30%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  gsap.from(".ch1-p6", {
    x: -50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch1-p6",
      start: "top 100%",
      end: "top 30%",
      toggleActions: "none play none reset",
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
      start: "top 100%",
      end: "top 35%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  gsap.from(".ch1-p7-frame2", {
    y: 80,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch1-p7-frame2",
      start: "top 100%",
      end: "top 25%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".--")
}