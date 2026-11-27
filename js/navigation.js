export function createNavigation(chapters) {

  return Vue.createApp({
    data() {
      return {
        activeChapterIndex: 0,
        chapters: chapters
      }
    },
    methods: {
      goTo(id) {
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

        document.getElementById(id).scrollIntoView({
          behavior: reduced ? "auto" : "smooth",
        });
      },

      updateActive() {
        const middle = window.innerHeight / 2;
        this.chapters.forEach((chapter, index) => {
          const section = document.getElementById(chapter.id);
          if (section.getBoundingClientRect().top <= middle) {
            this.activeChapterIndex = index;
          }
        });
      },
    },
    // Une seule fois, quand le composant est branché sur la page
    mounted() {
      // À chaque scroll, le navigateur appelle updateActive
      window.addEventListener("scroll", this.updateActive, {
        passive: true
      });
      // Et une première fois tout de suite : sinon, activeChapterIndex
      this.updateActive();
    },
  }).mount("#navigation");
  
}