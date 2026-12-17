// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Prénom

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
    <div class="ch06-p1">
        <h3>Anneaux de pouvoir </h3>
        <p>Arme standard d'un Green Lantern, l'anneau de pouvoir est contrôlé par la volonté de l'utilisateur. Il puise dans la volonté créée par les êtres sensibles à travers l'univers et collectée sur Oa dans la batterie de puissance centrale des Gardiens. </p>
        <p>L'anneau génère un uniforme de police standard, souvent modifié par les pensées individuelles du porteur, un champ de force, et confère à son utilisateur des capacités de vol. Les anneaux permettent la communication avec les coéquipiers d'un Lantern ainsi que l'accès aux systèmes de communication localisés (les téléphones portables, par exemple). Ils transforment également l'insigne du Lantern en une « sirène » clignotante lors d'une course-poursuite. Le pouvoir ultime de l'anneau est d'accorder à l'utilisateur la capacité de créer des constructions d'énergie verte sous n'importe quelle forme dictée par son esprit.</p>
        <div class="emblem">
          <img class="ring" src="assets/images/ch-06/ch06_01.webp" alt="image d'une bague de Green Lantern">
          <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 24 24">
            <path
              id="lanternSvg"
              fill="none"
              stroke="#31ff5b"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="0.5"
              d="M 12 2 C 6.5 2 2 6.5 2 12 C 2 17.5 6.5 22 12 22 C 17.5 22 22 17.5 22 12 C 22 6.5 17.5 2 12 2 Z M 12 4 C 16.398438 4 20 7.601563 20 12 C 20 16.398438 16.398438 20 12 20 C 7.601563 20 4 16.398438 4 12 C 4 7.601563 7.601563 4 12 4 Z M 7 6 L 7 8 L 9 8 C 7.800781 8.898438 7 10.398438 7 12 C 7 13.601563 7.800781 15.101563 9 16 L 7 16 L 7 18 L 17 18 L 17 16 L 15 16 C 16.199219 15.101563 17 13.601563 17 12 C 17 10.398438 16.199219 8.898438 15 8 L 17 8 L 17 6 Z M 12 9 C 13.699219 9 15 10.300781 15 12 C 15 13.699219 13.699219 15 12 15 C 10.300781 15 9 13.699219 9 12 C 9 10.300781 10.300781 9 12 9 Z">

            </path>
          </svg>
        </div>
        <h3>Limitations des anneaux de pouvoir </h3>
        <p>Les anneaux de pouvoir contiennent une quantité limitée d'énergie et doivent être rechargés lorsque leur énergie est épuisée. En moyenne, cela équivaut à vingt-quatre heures, soit un jour terrestre. </p>
        <p>Une impureté dans l'anneau, causée par l'existence de l'entité de la peur nommée Parallax, empêche l'anneau d'une recrue d'affecter quoi que ce soit de jaune, tout en étant relié à une batterie de puissance. Lorsqu'un Green Lantern apprend à contrôler ses peurs, l'impureté jaune disparaît et l'anneau peut être utilisé librement. </p>
        <b></b>
        <h3>Batteries de puissance </h3>
        <p>Les batteries de puissance des Green Lantern servent de canal vers l'énergie de la batterie de puissance centrale sur Oa. Ces batteries sont utilisées comme des stations de recharge à distance pour les anneaux de pouvoir. Les batteries peuvent être rendues invisibles par l'utilisateur, tout en restant reliées à un anneau de pouvoir, permettant au Corpsman d'« appeler » sa batterie de n'importe où dans son secteur tant que le niveau d'énergie est supérieur à 1 %. L'apparence d'une batterie de puissance est malléable, et un utilisateur peut la modifier à sa guise. </p>
        <p>L'entité Parallax a été divisée et piégée dans les batteries de puissance des quatre Green Lanterns de la Terre. L'effet de sa présence dans leurs sources d'énergie est inconnu. </p>
      </div>
  `;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  // Vos animations ici : IntersectionObserver, GSAP...
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".foret")
  gsap.from(".ring", {
    y: 50,
    opacity: 0,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".ring",
      start: "top 40%",
      markers: false
    },
  })

  gsap.fromTo(
    "#lanternSvg",
    {
      drawSVG: "0%",
      visibility: "visible",
    },
    {
      drawSVG: "100%",
      scrollTrigger: {
        trigger: "#lanternSvg",
        start: "center 66%",
        end: "center 33%",
        scrub: 1,
        markers: false,
        duration: 1
      },
    },
  );
}