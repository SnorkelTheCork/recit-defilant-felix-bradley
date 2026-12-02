// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Prénom

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `<div class=""></div>`;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  // Vos animations ici : IntersectionObserver, GSAP...
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".foret")
  gsap.from(".panel_2__1", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".panel_2__1",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_2__2", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".panel_2__2",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_2__3", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".panel_2__3",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_2__4", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".panel_2__4",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_2__5", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".panel_2__5",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_2__6", {
    y: 50,
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".panel_2__6",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_2__7", {
    y: 50,
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".panel_2__7",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_2__8", {
    y: 50,
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".panel_2__8",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_2__9", {
    y: 50,
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".panel_2__9",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_2__10", {
    y: 50,
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".panel_2__10",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_2__11", {
    y: 50,
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".panel_2__11",
      start: "top 40%",
      markers: false
    },
  })
}