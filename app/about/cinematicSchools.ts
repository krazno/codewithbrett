import { gsap } from "gsap";
import { schoolChangeEvent, type SchoolChange } from "./schoolStory";

const particleCount = 28;
const burstDuration = 0.6;

function createSignal(stage: HTMLElement) {
  const layer = document.createElement("div");
  layer.className = "school-signal";
  layer.setAttribute("aria-hidden", "true");
  const particles = Array.from({ length: particleCount }, () =>
    document.createElement("span"),
  );
  layer.append(...particles);
  stage.append(layer);
  return { layer, particles };
}

function isOnScreen(element: HTMLElement) {
  const bounds = element.getBoundingClientRect();
  return (
    bounds.height > 0 && bounds.bottom > 0 && bounds.top < window.innerHeight
  );
}

export function setupCinematicSchools(root: HTMLElement): () => void {
  const stage = root.querySelector<HTMLElement>("#experience .story-stage");
  const desktop = window.matchMedia("(min-width: 681px)");
  const canBurst = window.matchMedia(
    "(min-width: 681px) and (hover: hover) and (pointer: fine)",
  );
  const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
  if (!stage || !motion.matches) return () => {};

  const listeners = new AbortController();
  let signal: ReturnType<typeof createSignal> | undefined;
  let burst: gsap.core.Timeline | undefined;
  let headline: gsap.core.Timeline | undefined;
  stage.dataset.schoolMotion = "true";

  function playBurst(particles: HTMLElement[], width: number) {
    burst?.revert();
    const spread = Math.min(155, width * 0.3);
    const rays = particles.map((_, index) => {
      const angle = (index / particleCount) * Math.PI * 2;
      const radius = spread * (0.54 + ((index * 7) % 11) * 0.043);
      return {
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius * 0.78,
        rotation: index % 2 ? 135 : -135,
      };
    });

    burst = gsap.timeline({
      onComplete: () => {
        burst = undefined;
      },
    });
    burst.fromTo(
      particles,
      { x: 0, y: 0, scale: 0.45, rotation: 0, opacity: 0.95 },
      {
        x: (index: number) => rays[index].x,
        y: (index: number) => rays[index].y,
        scale: 1,
        rotation: (index: number) => rays[index].rotation,
        duration: burstDuration,
        ease: "power3.out",
        clearProps: "transform,opacity",
      },
      0,
    );
    burst.to(
      particles,
      { opacity: 0, duration: burstDuration - 0.12, ease: "power1.in" },
      0.12,
    );
  }

  const onSchoolChange = (event: Event) => {
    if (!motion.matches) return;
    const { step, scene, sceneChanged } = (event as CustomEvent<SchoolChange>)
      .detail;
    headline?.revert();
    headline = undefined;

    const title = step.querySelector<HTMLElement>("h3");
    const photoTitle = desktop.matches
      ? scene.querySelector<HTMLElement>(".school-title-art > strong")
      : step.querySelector<HTMLElement>(".school-title-mobile > strong");
    const headings = [title, photoTitle].filter(
      (element): element is HTMLElement =>
        element !== null && isOnScreen(element),
    );
    if (headings.length) {
      const travel = desktop.matches ? 62 : 30;
      headline = gsap.timeline({
        onComplete: () => {
          headline = undefined;
        },
      });
      headline.fromTo(
        headings,
        { y: -travel, clipPath: `inset(${travel}px 0 0)`, opacity: 0.35 },
        {
          y: 0,
          clipPath: "inset(0px 0 0)",
          duration: 0.5,
          ease: "back.out(1.1)",
          clearProps: "transform,clipPath",
        },
        0,
      );
      headline.to(headings, { opacity: 1, duration: 0.28, clearProps: "opacity" }, 0);
    }

    if (canBurst.matches && sceneChanged && isOnScreen(stage)) {
      signal ??= createSignal(stage);
      playBurst(signal.particles, stage.clientWidth);
    }
  };

  root.addEventListener(schoolChangeEvent, onSchoolChange, {
    signal: listeners.signal,
  });
  canBurst.addEventListener(
    "change",
    () => {
      if (canBurst.matches) return;
      burst?.revert();
      burst = undefined;
      signal?.layer.remove();
      signal = undefined;
    },
    { signal: listeners.signal },
  );

  return () => {
    listeners.abort();
    headline?.revert();
    burst?.revert();
    signal?.layer.remove();
    delete stage.dataset.schoolMotion;
  };
}
