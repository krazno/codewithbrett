import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function setupCinematicHero(root: HTMLElement): () => void {
  const cover = root.querySelector<HTMLElement>(".cover");
  if (!cover || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    return () => {};
  }

  gsap.registerPlugin(ScrollTrigger);
  cover.dataset.cinematicHero = "";

  const motion = gsap.context(() => {
    gsap.fromTo(
      cover,
      { "--hero-exit-progress": 0 },
      {
        "--hero-exit-progress": 1,
        ease: "none",
        scrollTrigger: {
          trigger: cover,
          start: "top top",
          end: () => `+=${Math.max(160, cover.offsetHeight * 0.7)}`,
          scrub: 0.2,
        },
      },
    );
  }, cover);

  const events = new AbortController();
  const pointer = window.matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine)");
  let frame = 0;
  let clientX = 0;
  let clientY = 0;

  const clearLight = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    delete cover.dataset.heroLight;
  };

  const moveLight = (event: PointerEvent) => {
    if (!pointer.matches || event.pointerType !== "mouse") return;
    clientX = event.clientX;
    clientY = event.clientY;
    if (frame) return;

    frame = requestAnimationFrame(() => {
      frame = 0;
      const bounds = cover.getBoundingClientRect();
      cover.style.setProperty("--hero-light-x", `${clientX - bounds.left}px`);
      cover.style.setProperty("--hero-light-y", `${clientY - bounds.top}px`);
      cover.dataset.heroLight = "";
    });
  };

  cover.addEventListener("pointermove", moveLight, { passive: true, signal: events.signal });
  cover.addEventListener("pointerleave", clearLight, { signal: events.signal });
  pointer.addEventListener("change", clearLight, { signal: events.signal });

  return () => {
    events.abort();
    clearLight();
    motion.revert();
    delete cover.dataset.cinematicHero;
    cover.style.removeProperty("--hero-light-x");
    cover.style.removeProperty("--hero-light-y");
  };
}
