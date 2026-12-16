// js/chapitres/ch-05.js
// Chapitre 5 : responsable, Félix

// js/chapitres/ch-05.js
const API_URL = "https://api.worldbank.org/v2/country/WLD/indicator/SP.POP.TOTL?format=json";

async function loadAPI() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Info introuvable (" + response.status + ")");
  }
  const data = await response.json();
  //console.log(data);
  const worldPop = data[1][0].value;
  console.log(worldPop);

  let dataSection = document.getElementById("ch05-2-2-data");
  dataSection.innerHTML = worldPop;
  //document.querySelector("#ch05-2-2-data").innerHTML = worldPop;

  return worldPop;
}



// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
    <div class="ch5-1">
        <div class="ch05-1-container-1">
          <h3 class="ch05-1-title">${chapter.contenu.texte[0]}</h3>
          <p class="ch05-1-text">${chapter.contenu.texte[1]}</p>
          <p class="ch05-1-text">${chapter.contenu.texte[2]}</p>
        </div>
        <div class="ch05-1-container-2">
          <p class="ch05-1-text">${chapter.contenu.texte[3]}</p>
          <p class="ch05-1-text">${chapter.contenu.texte[4]}</p>
          <p class="ch05-1-text">${chapter.contenu.texte[5]}</p>
        </div>
      </div>
      <div class="ch5-2">
        <div class="ch05-2-1">
          <h3 class="ch05-2-1-title">${chapter.contenu.texte[6]}</h3>
          <p class="ch05-2-1-text">${chapter.contenu.texte[7]}</p>
          <p class="ch05-1-1-text">${chapter.contenu.texte[8]}</p>
          <p class="ch05-1-1-text">${chapter.contenu.texte[9]}</p>
        </div>
        <div class="ch05-2-2">
          <h3 class="ch05-2-2-title">${chapter.contenu.texte[10]}</h3>
          <p class="ch05-2-2-text">${chapter.contenu.texte[11]}</p>
          <p class="ch05-2-2-text">
            ${chapter.contenu.texte[14]}
            <span class="ch05-2-2-text" id="ch05-2-2-data"></span>
            ${chapter.contenu.texte[15]}
          </p>
        </div>
        <div class="ch05-2-3">
          <h3 class="ch05-2-3-title">${chapter.contenu.texte[12]}</h3>
          <p class="ch05-2-3-text">${chapter.contenu.texte[13]}</p>
        </div>
      </div>
  `;
}


// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  // load la donnée de l'API
  loadAPI()

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // section green lantern
    gsap.from(".ch5-1", {
      y: 50,
      opacity: 0,
      duration: 1.5,
      scrollTrigger: {
        trigger: ".ch5-1",
        start: "top 100%",
        end: "top 40%",
        toggleActions: "none play none reset",
        markers: false,
      },
    });

    // section gardiens de l'univers
    gsap.from(".ch5-2", {
      y: 50,
      opacity: 0,
      duration: 1.5,
      scrollTrigger: {
        trigger: ".ch5-2",
        start: "top 100%",
        end: "top 40%",
        toggleActions: "none play none reset",
        markers: false,
      },
    });

    // texte green lantern haut
    gsap.from(".ch05-1-container-1", {
      x: 50,
      opacity: 0,
      duration: 0.5,
      scrollTrigger: {
        trigger: ".ch05-1-container-1",
        start: "top 100%",
        end: "top 40%",
        toggleActions: "none play none reset",
        markers: false,
      },
    });

    // texte green lantern bas
    gsap.from(".ch05-1-container-2", {
      y: 50,
      opacity: 0,
      duration: 0.5,
      scrollTrigger: {
        trigger: ".ch05-1-container-2",
        start: "top 100%",
        end: "top 90%",
        toggleActions: "none play none reset",
        markers: false,
      },
    });

    // texte gardiens de l'univers haut
    gsap.from(".ch05-2-1", {
      x: -50,
      opacity: 0,
      duration: 0.5,
      scrollTrigger: {
        trigger: ".ch05-2-1",
        start: "top 100%",
        end: "top 40%",
        toggleActions: "none play none reset",
        markers: false,
      },
    });

    // texte gardiens de l'univers milieu
    gsap.from(".ch05-2-2", {
      y: 50,
      opacity: 0,
      duration: 0.5,
      scrollTrigger: {
        trigger: ".ch05-2-2",
        start: "top 100%",
        end: "top 50%",
        toggleActions: "none play none reset",
        markers: false,
      },
    });

    gsap.from("#ch05-2-2-data", {
      y: 50,
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        trigger: "#ch05-2-2-data",
        start: "top 100%",
        end: "top 60%",
        toggleActions: "none play none reset",
        markers: false,
      },
    });

    // texte gardiens de l'univers bas
    gsap.from(".ch05-2-3", {
      x: -50,
      opacity: 0,
      duration: 0.5,
      scrollTrigger: {
        trigger: ".ch05-2-3",
        start: "top 100%",
        end: "top 60%",
        toggleActions: "none play none reset",
        markers: false,
      },
    });
  });
  
}