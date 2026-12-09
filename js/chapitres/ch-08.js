// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Prénom

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `<
    <div class="ch08-p1">
        <p>Il existe de nombreux Green Lantern emblématiques, tels que Hal Jordan, John Stewart, Kyle Rayner, Guy Gardner, Alan Scott, Jessica Cruz et bien d’autres. Peut-être qu’un jour, tu feras partie de leur nombre, à condition que tu puisses répondre à une seule question...</p>
        <img src="assets/images/ch-08/ch08_01.webp" alt="Image des Green Lanterns les plus connus">
        <p>...As-tu peur ?</p>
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
}