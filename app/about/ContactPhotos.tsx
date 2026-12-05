"use client";

import { useEffect, useRef, useState } from "react";
import photos from "./contact-photos.json";
import "./contact-photos.css";

export default function ContactPhotos() {
  const backdrop = useRef<HTMLDivElement>(null);
  const secondPhoto = useRef<HTMLImageElement>(null);
  const [alternate, setAlternate] = useState(false);

  useEffect(() => {
    const element = backdrop.current;
    const next = secondPhoto.current;
    if (!element || !next || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let timer = 0;
    let visible = false;
    let loaded = false;
    let finished = false;
    let disposed = false;

    const update = () => {
      window.clearTimeout(timer);
      if (
        disposed || finished || !loaded || !visible || !motion.matches ||
        document.visibilityState !== "visible"
      ) return;

      // One short crossfade avoids an indefinitely moving background.
      timer = window.setTimeout(() => {
        finished = true;
        setAlternate(true);
      }, 3500);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);

    void next.decode()
      .then(() => {
        loaded = true;
        update();
      })
      .catch(() => {
        // Leave the first image visible if the alternate image cannot load.
      });

    return () => {
      disposed = true;
      window.clearTimeout(timer);
      observer.disconnect();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div className="contact-photo-backdrop" ref={backdrop} aria-hidden="true">
      {photos.map((photo, index) => (
        <img
          key={photo.file}
          ref={index === 1 ? secondPhoto : null}
          src={photo.file}
          srcSet={photo.renditions
            .map(({ file, width }) => `${file} ${width}w`)
            .join(", ")}
          sizes="(max-width: 680px) 100vw, (max-width: 1326px) 49vw, 650px"
          alt=""
          width={photo.width}
          height={photo.height}
          loading="lazy"
          decoding="async"
          data-active={index === Number(alternate)}
          style={{ objectPosition: photo.position }}
        />
      ))}
    </div>
  );
}
