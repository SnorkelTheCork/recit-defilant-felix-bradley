// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Félix

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
    <img class="ch3-p1" src="${chapter.contenu.images[0]}">
      <div class="ch3-p2">
        <img class="ch3-p2-frame" src="${chapter.contenu.images[1]}">
        <img class="ch3-p2-frame" src="${chapter.contenu.images[2]}">
        <img class="ch3-p2-frame" src="${chapter.contenu.images[3]}">
      </div>
      <div class="ch3-p3">
        <img class="ch3-p3-frame1" src="${chapter.contenu.images[4]}">
        <img class="ch3-p3-frame2" src="${chapter.contenu.images[5]}">
        <img class="ch3-p3-frame3" src="${chapter.contenu.images[6]}">
        <img class="ch3-p3-frame4" src="${chapter.contenu.images[7]}">
      </div>
      <img class="ch3-p4" src="${chapter.contenu.images[8]}">
      <div class="ch3-p5">
        <img class="ch3-p5-frame" src="${chapter.contenu.images[9]}">
        <img class="ch3-p5-frame" src="${chapter.contenu.images[10]}">
      </div>
      <div class="ch3-p6">
        <img class="ch3-p6-frame" src="${chapter.contenu.images[11]}">
        <img class="ch3-p6-frame" src="${chapter.contenu.images[12]}">
        <img class="ch3-p6-frame" src="${chapter.contenu.images[13]}">
      </div>
      <div class="ch3-p7">
        <img class="ch3-p7-frame" src="${chapter.contenu.images[14]}">
        <img class="ch3-p7-frame" src="${chapter.contenu.images[15]}">
        <img class="ch3-p7-frame" src="${chapter.contenu.images[16]}">
      </div>
      <div class="ch3-p8">
        <img class="ch3-p8-frame" src="${chapter.contenu.images[17]}">
        <img class="ch3-p8-frame" src="${chapter.contenu.images[18]}">
      </div>
      <img class="ch3-p9" src="${chapter.contenu.images[19]}">
  `;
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
      start: "top 100%",
      end: "top 40%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  gsap.from(".ch3-p2", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch3-p2",
      start: "top 100%",
      end: "top 40%",
      toggleActions: "none play none reset",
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
      start: "top 100%",
      end: "top 40%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  gsap.from(".ch3-p3-frame2", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch3-p3-frame2",
      start: "top 100%",
      end: "top 40%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  gsap.from(".ch3-p3-frame3", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch3-p3-frame3",
      start: "top 100%",
      end: "top 40%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  gsap.from(".ch3-p3-frame4", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch3-p3-frame4",
      start: "top 100%",
      end: "top 40%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });


  gsap.from(".ch3-p4", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch3-p4",
      start: "top 100%",
      end: "top 40%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  gsap.from(".ch3-p5", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch3-p5",
      start: "top 100%",
      end: "top 40%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  gsap.from(".ch3-p6", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch3-p6",
      start: "top 100%",
      end: "top 40%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  gsap.from(".ch3-p7", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch3-p7",
      start: "top 100%",
      end: "top 40%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  gsap.from(".ch3-p8", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch3-p8",
      start: "top 100%",
      end: "top 40%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  gsap.from(".ch3-p9", {
    y: 50,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
      trigger: ".ch3-p9",
      start: "top 100%",
      end: "top 30%",
      toggleActions: "none play none reset",
      markers: false,
    },
  });
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".foret")
}