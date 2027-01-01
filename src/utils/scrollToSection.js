import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

export const scrollToSection = (id) => {
  const section = document.getElementById(id);
  if (!section) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    section.scrollIntoView({ behavior: "auto", block: "start" });
    return;
  }

  gsap.to(window, {
    duration: 1.05,
    ease: "power3.inOut",
    overwrite: "auto",
    scrollTo: { y: section, offsetY: 72, autoKill: true },
  });
};
