"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./portfolio.module.css";

export function ProjectRail({ children }: { children: ReactNode }) {
  const viewport = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ previous: false, next: true });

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
    <div>
      <div className={styles.railControls}>
        <button type="button" disabled={!edges.previous} onClick={() => move(-1)} aria-label="Previous project" aria-controls="project-rail">
          Previous
        </button>
        <button type="button" disabled={!edges.next} onClick={() => move(1)} aria-label="Next project" aria-controls="project-rail">
          Next
        </button>
      </div>
      <ul
        className={styles.projectRail}
        id="project-rail"
        ref={viewport}
        tabIndex={0}
        aria-label="Teaching tools and side projects"
      >
        {children}
      </ul>
    </div>
  );
}
