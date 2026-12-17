// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Prénom

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
    <div class="space"></div>
    <div class="ch02-p1">
        <img class="panel_2__1" src="assets/images/ch-02/ch02_01.webp" alt="Green Lantern Chapitre 2 panneau 1">
        <img class="panel_2__2" src="assets/images/ch-02/ch02_02.webp" alt="Green Lantern Chapitre 2 panneau 2">
        <img class="panel_2__3" src="assets/images/ch-02/ch02_03.webp" alt="Green Lantern Chapitre 2 panneau 3">
        <img class="panel_2__4" src="assets/images/ch-02/ch02_04.webp" alt="Green Lantern Chapitre 2 panneau 4">
      </div>
      <div class="ch02-p2">
        <img class="panel_2__5" src="assets/images/ch-02/ch02_05.webp" alt="Green Lantern Chapitre 2 panneau 5">
      </div>
      <div class="ch02-p3">
        <p class="separateur"></p>
        <img class="panel_2__6" src="assets/images/ch-02/ch02_06.webp" alt="Green Lantern Chapitre 2 panneau 6">
        <div class="ch02-p3__1">
          <div>
            <img class="panel_2__7" src="assets/images/ch-02/ch02_07.webp" alt="Green Lantern Chapitre 2 panneau 7">
          </div>
          <div>
            <img class="panel_2__8" src="assets/images/ch-02/ch02_08.webp" alt="Green Lantern Chapitre 2 panneau 8">
          </div>
        </div>
        <img class="panel_2__9" src="assets/images/ch-02/ch02_09.webp" alt="Green Lantern Chapitre 2 panneau 9">
        <img class="panel_2__10" src="assets/images/ch-02/ch02_10.webp" alt="Green Lantern Chapitre 2 panneau 10">
      </div>
      <div class="ch02-p4">
        <img class="panel_2__11" src="assets/images/ch-02/ch02_11.webp" alt="Green Lantern Chapitre 2 panneau 11">
      </div>
  `;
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
    x: -550,
    opacity: 0,
    duration: 0.4,
    scrollTrigger: {
      trigger: ".panel_2__6",
      start: "top 50%",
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
      start: "top 50%",
      markers: false
    },
  })

  gsap.fromTo(".panel_2__9", 
    {
      rotation: -3
    }, 
    {
      rotation: 3,
      duration: 0.08,
      repeat: -1,
      yoyo: true,
      ease: "steps(12)"
    }
  );

  gsap.from(".panel_2__10", {
    x: 550,
    opacity: 0,
    duration: 0.9,
    scrollTrigger: {
      trigger: ".panel_2__10",
      start: "top 50%",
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