// js/chapitres/ch-01.js
// Chapitre 1 : responsable, Félix

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
      <div class="ch1-p1">
        <div class="ch01-text-1">
          <p class="ch01-bubble-green">De quoi as-tu peur?</p>
          <p class="ch01-bubble-green">Les gens aiment me poser cette question. Quand ils le font, ils affichent ce sourire entendu, comme s'ils s'attendaient à ce que je réponde : "Rien".</p>
          <p class="ch01-bubble-green">Je vais dans leur sens la plupart du temps, parce que c'est ce qu'ils veulent entendre.</p>
          <p class="ch01-bubble-green">"Je n'ai peur de rien."</p>
        </div>
        <img class="ch1-p1-frame" src="assets/images/ch-01/ch01-01.webp" alt="Green Lantern Chapitre 1 panneau 1">
        <div class="ch01-text-2">
          <p class="ch01-bubble-green">Ils pensent que je suis né sans peur.</p>
          <p class="ch01-bubble-green">Ils se trompent.</p>
          <p class="ch01-bubble-green">Ils pensent que cet anneau me donne le pouvoir de tout faire.</p>
          <p class="ch01-bubble-green">Ils se trompent à ce sujet aussi.</p>
        </div>
        <img class="ch1-p1-frame" src="assets/images/ch-01/ch01-02.webp" alt="Green Lantern Chapitre 1 panneau 2">
        <div class="ch01-text-3">
          <p class="ch01-bubble-green">Avant qu'on ne me donne la plus grande arme de l'univers, avant que je ne voyage vers les étoiles...</p>
          <p class="ch01-bubble-green">... mon père m'a donné le pouvoir de tout faire.</p>
          <p class="ch01-bubble-green">Il m'a dit que je pouvais devenir tout ce que je voulais être.</p>
        </div>
        <img class="ch1-p1-frame" src="assets/images/ch-01/ch01-03.webp" alt="Green Lantern Chapitre 1 panneau 3">
      </div>
      <div class="ch01-text-4">
        <p class="ch01-bubble-green">Et je voulais être exactement comme lui.</p>
        <p class="ch01-bubble-white">VAS Y, PAPA !</p>
      </div>
      <img class="ch1-p2-frame1" src="assets/images/ch-01/ch01-04.webp" alt="Green Lantern Chapitre 1 panneau 4">
      <img class="ch1-p2-frame2" src="assets/images/ch-01/ch01-05.webp" alt="Green Lantern Chapitre 1 panneau 5">
      <div class="ch1-p3">
        <img class="ch1-p3-frame" src="assets/images/ch-01/ch01-06.webp" alt="Green Lantern Chapitre 1 panneau 6">
        <img class="ch1-p3-frame" src="assets/images/ch-01/ch01-07.webp" alt="Green Lantern Chapitre 1 panneau 7">
        <img class="ch1-p3-frame" src="assets/images/ch-01/ch01-08.webp" alt="Green Lantern Chapitre 1 panneau 8">
      </div>
      <div class="ch1-p4">
        <img class="ch1-p4-frame1" src="assets/images/ch-01/ch01-09.webp" alt="Green Lantern Chapitre 1 panneau 9">
        <img class="ch1-p4-frame2" src="assets/images/ch-01/ch01-10.webp" alt="Green Lantern Chapitre 1 panneau 10">
      </div>
      <div class="ch1-p5">
        <img class="ch1-p5-frame" src="assets/images/ch-01/ch01-11.webp" alt="Green Lantern Chapitre 1 panneau 11">
        <img class="ch1-p5-frame" src="assets/images/ch-01/ch01-12.webp" alt="Green Lantern Chapitre 1 panneau 12">
      </div>
      <div class="ch1-p6">
        <img class="ch1-p6-frame" src="assets/images/ch-01/ch01-13.webp" alt="Green Lantern Chapitre 1 panneau 13">
        <img class="ch1-p6-frame" src="assets/images/ch-01/ch01-14.webp" alt="Green Lantern Chapitre 1 panneau 14">
      </div>
      <img class="ch1-p7-frame1" src="assets/images/ch-01/ch01-15.webp" alt="Green Lantern Chapitre 1 panneau 15">
      <img class="ch1-p7-frame2" src="assets/images/ch-01/ch01-16.webp" alt="Green Lantern Chapitre 1 panneau 16">
  `;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  // frame 4
  gsap.from(".ch1-p2-frame1", {
    y: 50,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch1-p2-frame1",
      start: "top 25%",
      markers: false,
    },
  });

  // frame 5
  gsap.from(".ch1-p2-frame2", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch1-p2-frame2",
      start: "top 25%",
      markers: false,
    },
  });

  // frame 6 à 8
  gsap.from(".ch1-p3", {
    x: -50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch1-p3",
      start: "top 20%",
      markers: false,
    },
  });

  // frame 9 et 10
  gsap.from(".ch1-p4-frame1", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch1-p4-frame1",
      start: "top 30%",
      markers: false,
    },
  });
  gsap.from(".ch1-p4-frame2", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    delay: 0.2,
    scrollTrigger: {
      trigger: ".ch1-p4-frame2",
      start: "top 30%",
      markers: false,
    },
  });

  // frame 11 à 14
  gsap.from(".ch1-p5", {
    x: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch1-p5",
      start: "top 30%",
      markers: false,
    },
  });
  gsap.from(".ch1-p6", {
    x: -50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ch1-p6",
      start: "top 30%",
      markers: false,
    },
  });

  // frame 15 et 16
  gsap.from(".ch1-p7-frame1", {
    y: 50,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
      trigger: ".ch1-p7-frame1",
      start: "top 35%",
      markers: false,
    },
  });
  gsap.from(".ch1-p7-frame2", {
    y: 80,
    opacity: 0,
    duration: 1.5,
    scrollTrigger: {
      trigger: ".ch1-p7-frame2",
      start: "top 25%",
      markers: true,
    },
  });
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".--")
}