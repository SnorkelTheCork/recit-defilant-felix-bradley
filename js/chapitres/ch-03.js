// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Félix

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
    <div class="ch3-p1-bg">
      <img class="ch3-p1" src="${chapter.contenu.images[0]}" alt="Green Lantern Chapitre 3 panneau 1">
    </div>
    <div class="ch3-p2">
      <img class="ch3-p2-frame" src="${chapter.contenu.images[1]}" alt="Green Lantern Chapitre 3 panneau 2">
      <img class="ch3-p2-frame" src="${chapter.contenu.images[2]}" alt="Green Lantern Chapitre 3 panneau 3">
      <img class="ch3-p2-frame" src="${chapter.contenu.images[3]}" alt="Green Lantern Chapitre 3 panneau 4">
    </div>
    <div class="ch3-p3">
      <img class="ch3-p3-frame1" src="${chapter.contenu.images[4]}" alt="Green Lantern Chapitre 3 panneau 5">
      <img class="ch3-p3-frame2" src="${chapter.contenu.images[5]}" alt="Green Lantern Chapitre 3 panneau 6">
      <img class="ch3-p3-frame3" src="${chapter.contenu.images[6]}" alt="Green Lantern Chapitre 3 panneau 7">
      <img class="ch3-p3-frame4" src="${chapter.contenu.images[7]}" alt="Green Lantern Chapitre 3 panneau 8">
    </div>
    <img class="ch3-p4" src="${chapter.contenu.images[8]}" alt="Green Lantern Chapitre 3 panneau 9">
    <div class="ch3-p5">
      <img class="ch3-p5-frame" src="${chapter.contenu.images[9]}" alt="Green Lantern Chapitre 3 panneau 10">
      <img class="ch3-p5-frame" src="${chapter.contenu.images[10]}" alt="Green Lantern Chapitre 3 panneau 11">
    </div>
    <div class="ch3-p6">
      <img class="ch3-p6-frame" src="${chapter.contenu.images[11]}" alt="Green Lantern Chapitre 3 panneau 12">
      <img class="ch3-p6-frame" src="${chapter.contenu.images[12]}" alt="Green Lantern Chapitre 3 panneau 13">
      <img class="ch3-p6-frame" src="${chapter.contenu.images[13]}" alt="Green Lantern Chapitre 3 panneau 14">
    </div>
    <div class="ch3-p7">
      <img class="ch3-p7-frame" src="${chapter.contenu.images[14]}" alt="Green Lantern Chapitre 3 panneau 15">
      <img class="ch3-p7-frame" src="${chapter.contenu.images[15]}" alt="Green Lantern Chapitre 3 panneau 16">
      <img class="ch3-p7-frame" src="${chapter.contenu.images[16]}" alt="Green Lantern Chapitre 3 panneau 17">
    </div>
    <div class="ch3-p8">
      <img class="ch3-p8-frame" src="${chapter.contenu.images[17]}" alt="Green Lantern Chapitre 3 panneau 18">
      <img class="ch3-p8-frame" src="${chapter.contenu.images[18]}" alt="Green Lantern Chapitre 3 panneau 19">
    </div>
    <img class="ch3-p9" src="${chapter.contenu.images[19]}" alt="Green Lantern Chapitre 3 panneau 20">
  `;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // frame 1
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

    // frame 2 à 4
    gsap.from(".ch3-p2-frame", {
      y: 50,
      opacity: 0,
      duration: 0.5,
      scrollTrigger: {
        trigger: ".ch3-p2-frame",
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

    // frame 9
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

    // frame 10 11  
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

    // frame 12 à 14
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

    // frame 15 à 17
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

    // frame 18 19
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

    // frame 20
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
  });
  
  
}