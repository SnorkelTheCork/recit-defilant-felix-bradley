// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Prénom

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
    <div class="ch08-p1">
        <div class="gl_team">
          <img class="team" src="assets/images/ch-08/ch08_01.webp" alt="Image des Green Lanterns les plus connus">
        </div>
        <p>Il existe de nombreux Green Lantern emblématiques, tels que...</p>
        <div class="membres">
          <div class="gl_container gl_hal">
            <img class="hal" src="assets/images/ch-08/hal.webp" alt="">
            <img class="gl_title gauche01" src="assets/images/ch-08/Hal Titre.webp" alt="">
          </div>
          <div class="gl_container gl_john">
            <img class="gl_title droit01" src="assets/images/ch-08/John Titre.webp" alt="">
            <img class="john" src="assets/images/ch-08/john.webp" alt="">
          </div>
          <div class="gl_container gl_guy">
            <img class="guy" src="assets/images/ch-08/guy.webp" alt="">
            <img class="gl_title gauche02" src="assets/images/ch-08/Guy Titre.webp" alt="">
          </div>
          <div class="gl_container gl_kyle">
            <img class="gl_title droit02" src="assets/images/ch-08/Kyle Titre.webp" alt="">
            <img class="kyle" src="assets/images/ch-08/kyle.webp" alt="">
          </div>
          <div class="gl_container gl_alan">
            <img class="alan" src="assets/images/ch-08/alan.webp" alt="">
            <img class="gl_title gauche03" src="assets/images/ch-08/Alan Titre.webp" alt="">
          </div>
          <div class="gl_container gl_jessica">
            <img class="gl_title droit03" src="assets/images/ch-08/Jessica Titre.webp" alt="">
            <img class="jessica" src="assets/images/ch-08/jessica.webp" alt="">
          </div>
          <div class="gl_container gl_simon">
            <img class="simon" src="assets/images/ch-08/simon.webp" alt="">
            <img class="gl_title gauche04" src="assets/images/ch-08/Simon Titre.webp" alt="">
          </div>
          <div class="gl_container gl_jo">
            <img class="gl_title droit04" src="assets/images/ch-08/Jo Titre.webp" alt="">
            <img class="jo" src="assets/images/ch-08/jo.webp" alt="">
          </div>
          <div class="gl_container gl_kilowog">
            <img class="kilowog" src="assets/images/ch-08/kilowog.webp" alt="">
            <img class="gl_title gauche05" src="assets/images/ch-08/Kilowog Titre.webp" alt="">
          </div>
          <div class="gl_container gl_mogo">
            <img class="gl_title droit05" src="assets/images/ch-08/Mogo Titre.webp" alt="">
            <img class="mogo" src="assets/images/ch-08/mogo.webp" alt="">
          </div>
          <div class="gl_container gl_arisia">
            <img class="arisia" src="assets/images/ch-08/arisia.webp" alt="">
            <img class="gl_title gauche06" src="assets/images/ch-08/Arisia Titre.webp" alt="">
          </div>
          <div class="gl_container gl_bdg">
            <img class="gl_title droit06" src="assets/images/ch-08/Bdg Titre.webp" alt="">
            <img class="bdg" src="assets/images/ch-08/bdg.webp" alt="">
          </div>
        </div>
        <div class="fin">
          <p class="fin_p01">Peut-être qu’un jour, tu feras partie de leur nombre, à condition que tu puisses répondre à une seule question...</p>
          <div class="jl_team">
            <img class="jl" src="assets/images/ch-08/gl_jl.webp" alt="Image du <<Justice League>>">
          </div>
          <p class="fin_p02">...As-tu peur?</p>
        </div>
      </div>
  `;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  // Vos animations ici : IntersectionObserver, GSAP...
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".foret")
  gsap.from(".team", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".team",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".gauche01", {
    x: -250,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".gauche01",
      start: "top 75%",
      markers: false,
      scrub: 1,
    },
  })

  gsap.from(".gauche02", {
    x: -250,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".gauche02",
      start: "top 75%",
      markers: false,
      scrub: 1,
    },
  })

  gsap.from(".gauche03", {
    x: -250,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".gauche03",
      start: "top 75%",
      markers: false,
      scrub: 1,
    },
  })

  gsap.from(".gauche04", {
    x: -250,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".gauche04",
      start: "top 75%",
      markers: false,
      scrub: 1,
    },
  })

  gsap.from(".gauche05", {
    x: -250,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".gauche05",
      start: "top 75%",
      markers: false,
      scrub: 1,
    },
  })

  gsap.from(".gauche06", {
    x: -250,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".gauche06",
      start: "top 75%",
      markers: false,
      scrub: 1,
    },
  })

  gsap.from(".droit01", {
    x: 250,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".droit01",
      start: "top 75%",
      markers: false,
      scrub: 1,
    },
  })

  gsap.from(".droit02", {
    x: 250,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".droit02",
      start: "top 75%",
      markers: false,
      scrub: 1,
    },
  })

  gsap.from(".droit03", {
    x: 250,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".droit03",
      start: "top 75%",
      markers: false,
      scrub: 1,
    },
  })

  gsap.from(".droit04", {
    x: 250,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".droit04",
      start: "top 75%",
      markers: false,
      scrub: 1,
    },
  })

  gsap.from(".droit05", {
    x: 250,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".droit05",
      start: "top 75%",
      markers: false,
      scrub: 1,
    },
  })

  gsap.from(".droit06", {
    x: 250,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".droit06",
      start: "top 75%",
      markers: false,
      scrub: 1,
    },
  })

  gsap.timeline({
    scrollTrigger: {
      trigger: ".fin",
      start: "top top",
      end: "+=450%",
      pin: true,
      scrub: 1,
      markers: false,
      pinSpacing: true
    },
  })
  .to(".fin_p01", {opacity: 0})
  .to(".jl", {opacity: 1})
  .to(".fin_p02", {opacity: 1});
}