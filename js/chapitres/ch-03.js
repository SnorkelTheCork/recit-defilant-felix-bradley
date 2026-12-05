// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Félix

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
    <img class="ch3-p1" src="assets/images/ch-03/ch03-01.webp">
      <div class="ch3-p2">
        <img class="ch3-p2-frame" src="assets/images/ch-03/ch03-02.webp">
        <img class="ch3-p2-frame" src="assets/images/ch-03/ch03-03.webp">
        <img class="ch3-p2-frame" src="assets/images/ch-03/ch03-04.webp">
      </div>
      <div class="ch3-p3">
        <img class="ch3-p3-frame1" src="assets/images/ch-03/ch03-05.webp">
        <img class="ch3-p3-frame2" src="assets/images/ch-03/ch03-06.webp">
        <img class="ch3-p3-frame3" src="assets/images/ch-03/ch03-07.webp">
        <img class="ch3-p3-frame4" src="assets/images/ch-03/ch03-08.webp">
      </div>
      <img class="ch3-p4" src="assets/images/ch-03/ch03-09.webp">
      <div class="ch3-p5">
        <img class="ch3-p5-frame" src="assets/images/ch-03/ch03-10.webp">
        <img class="ch3-p5-frame" src="assets/images/ch-03/ch03-11.webp">
      </div>
      <div class="ch3-p6">
        <img class="ch3-p6-frame" src="assets/images/ch-03/ch03-12.webp">
        <img class="ch3-p6-frame" src="assets/images/ch-03/ch03-13.webp">
        <img class="ch3-p6-frame" src="assets/images/ch-03/ch03-14.webp">
      </div>
      <div class="ch3-p7">
        <img class="ch3-p7-frame" src="assets/images/ch-03/ch03-15.webp">
        <img class="ch3-p7-frame" src="assets/images/ch-03/ch03-16.webp">
        <img class="ch3-p7-frame" src="assets/images/ch-03/ch03-17.webp">
      </div>
      <div class="ch3-p8">
        <img class="ch3-p8-frame" src="assets/images/ch-03/ch03-18.webp">
        <img class="ch3-p8-frame" src="assets/images/ch-03/ch03-19.webp">
      </div>
      <img class="ch3-p9" src="assets/images/ch-03/ch03-20.webp">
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