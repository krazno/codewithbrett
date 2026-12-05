import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Entrance = {
  element: HTMLElement;
  from: gsap.TweenVars;
  to?: gsap.TweenVars;
  at?: number;
};

const headingSections = [
  ["#experience", "#school-title", ".inner > .eyeline, .story-intro > p"],
  ["#conferences", "#speaking-title", ".chapter-head > a"],
  ["#recognition", "#research-title", ""],
  ["#honors", "#honors-title", ""],
  ["#guides", "#guides-title", ".chapter-head .eyeline, .guide-intro"],
  ["#media", "#media-title", ".chapter-head > a"],
  ["#archive", "#archive-title", ""],
  ["#contact", "#contact-title", ".contact-grid > :first-child > .eyeline"],
] as const;

export function setupCinematicReveals(root: HTMLElement): () => void {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();

  media.add(
    {
      desktop: "(min-width: 981px) and (pointer: fine)",
      motion: "(prefers-reduced-motion: no-preference)",
    },
    ({ conditions }) => {
      if (!conditions?.motion) return;

      const desktop = conditions.desktop;
      const controller = new AbortController();
      const active = new Map<HTMLElement, gsap.core.Timeline>();
      const triggers: ScrollTrigger[] = [];
      const find = (selector: string) =>
        root.querySelector<HTMLElement>(selector);
      const children = (selector: string) =>
        Array.from(root.querySelectorAll<HTMLElement>(selector));
      root.dataset.cinematicReveals = "true";

      function reveal(
        trigger: HTMLElement,
        region: HTMLElement,
        entrances: Entrance[],
      ) {
        if (entrances.length === 0) return;
        // Mounting the enhancement must not rewind content already on screen.
        if (trigger.getBoundingClientRect().top < window.innerHeight) return;

        const inArchive = Boolean(region.closest("#archive"));
        let played = false;
        triggers.push(
          ScrollTrigger.create({
            trigger,
            start: "top 88%",
            end: "bottom top",
            once: true,
            onEnter() {
              if (played || region.contains(document.activeElement)) return;
              if (inArchive && /^#(?:archive-|record-)/.test(location.hash)) {
                return;
              }

              const bounds = trigger.getBoundingClientRect();
              if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
              played = true;

              const timeline = gsap.timeline({
                paused: true,
                defaults: { ease: "power3.out", duration: 0.62 },
                onComplete() {
                  active.delete(region);
                  timeline.revert();
                },
              });
              active.set(region, timeline);

              for (const { element, from, to, at = 0 } of entrances) {
                if (to) {
                  timeline.fromTo(element, from, { ...to, immediateRender: true }, at);
                } else {
                  timeline.from(element, { ...from, immediateRender: true }, at);
                }
              }
              timeline.play(0);
            },
          }),
        );
      }

      headingSections.forEach(
        ([sectionSelector, headingSelector, supportSelector], index) => {
          const section = find(sectionSelector);
          const heading = find(headingSelector);
          if (!section || !heading) return;

          const support = supportSelector
            ? Array.from(section.querySelectorAll<HTMLElement>(supportSelector))
            : [];
          const direction = index % 2 === 0 ? -1 : 1;
          const region = heading.closest<HTMLElement>(".chapter-head") ?? section;
          reveal(heading, region, [
            {
              element: heading,
              from: {
                x: () => {
                  if (!desktop) return 0;
                  const bounds = heading.getBoundingClientRect();
                  const space = direction < 0
                    ? bounds.left
                    : document.documentElement.clientWidth - bounds.right;
                  return Math.max(0, Math.min(74, space - 6)) * direction;
                },
                y: desktop ? 8 : 23,
                opacity: 0.56,
                duration: desktop ? 0.72 : 0.42,
              },
            },
            ...support.map((element, i) => ({
              element,
              from: {
                y: desktop ? 22 : 12,
                opacity: 0.64,
                duration: desktop ? 0.56 : 0.38,
              },
              at: (desktop ? 0.13 : 0.06) + i * 0.04,
            })),
          ]);
        },
      );

      const speaking = find(".speaking-features");
      if (speaking) {
        const cards = children(".speaking-features > .speaking-feature");
        reveal(speaking, speaking, cards.map((element, index) => {
          const direction = index % 2 === 0 ? -1 : 1;
          return {
            element,
            from: desktop
              ? {
                  x: direction * (index === 0 ? 36 : 24),
                  y: 24 + 8 * index,
                  z: -160 + 18 * index,
                  rotationY: -direction * 13,
                  rotationX: 5,
                  scale: 0.91,
                  opacity: 0.58,
                  duration: 0.83,
                }
              : { y: 18, opacity: 0.65, duration: 0.42 },
            at: index * (desktop ? 0.11 : 0.06),
          };
        }));
      }

      const publication = find(".publication-layout");
      const paper = find(".featured-publication");
      if (publication && paper) {
        reveal(publication, publication, [
          {
            element: paper,
            from: desktop
              ? {
                  y: 42,
                  z: -210,
                  rotationX: 12,
                  scale: 0.88,
                  opacity: 0.55,
                  duration: 0.92,
                }
              : { y: 20, opacity: 0.62, duration: 0.47 },
          },
          ...children(".publication-notes > *").map((element, index) => ({
            element,
            from: { y: desktop ? 22 : 12, opacity: 0.66, duration: desktop ? 0.59 : 0.4 },
            at: (desktop ? 0.24 : 0.08) + index * 0.08,
          })),
        ]);
      }

      for (const [groupSelector, itemSelector] of [
        [".recognition-grid", ".recognition-grid > article"],
        [".ambassador-index", ".ambassador-index li"],
      ]) {
        const group = find(groupSelector);
        if (!group) continue;
        reveal(group, group, children(itemSelector).map((element, index) => ({
          element,
          from: {
            y: desktop ? 29 : 13,
            scale: desktop ? 0.97 : 1,
            opacity: 0.62,
            duration: desktop ? 0.57 : 0.38,
          },
          at: index * (desktop ? 0.09 : 0.05),
        })));
      }

      const pressLead = find(".press-lead");
      if (pressLead) {
        const image = find(".press-lead figure > img");
        const copy = find(".press-lead-copy");
        const entrances: Entrance[] = [];
        if (image) {
          entrances.push({
            element: image,
            from: desktop
              ? { clipPath: "inset(34% 0% 34% 0%)", opacity: 0.68 }
              : { y: 12, opacity: 0.68, duration: 0.41 },
            to: desktop
              ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 0.82 }
              : undefined,
          });
        }
        if (copy) {
          entrances.push({
            element: copy,
            from: { y: desktop ? 26 : 14, opacity: 0.65, duration: desktop ? 0.65 : 0.42 },
            at: desktop ? 0.15 : 0.06,
          });
        }
        reveal(pressLead, pressLead, entrances);
      }

      const pressGrid = find(".press-grid");
      if (pressGrid) {
        const features = children(".press-grid > .press-feature");
        reveal(pressGrid, pressGrid, features.map((element, index) => ({
          element,
          from: desktop
            ? {
                x: index % 2 ? 14 : -14,
                y: 16,
                clipPath: "inset(0% 9% 0% 9%)",
                opacity: 0.65,
              }
            : { y: 13, opacity: 0.62, duration: 0.39 },
          to: desktop
            ? {
                x: 0,
                y: 0,
                clipPath: "inset(0% 0% 0% 0%)",
                opacity: 1,
                duration: 0.61,
              }
            : undefined,
          at: index * (desktop ? 0.09 : 0.05),
        })));
      }

      const contactCopy = find(".contact-grid > :nth-child(2)");
      if (contactCopy) {
        reveal(contactCopy, contactCopy, [
          {
            element: contactCopy,
            from: desktop
              ? { y: 34, z: -125, rotationX: 6, opacity: 0.62, duration: 0.79 }
              : { y: 17, opacity: 0.66, duration: 0.44 },
          },
        ]);
      }

      root.addEventListener(
        "focusin",
        (event) => {
          if (!(event.target instanceof Node)) return;
          for (const [region, timeline] of active) {
            if (region.contains(event.target)) timeline.progress(1);
          }
        },
        { signal: controller.signal },
      );

      return () => {
        controller.abort();
        for (const trigger of triggers) trigger.kill();
        for (const timeline of active.values()) timeline.revert();
        active.clear();
        delete root.dataset.cinematicReveals;
      };
    },
    root,
  );

  return () => media.revert();
}
