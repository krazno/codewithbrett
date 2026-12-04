"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./portfolio.module.css";

export function ProjectRail({
  children,
  kind = "projects",
}: {
  children: ReactNode;
  kind?: "guides" | "projects";
}) {
  const railId = `${kind}-rail`;
  const item = kind === "guides" ? "guide" : "project";
  const viewport = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ previous: false, next: false });
  const scrollable = edges.previous || edges.next;

  useEffect(() => {
    const rail = viewport.current;
    if (!rail) return;

    const updateEdges = () => {
      const previous = rail.scrollLeft > 2;
      const next = rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 2;
      setEdges((current) =>
        current.previous === previous && current.next === next
          ? current
          : { previous, next },
      );
    };

    const resize = new ResizeObserver(updateEdges);
    resize.observe(rail);
    rail.addEventListener("scroll", updateEdges, { passive: true });
    updateEdges();

    return () => {
      resize.disconnect();
      rail.removeEventListener("scroll", updateEdges);
    };
  }, []);

  function move(direction: -1 | 1) {
    const rail = viewport.current;
    const first = rail?.children[0];
    const second = rail?.children[1];
    if (!rail || !first || !second) return;

    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    const current = rail.scrollLeft / step;
    const target = direction === 1
      ? Math.floor(current + 0.005) + 1
      : Math.ceil(current - 0.005) - 1;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollTo({ left: step * target, behavior: reduceMotion ? "auto" : "smooth" });
  }

  return (
    <div data-rail={kind} data-scrollable={scrollable}>
      <div className={styles.railControls}>
        <button
          type="button"
          aria-disabled={!edges.previous}
          onClick={() => edges.previous && move(-1)}
          aria-label={`Previous ${item}`}
          aria-controls={railId}
        >
          <span aria-hidden="true">←</span> Previous
        </button>
        <button
          type="button"
          aria-disabled={!edges.next}
          onClick={() => edges.next && move(1)}
          aria-label={`Next ${item}`}
          aria-controls={railId}
        >
          Next <span aria-hidden="true">→</span>
        </button>
      </div>
      <ul
        className={styles.projectRail}
        id={railId}
        ref={viewport}
        tabIndex={scrollable ? 0 : undefined}
        aria-label={kind === "guides" ? "New England guides" : "Classroom projects"}
      >
        {children}
      </ul>
    </div>
  );
}
