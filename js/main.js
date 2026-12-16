// js/main.js, temps 1 : les chapitres sont dans le HTML
import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import * as ch04 from "./chapitres/ch-04.js";
import * as ch05 from "./chapitres/ch-05.js";
import * as ch06 from "./chapitres/ch-06.js";
import * as ch07 from "./chapitres/ch-07.js";
import * as ch08 from "./chapitres/ch-08.js";
// ... un import par chapitre

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, SplitText);

// Dans le même ordre que les sections du HTML
const chapterModules = [ch01, ch02, ch03, ch04, ch05, ch06, ch07, ch08];

const sections = document.querySelectorAll(".chapitre");

const chaptersArr = Array.from(sections).map((section) => ({
  id: section.id,
  titre: section.querySelector("h2").textContent,
}));

// vue js
import { createNavigation } from "./navigation.js";
import { createProgressBar } from "./progression.js";


// chapitres json
async function  loadChapters() {
  const response = await fetch('data/data.json');
  const chapitres = await response.json();
  return chapitres;
}

// fonction pour créer la base des chapitres
function createChapter(chapitre, chapterModule) {
  return `
  <section id="${chapitre.id}">
    <h2>${chapitre.titre}</h2>
    ${chapterModule.createMedia(chapitre)}
  </section>
  `;
}

// fonction init
async function init() {
  const chapitres = await loadChapters();
  
  // trouver le titre de chaque chapitre dans le html
  const recit = document.querySelector("#recit");
  recit.innerHTML = chapitres
    .map((chapitre, index) => createChapter(chapitre, chapterModules[index]))
    .join("");

  // activer les animations pour les chapitres
  chapitres.forEach((chapitre, index) => {
    const section = document.getElementById(chapitre.id);
    chapterModules[index].animate(section, chapitre);
  });
  createProgressBar();
  createNavigation(chapitres);
  // Réaligner les triggers de scrolltrigger
  setTimeout(() => {
    ScrollTrigger.refresh();
  }, 1000);
  setTimeout(() => {
    ScrollTrigger.refresh();
  }, 2000);

  // Mouvement réduit : chaque animation saute à sa fin
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    ScrollTrigger.getAll().forEach((st) => {
      const anim = st.animation;
      st.kill(true, true); // retire le pin, garde l'animation
      if (anim) anim.progress(1); // l'animation saute à sa fin
    });
      // Les animations sans ScrollTrigger (ex. une boucle)
      gsap.globalTimeline.getChildren().forEach((t) => {
      t.progress(1).pause();
    });
  }
}

init();

console.table()