// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Prénom

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
    <div class="ch04-p1">
        <img class="panel_4__1" src="assets/images/ch-04/ch04_01.webp" alt="Green Lantern Chapitre 4 panneau 1">
        <img class="panel_4__2" src="assets/images/ch-04/ch04_02.webp" alt="Green Lantern Chapitre 4 panneau 2">
        <img class="panel_4__3" src="assets/images/ch-04/ch04_03.webp" alt="Green Lantern Chapitre 4 panneau 3">
        <img class="panel_4__4" src="assets/images/ch-04/ch04_04.webp" alt="Green Lantern Chapitre 4 panneau 4">
        <img class="panel_4__5" src="assets/images/ch-04/ch04_05.webp" alt="Green Lantern Chapitre 4 panneau 5">
      </div>
      <div class="ch04-p2">
        <div>
          <img class="panel_4__6" src="assets/images/ch-04/ch04_06.webp" alt="Green Lantern Chapitre 4 panneau 6">
        </div>
        <div>
          <img class="panel_4__7" src="assets/images/ch-04/ch04_07.webp" alt="Green Lantern Chapitre 4 panneau 7">
        </div>
        <div>
          <img class="panel_4__8" src="assets/images/ch-04/ch04_08.webp" alt="Green Lantern Chapitre 4 panneau 8">
        </div>
        <div>
          <img class="panel_4__9" src="assets/images/ch-04/ch04_09.webp" alt="Green Lantern Chapitre 4 panneau 9">
        </div>
      </div>
      <div class="ch04-p3">
        <img class="panel_4__10" src="assets/images/ch-04/ch04_10.webp" alt="Green Lantern Chapitre 4 panneau 10">
        <img class="panel_4__11" src="assets/images/ch-04/ch04_11.webp" alt="Green Lantern Chapitre 4 panneau 11">
        <div class="ch04-p3__1">
          <div>
            <img class="panel_4__12" src="assets/images/ch-04/ch04_12.webp" alt="Green Lantern Chapitre 4 panneau 12">
          </div>
          <div>
            <img class="panel_4__13" src="assets/images/ch-04/ch04_13.webp" alt="Green Lantern Chapitre 4 panneau 13">
          </div>
          <div>
            <img class="panel_4__14" src="assets/images/ch-04/ch04_14.webp" alt="Green Lantern Chapitre 4 panneau 14">
          </div>
          <div>
            <img class="panel_4__15" src="assets/images/ch-04/ch04_15.webp" alt="Green Lantern Chapitre 4 panneau 15">
          </div>
        </div>
      </div>
      <div class="ch04-p4">
        <p class="separateur"></p>
        <img class="panel_4__16" src="assets/images/ch-04/ch04_16.webp" alt="Green Lantern Chapitre 4 panneau 16">
        <div class="ch04-p4__1">
          <div>
            <img class="panel_4__17" src="assets/images/ch-04/ch04_17.webp" alt="Green Lantern Chapitre 4 panneau 17">
          </div>
          <div>
            <img class="panel_4__18" src="assets/images/ch-04/ch04_18.webp" alt="Green Lantern Chapitre 4 panneau 18">
          </div>
          <div>
            <img class="panel_4__19" src="assets/images/ch-04/ch04_19.webp" alt="Green Lantern Chapitre 4 panneau 19">
          </div>
        </div>
        <img class="panel_4__20" src="assets/images/ch-04/ch04_20.webp" alt="Green Lantern Chapitre 4 panneau 20">
        <img class="panel_4__21" src="assets/images/ch-04/ch04_21.webp" alt="Green Lantern Chapitre 4 panneau 21">
        <img class="panel_4__22" src="assets/images/ch-04/ch04_22.webp" alt="Green Lantern Chapitre 4 panneau 22">
      </div>
      <div class="ch04-p5">
        <img class="panel_4__23" src="assets/images/ch-04/ch04_23.webp" alt="Green Lantern Chapitre 4 panneau 23">
      </div>
  `;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  // Vos animations ici : IntersectionObserver, GSAP...
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".foret")
  gsap.from(".panel_4__1", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".panel_4__1",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_4__2", {
    y: 50,
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".panel_4__2",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_4__3", {
    y: 50,
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".panel_4__3",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_4__4", {
    y: 50,
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".panel_4__4",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_4__5", {
    y: 50,
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".panel_4__5",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_4__6", {
    y: 150,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".panel_4__6",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_4__7", {
    y: 150,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".panel_4__7",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_4__8", {
    y: 150,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".panel_4__8",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_4__9", {
    y: 150,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".panel_4__9",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_4__10", {
    y: 50,
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".panel_4__10",
      start: "top 50%",
      markers: false
    },
  })

  gsap.from(".panel_4__11", {
    y: 50,
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".panel_4__11",
      start: "top 50%",
      markers: false
    },
  })

  gsap.from(".panel_4__12", {
    y: 50,
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".panel_4__12",
      start: "top 50%",
      markers: false
    },
  })

  gsap.from(".panel_4__13", {
    y: 50,
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".panel_4__13",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_4__14", {
    y: 50,
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".panel_4__14",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_4__15", {
    y: 50,
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".panel_4__15",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_4__16", {
    x: -550,
    opacity: 0,
    duration: 0.4,
    scrollTrigger: {
      trigger: ".panel_4__16",
      start: "top 50%",
      markers: false
    },
  })

  gsap.from(".panel_4__17", {
    y: 50,
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".panel_4__17",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_4__18", {
    y: 50,
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".panel_4__18",
      start: "top 40%",
      markers: false
    },
  })

  gsap.fromTo(".panel_4__18", 
    {
      rotation: -5
    }, 
    {
      rotation: 5,
      duration: 0.08,
      repeat: -1,
      yoyo: true,
      ease: "steps(12)"
    }
  );

  gsap.from(".panel_4__19", {
    y: 50,
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".panel_4__19",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_4__20", {
    y: 50,
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".panel_4__20",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_4__21", {
    y: 50,
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".panel_4__21",
      start: "top 40%",
      markers: false
    },
  })

  gsap.from(".panel_4__22", {
    y: 50,
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".panel_4__22",
      start: "top 40%",
      markers: false
    },
  })

  gsap.fromTo(".panel_4__22", 
    {
      rotation: -2
    }, 
    {
      rotation: 2,
      duration: 0.1,
      repeat: -1,
      yoyo: true,
      ease: "steps(12)"
    }
  );

  gsap.from(".panel_4__23", {
    y: 50,
    opacity: 0,
    duration: 2,
    scrollTrigger: {
      trigger: ".panel_4__23",
      start: "top 40%",
      markers: false
    },
  })
}