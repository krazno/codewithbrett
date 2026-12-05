import { gsap } from "gsap";

type ViewerOpen = CustomEvent<{ opener: HTMLElement }>;
const desktopMotion = "(min-width: 761px) and (pointer: fine)";

export function setupCinematicMedia(root: HTMLElement) {
  const guides = root.querySelectorAll<HTMLElement>(".reviewed-guides .zoom-link");
  const dialog = root.querySelector<HTMLDialogElement>("dialog[data-viewer]");
  const frame = dialog?.querySelector<HTMLElement>(".viewer-frame");
  const desktop = window.matchMedia(desktopMotion);
  const abort = new AbortController();
  const options = { signal: abort.signal };
  const nativeGuideDepth =
    CSS.supports("animation-timeline", "view()") &&
    CSS.supports("animation-range", "entry 10% exit 90%");

  let frameEntrance: gsap.core.Tween | undefined;
  const guideMotion = gsap.matchMedia();
  if (!nativeGuideDepth) {
    guideMotion.add(desktopMotion, () => {
      for (const imageFrame of guides) {
        const image = imageFrame.querySelector("img");
        if (!image) continue;

        gsap.fromTo(image, { yPercent: -4.5, scale: 0.905 }, {
          yPercent: 4.5,
          scale: 0.905,
          ease: "none",
          scrollTrigger: {
            trigger: imageFrame,
            start: "top 90%",
            end: "bottom 10%",
            scrub: true,
          },
        });
      }
    });
  }

  if (dialog && frame) {
    dialog.addEventListener("portfolio:viewer-open", (event) => {
      frameEntrance?.revert();

      const { opener } = (event as ViewerOpen).detail;
      const source = opener.getBoundingClientRect();
      const destination = frame.getBoundingClientRect();
      const x = source.left + source.width / 2 - destination.left - destination.width / 2;
      const y = source.top + source.height / 2 - destination.top - destination.height / 2;
      const from = desktop.matches
        ? {
            x: gsap.utils.clamp(-58, 58, x * 0.16),
            y: gsap.utils.clamp(-44, 44, y * 0.16),
            z: -145,
            rotationX: -5,
            scale: 0.94,
          }
        : { y: 12, scale: 0.985 };

      frameEntrance = gsap.from(frame, {
        ...from,
        opacity: 0.5,
        duration: desktop.matches ? 0.42 : 0.24,
        ease: "power3.out",
        clearProps: "transform,opacity,transformOrigin",
      });
    }, options);
    dialog.addEventListener("close", () => frameEntrance?.revert(), options);
  }

  return () => {
    abort.abort();
    guideMotion.revert();
    frameEntrance?.revert();
  };
}
