import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* Global motion defaults (additive): smooth scrub catch-up and
   power-out defaults keep every scroll animation consistent. */
gsap.defaults({
  ease: "power3.out",
  overwrite: "auto",
});

ScrollTrigger.defaults({
  scrub: 0.6,
  anticipatePin: 1,
});

export { gsap, ScrollTrigger };
