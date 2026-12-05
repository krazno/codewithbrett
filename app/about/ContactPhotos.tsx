"use client";

import { useEffect, useRef, useState } from "react";
import manifest from "./contact-photos.json";
import "./contact-photos.css";

type ContactPhoto = {
  file: string;
  alt: string;
  width: number;
  height: number;
  position?: string;
  renditions?: { file: string; width: number }[];
};

const photos: readonly ContactPhoto[] = manifest;
const rotationDelay = 8000;
const crossfadeRetention = 720;

export default function ContactPhotos() {
  const backdrop = useRef<HTMLDivElement>(null);
  const nextPhoto = useRef<HTMLImageElement>(null);
  const [{ active, outgoing }, setDisplayed] = useState<{
    active: number;
    outgoing: number | null;
  }>({ active: 0, outgoing: null });
  const [rotating, setRotating] = useState(false);
  const next = (active + 1) % photos.length;

  useEffect(() => {
    const contact = backdrop.current?.closest<HTMLElement>(".contact");
    if (photos.length < 2 || !contact || !("IntersectionObserver" in window)) {
      return;
    }

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let hovered = false;
    let focused = contact.contains(document.activeElement);
    const updateRotation = () => {
      setRotating(
        inView && !motion.matches && !hovered && !focused &&
          document.visibilityState === "visible",
      );
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateRotation();
    });
    observer.observe(contact);
    const enter = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      hovered = true;
      updateRotation();
    };
    const leave = () => {
      hovered = false;
      updateRotation();
    };
    const focus = () => {
      focused = true;
      updateRotation();
    };
    const blur = (event: FocusEvent) => {
      focused = event.relatedTarget instanceof Node && contact.contains(event.relatedTarget);
      updateRotation();
    };

    motion.addEventListener("change", updateRotation);
    document.addEventListener("visibilitychange", updateRotation);
    contact.addEventListener("pointerenter", enter);
    contact.addEventListener("pointerleave", leave);
    contact.addEventListener("focusin", focus);
    contact.addEventListener("focusout", blur);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", updateRotation);
      document.removeEventListener("visibilitychange", updateRotation);
      contact.removeEventListener("pointerenter", enter);
      contact.removeEventListener("pointerleave", leave);
      contact.removeEventListener("focusin", focus);
      contact.removeEventListener("focusout", blur);
    };
  }, []);

  useEffect(() => {
    if (!rotating) return;
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      const image = nextPhoto.current;
      if (!image) return;
      try {
        await image.decode();
        if (!cancelled) setDisplayed({ active: next, outgoing: active });
      } catch {
        // Keep the current photograph visible if its replacement cannot load.
      }
    }, rotationDelay);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [active, next, rotating]);

  useEffect(() => {
    if (outgoing === null) return;
    const timer = window.setTimeout(() => {
      setDisplayed((current) => ({ ...current, outgoing: null }));
    }, crossfadeRetention);
    return () => window.clearTimeout(timer);
  }, [outgoing]);

  if (!photos.length) return null;

  const mountedPhotos = new Set([active]);
  if (outgoing !== null) mountedPhotos.add(outgoing);
  if (rotating) mountedPhotos.add(next);

  return (
    <div className="contact-photo-backdrop" ref={backdrop} aria-hidden="true">
      {[...mountedPhotos].map((index) => {
        const photo = photos[index];
        const compact = photo.width < 1.12 * photo.height;
        return (
          <img
            key={photo.file}
            ref={index === next ? nextPhoto : null}
            src={photo.file}
            srcSet={photo.renditions
              ?.map(({ file, width }) => `${file} ${width}w`)
              .join(", ")}
            sizes={
              compact
                ? "(max-width: 680px) 100vw, (max-width: 1326px) 49vw, 650px"
                : "(max-width: 680px) 100vw, 76vw"
            }
            alt=""
            width={photo.width}
            height={photo.height}
            loading={rotating ? "eager" : "lazy"}
            decoding="async"
            data-active={index === active}
            data-compact={compact}
            style={{ objectPosition: photo.position }}
          />
        );
      })}
    </div>
  );
}
