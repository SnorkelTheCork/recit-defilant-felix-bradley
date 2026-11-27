// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Prénom

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  return `
    <div class="ch02-p1">
      <img class="panel_2__1" src="assets/images/ch-02/ch02_01.webp" alt="">
      <p>Mon garçon? </p>
      <img class="panel_2__2" src="assets/images/ch-02/ch02_02.webp" alt="">
      <p>Je peux t'aider? </p>
      <img class="panel_2__3" src="assets/images/ch-02/ch02_03.webp" alt="">
      <p>J'ai dix-huit ans aujourd'hui, monsieur.</p>
      <img class="panel_2__4" src="assets/images/ch-02/ch02_04.webp" alt="">
    </div>
    <div class="ch02-p2">
      <p>Eh bien alors... </p>
      <p>... joyeux anniversaire. </p>
      <img class="panel_2__5" src="assets/images/ch-02/ch02_05.webp" alt="">
    </div>
    <div class="ch02-p3">
      <p>Qu'est-ce qu'il fait, jordan? </p>
      <img class="panel_2__6" src="assets/images/ch-02/ch02_06.webp" alt="">
      <p>Le major Jonathan "Herc" Stone. Il a volé avec mon père, Carl Ferris et Ken Arden. On les appelait les Quatre Mousquetaires. </p>
      <p>Stone a été le seul à continuer sa carrière dans l'USAF. Il a gagné tellement d'étoiles d'argent qu'elles surpassaient le drapeau américain. </p>
      <p>Il ne m'aimait pas beaucoup. </p>
      <p>Il approche de Mach 3, major. </p>
      <p>Mach 3 ?! </p>
      <p>Mach 3. </p>
      <p>Trois point un. </p>
      <img class="panel_2__7" src="assets/images/ch-02/ch02_07.webp" alt="">
      <p>HAHAHA ! Je la pousse vraiment à bout maintenant ! </p>
      <p>Bon sang, Highball, on teste les limites structurelles à Mach 1, elle n'est pas prête pour-- </p>
      <p>Ayez un peu confiance, major ! Elle tient toujours le coup à Mach 3,2 ! </p>
      <img class="panel_2__8" src="assets/images/ch-02/ch02_08.webp" alt="">
      <p>Mach trois point tr--! </p>
      <img class="panel_2__9" src="assets/images/ch-02/ch02_09.webp" alt="">
      <p>Hé, Stone... </p>
      <img class="panel_2__10" src="assets/images/ch-02/ch02_10.webp" alt="">
    </div>
    <div class="ch02-p4">
      <p>... elle peut supporter un tout petit peu plus de Mach 3,2. </p>
      <img class="panel_2__11" src="assets/images/ch-02/ch02_11.webp" alt="">
    </div>
  `;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  // Vos animations ici : IntersectionObserver, GSAP...
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".foret")
  gsap.to(".panel_2__1", {
    x: "90vw",
    duration: 2,
    rotation: 90,
    yoyo: true
  })
}