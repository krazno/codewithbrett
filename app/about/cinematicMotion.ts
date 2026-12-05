import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setupCinematicArchive } from "./cinematicArchive";
import { setupCinematicHero } from "./cinematicHero";
import { setupCinematicMedia } from "./cinematicMedia";
import { setupCinematicReveals } from "./cinematicReveals";
import { setupCinematicSchools } from "./cinematicSchools";

gsap.registerPlugin(ScrollTrigger);

const effects = [
  setupCinematicHero,
  setupCinematicSchools,
  setupCinematicReveals,
  setupCinematicMedia,
  setupCinematicArchive,
];

export function setupCinematicMotion(root: HTMLElement) {
  const cleanups: Array<() => void> = [];
  function stop() {
    for (const cleanup of cleanups.reverse()) cleanup();
    delete root.dataset.cinematicMotion;
  }

  try {
    for (const effect of effects) cleanups.push(effect(root));
    root.dataset.cinematicMotion = "true";
  } catch (error) {
    stop();
    throw error;
  }

  return stop;
}
