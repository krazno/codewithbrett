import { gsap } from "gsap";

const desktopMotion = "(min-width: 761px) and (pointer: fine)";

export function setupCinematicMedia(root: HTMLElement) {
  const guides = root.querySelectorAll<HTMLElement>(".reviewed-guides .media-frame");
  const nativeGuideDepth =
    CSS.supports("animation-timeline", "view()") &&
    CSS.supports("animation-range", "entry 10% exit 90%");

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

  return () => guideMotion.revert();
}
