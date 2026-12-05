import { gsap } from "gsap";

const maximumRows = 4;

export function setupCinematicArchive(root: HTMLElement): () => void {
  const archive = root.querySelector<HTMLElement>("#archive");
  if (!archive) return () => {};

  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  const capture = { ...options, capture: true };
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const compact = window.matchMedia("(max-width: 760px)");
  const index = archive.querySelector<HTMLElement>(".archive-index");
  const activeCategory = () =>
    archive.querySelector<HTMLElement>('[data-filter][aria-current="true"]')
      ?.dataset.filter;
  let frame = 0;
  let tween: gsap.core.Tween | undefined;

  function stopAssembly() {
    cancelAnimationFrame(frame);
    frame = 0;
    tween?.revert();
    tween = undefined;
  }

  function queueAssembly(group: HTMLDetailsElement, category?: string) {
    stopAssembly();
    if (reducedMotion.matches) return;

    frame = requestAnimationFrame(() => {
      frame = 0;
      if (reducedMotion.matches || !group.open || group.hidden) return;
      if (category && activeCategory() !== category) return;

      const viewportBottom = window.innerHeight;
      const viewportTop = compact.matches
        ? Math.max(0, index?.getBoundingClientRect().bottom ?? 0)
        : 0;
      const rows: HTMLElement[] = [];
      for (const row of group.querySelectorAll<HTMLElement>(
        "[data-index-row]:not([hidden])",
      )) {
        const { top, bottom } = row.getBoundingClientRect();
        if (top >= viewportBottom) break;
        if (Math.min(bottom, viewportBottom) - Math.max(top, viewportTop) < 12) {
          continue;
        }
        rows.push(row);
        if (rows.length === maximumRows) break;
      }
      if (!rows.length) return;

      tween = gsap.fromTo(
        rows,
        { y: compact.matches ? 8 : 15, opacity: 0.76 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.035,
          duration: 0.3,
          ease: "power2.out",
          clearProps: "transform,opacity",
          onComplete: () => {
            tween = undefined;
          },
        },
      );
    });
  }

  const onClick = (event: MouseEvent) => {
    if (
      !event.isTrusted ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey ||
      !(event.target instanceof Element)
    ) {
      return;
    }

    const summary = event.target.closest("summary");
    const disclosure = summary?.parentElement;
    if (
      disclosure instanceof HTMLDetailsElement &&
      disclosure.hasAttribute("data-group") &&
      archive.contains(disclosure)
    ) {
      if (disclosure.open) stopAssembly();
      else queueAssembly(disclosure);
      return;
    }

    if (event.target.closest("[data-reset]")) {
      stopAssembly();
      return;
    }

    const link = event.target.closest<HTMLAnchorElement>(
      "a[data-filter], a[data-category-jump]",
    );
    if (!link) return;

    const selected = link.dataset.filter ?? link.dataset.categoryJump;
    if (!selected || selected === activeCategory()) return;

    const group = document.getElementById(link.hash.slice(1));
    if (group instanceof HTMLDetailsElement && archive.contains(group)) {
      queueAssembly(group, selected);
    } else {
      stopAssembly();
    }
  };

  root.addEventListener("click", onClick, capture);
  archive.addEventListener("input", stopAssembly, capture);
  archive.addEventListener(
    "focusin",
    (event) => {
      if (
        event.target instanceof Element &&
        event.target.closest("[data-index-row]")
      ) {
        stopAssembly();
      }
    },
    options,
  );
  window.addEventListener("hashchange", stopAssembly, options);
  window.addEventListener("popstate", stopAssembly, options);
  reducedMotion.addEventListener("change", stopAssembly, options);

  return () => {
    listeners.abort();
    stopAssembly();
  };
}
