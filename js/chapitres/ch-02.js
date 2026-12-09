// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Prénom

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
    <div class="ch02-p1">
        <img class="panel_2__1" src="assets/images/ch-02/ch02_01.webp" alt="Green Lantern Chapitre 2 panneau 1">
        <p>Mon garçon? </p>
        <img class="panel_2__2" src="assets/images/ch-02/ch02_02.webp" alt="Green Lantern Chapitre 2 panneau 2">
        <p>Je peux t'aider? </p>
        <img class="panel_2__3" src="assets/images/ch-02/ch02_03.webp" alt="Green Lantern Chapitre 2 panneau 3">
        <p>J'ai dix-huit ans aujourd'hui, monsieur.</p>
        <img class="panel_2__4" src="assets/images/ch-02/ch02_04.webp" alt="Green Lantern Chapitre 2 panneau 4">
      </div>
      <div class="ch02-p2">
        <p>Eh bien alors... </p>
        <p>... joyeux anniversaire. </p>
        <img class="panel_2__5" src="assets/images/ch-02/ch02_05.webp" alt="Green Lantern Chapitre 2 panneau 5">
      </div>
      <div class="ch02-p3">
        <p class="separateur">Qu'est-ce qu'il fait, jordan? </p>
        <img class="panel_2__6" src="assets/images/ch-02/ch02_06.webp" alt="Green Lantern Chapitre 2 panneau 6">
        <div class="ch02-p3__1">
          <div>
            <p>Le major Jonathan "Herc" Stone. Il a volé avec mon père, Carl Ferris et Ken Arden. On les appelait les Quatre Mousquetaires. </p>
            <p>Stone a été le seul à continuer sa carrière dans l'USAF. Il a gagné tellement d'étoiles d'argent qu'elles surpassaient le drapeau américain. </p>
            <p>Il ne m'aimait pas beaucoup. </p>
            <p>Il approche de Mach 3, major. </p>
            <p>Mach 3 ?! </p>
            <p>Mach 3. </p>
            <p>Trois point un. </p>
            <img class="panel_2__7" src="assets/images/ch-02/ch02_07.webp" alt="Green Lantern Chapitre 2 panneau 7">
          </div>
          <div>
            <p>HAHAHA ! Je la pousse vraiment à bout maintenant ! </p>
            <p>Bon sang, Highball, on teste les limites structurelles à Mach 1, elle n'est pas prête pour-- </p>
            <p>Ayez un peu confiance, major ! Elle tient toujours le coup à Mach 3,2 ! </p>
            <img class="panel_2__8" src="assets/images/ch-02/ch02_08.webp" alt="Green Lantern Chapitre 2 panneau 8">
          </div>
        </div>
        <p>Mach trois point tr--! </p>
        <img class="panel_2__9" src="assets/images/ch-02/ch02_09.webp" alt="Green Lantern Chapitre 2 panneau 9">
        <p>Hé, Stone... </p>
        <img class="panel_2__10" src="assets/images/ch-02/ch02_10.webp" alt="Green Lantern Chapitre 2 panneau 10">
      </div>
      <div class="ch02-p4">
        <p>... elle peut supporter un tout petit peu plus de Mach 3,2. </p>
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