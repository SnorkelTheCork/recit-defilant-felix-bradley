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

sections.forEach((section, index) => {
  chapterModules[index].animate(section);
});

import { createProgressBar } from "./progression.js";
createProgressBar();