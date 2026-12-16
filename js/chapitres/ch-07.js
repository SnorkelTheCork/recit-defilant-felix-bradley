// js/chapitres/ch-07.js
// Chapitre 7 : responsable, Félix

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
    <div class="ch7-1 ch07-red">
      <div class="ch07-1-container-1">
        <h3 class="ch07-title ch07-red-title">${chapter.contenu.texte[0]}</h3>
        <p class="ch07-text ch07-red-text">${chapter.contenu.texte[1]}</p>
        <p class="ch07-text ch07-red-text">${chapter.contenu.texte[2]}</p>
        <img class="ch07-bg" src="${chapter.contenu.images[0]}">
      </div>
      <div class="ch07-container-2">
        <p class="ch07-text ch07-red-text">${chapter.contenu.texte[3]}</p>
        <p class="ch07-text ch07-red-text">${chapter.contenu.texte[4]}</p>
        <p class="ch07-text ch07-red-text">${chapter.contenu.texte[5]}</p>
      </div>
    </div>
    <div class="ch7-1 ch07-orange">
      <div class="ch07-1-container-1">
        <h3 class="ch07-title ch07-orange-title">${chapter.contenu.texte[6]}</h3>
        <p class="ch07-text ch07-orange-text">${chapter.contenu.texte[7]}</p>
        <p class="ch07-text ch07-orange-text">${chapter.contenu.texte[8]}</p>
        <img class="ch07-bg" src="${chapter.contenu.images[1]}">
      </div>
      <div class="ch07-container-2">
        <p class="ch07-text ch07-orange-text">${chapter.contenu.texte[9]}</p>
        <p class="ch07-text ch07-orange-text">${chapter.contenu.texte[10]}</p>
        <p class="ch07-text ch07-orange-text">${chapter.contenu.texte[11]}</p>
      </div>
    </div>
    <div class="ch7-1 ch07-yellow">
      <div class="ch07-1-container-1">
        <h3 class="ch07-title ch07-yellow-title">${chapter.contenu.texte[12]}</h3>
        <p class="ch07-text ch07-yellow-text">${chapter.contenu.texte[13]}</p>
        <p class="ch07-text ch07-yellow-text">${chapter.contenu.texte[14]}</p>
        <img class="ch07-bg" src="${chapter.contenu.images[2]}">
      </div>
      <div class="ch07-container-2">
        <p class="ch07-text ch07-yellow-text">${chapter.contenu.texte[15]}</p>
        <p class="ch07-text ch07-yellow-text">${chapter.contenu.texte[16]}</p>
        <p class="ch07-text ch07-yellow-text">${chapter.contenu.texte[17]}</p>
      </div>
    </div>
    <div class="ch7-1 ch07-blue">
      <div class="ch07-1-container-1">
        <h3 class="ch07-title ch07-blue-title">${chapter.contenu.texte[18]}</h3>
        <p class="ch07-text ch07-blue-text">${chapter.contenu.texte[19]}</p>
        <p class="ch07-text ch07-blue-text">${chapter.contenu.texte[20]}</p>
        <img class="ch07-bg" src="${chapter.contenu.images[3]}">
      </div>
      <div class="ch07-container-2">
        <p class="ch07-text ch07-blue-text">${chapter.contenu.texte[21]}</p>
        <p class="ch07-text ch07-blue-text">${chapter.contenu.texte[22]}</p>
        <p class="ch07-text ch07-blue-text">${chapter.contenu.texte[23]}</p>
      </div>
    </div>
    <div class="ch7-1 ch07-indigo">
      <div class="ch07-1-container-1">
        <h3 class="ch07-title ch07-indigo-title">${chapter.contenu.texte[24]}</h3>
        <p class="ch07-text ch07-indigo-text">${chapter.contenu.texte[25]}</p>
        <p class="ch07-text ch07-indigo-text">${chapter.contenu.texte[26]}</p>
        <img class="ch07-bg" src="${chapter.contenu.images[4]}">
      </div>
      <div class="ch07-container-2">
        <p class="ch07-text ch07-indigo-text">${chapter.contenu.texte[27]}</p>
        <p class="ch07-text ch07-indigo-text">${chapter.contenu.texte[28]}</p>
        <p class="ch07-text ch07-indigo-text">${chapter.contenu.texte[29]}</p>
      </div>
    </div>
    <div class="ch7-1 ch07-violet">
      <div class="ch07-1-container-1">
        <h3 class="ch07-title ch07-violet-title">${chapter.contenu.texte[30]}</h3>
        <p class="ch07-text ch07-violet-text">${chapter.contenu.texte[31]}</p>
        <p class="ch07-text ch07-violet-text">${chapter.contenu.texte[32]}</p>
        <img class="ch07-bg" src="${chapter.contenu.images[5]}">
      </div>
      <div class="ch07-container-2">
        <p class="ch07-text ch07-violet-text">${chapter.contenu.texte[33]}</p>
        <p class="ch07-text ch07-violet-text">${chapter.contenu.texte[34]}</p>
        <p class="ch07-text ch07-violet-text">${chapter.contenu.texte[35]}</p>
      </div>
    </div>
  `;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // section rouge
    gsap.from(".ch07-red", {
      y: 50,
      opacity: 0,
      duration: 1.5,
      scrollTrigger: {
        trigger: ".ch07-red",
        start: "top 100%",
        end: "top 40%",
        toggleActions: "none play none reset",
        markers: false,
      },
    });

    // section orange
    gsap.from(".ch07-orange", {
      x: -50,
      opacity: 0,
      duration: 1.5,
      scrollTrigger: {
        trigger: ".ch07-orange",
        start: "top 100%",
        end: "top 40%",
        toggleActions: "none play none reset",
        markers: false,
      },
    });

    // section jaune
    gsap.from(".ch07-yellow", {
      y: 50,
      opacity: 0,
      duration: 1.5,
      scrollTrigger: {
        trigger: ".ch07-yellow",
        start: "top 100%",
        end: "top 40%",
        toggleActions: "none play none reset",
        markers: false,
      },
    });

    // section bleue
    gsap.from(".ch07-blue", {
      x: -50,
      opacity: 0,
      duration: 1.5,
      scrollTrigger: {
        trigger: ".ch07-blue",
        start: "top 100%",
        end: "top 40%",
        toggleActions: "none play none reset",
        markers: false,
      },
    });

    // section indigo
    gsap.from(".ch07-indigo", {
      y: 50,
      opacity: 0,
      duration: 1.5,
      scrollTrigger: {
        trigger: ".ch07-indigo",
        start: "top 100%",
        end: "top 40%",
        toggleActions: "none play none reset",
        markers: false,
      },
    });

    // section mauve
    gsap.from(".ch07-violet", {
      x: -50,
      opacity: 0,
      duration: 1.5,
      scrollTrigger: {
        trigger: ".ch07-violet",
        start: "top 100%",
        end: "top 40%",
        toggleActions: "none play none reset",
        markers: false,
      },
    });
  });
  
  
}