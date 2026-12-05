"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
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
const hasMultiplePhotos = photos.length > 1;
const rotationDelay = 8000;
const crossfadeRetention = 720;

function photoAtOffset(index: number, offset: number) {
  return (index + offset + photos.length) % photos.length;
}

export default function ContactPhotos() {
  const backdrop = useRef<HTMLDivElement>(null);
  const incomingPhoto = useRef<HTMLImageElement>(null);
  const [{ active, outgoing }, setDisplayed] = useState<{
    active: number;
    outgoing: number | null;
  }>({ active: 0, outgoing: null });
  const [request, setRequest] = useState({ index: 0, manual: false });
  const [playing, setPlaying] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const waiting = request.index !== active;

  useEffect(() => {
    const contact = backdrop.current?.closest<HTMLElement>(".contact");
    if (!hasMultiplePhotos || !contact) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!motion.matches);
    const pauseForReducedMotion = () => {
      if (motion.matches) setPlaying(false);
    };

    let inViewport = !("IntersectionObserver" in window);
    const updateVisibility = () => {
      setVisible(inViewport && document.visibilityState === "visible");
    };
    const observer = inViewport
      ? null
      : new IntersectionObserver(([entry]) => {
          inViewport = entry.isIntersecting;
          updateVisibility();
        });
    observer?.observe(contact);
    updateVisibility();

    const enter = (event: PointerEvent) => {
      if (event.pointerType === "mouse") setHovered(true);
    };
    const leave = () => setHovered(false);

    motion.addEventListener("change", pauseForReducedMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    contact.addEventListener("pointerenter", enter);
    contact.addEventListener("pointerleave", leave);
    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", pauseForReducedMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
      contact.removeEventListener("pointerenter", enter);
      contact.removeEventListener("pointerleave", leave);
    };
  }, []);

  useEffect(() => {
    if (!playing || !visible || hovered || waiting) return;
    const timer = window.setTimeout(() => {
      setRequest({ index: photoAtOffset(active, 1), manual: false });
    }, rotationDelay);
    return () => window.clearTimeout(timer);
  }, [active, hovered, playing, visible, waiting]);

  useEffect(() => {
    const image = incomingPhoto.current;
    if (!waiting || !image) return;

    let cancelled = false;
    image.decode().then(
      () => {
        if (cancelled) return;
        setDisplayed({ active: request.index, outgoing: active });
        if (request.manual) {
          setAnnouncement(
            `Photo ${request.index + 1} of ${photos.length}. ${photos[request.index].alt}`,
          );
        }
      },
      () => {
        if (cancelled) return;
        setPlaying(false);
        setRequest({ index: active, manual: false });
        setAnnouncement("This photo could not be loaded.");
      },
    );
    return () => {
      cancelled = true;
    };
  }, [active, request, waiting]);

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
  if (waiting) mountedPhotos.add(request.index);
  else if (visible && hasMultiplePhotos) mountedPhotos.add(photoAtOffset(active, 1));

  function selectPhoto(offset: number) {
    setPlaying(false);
    setRequest(({ index }) => ({ index: photoAtOffset(index, offset), manual: true }));
  }

  return (
    <>
      <div className="contact-photo-backdrop" ref={backdrop} aria-hidden="true">
        {[...mountedPhotos].map((index) => {
          const photo = photos[index];
          const portrait = photo.width <= photo.height;
          return (
            <img
              key={photo.file}
              ref={waiting && request.index === index ? incomingPhoto : null}
              src={photo.file}
              srcSet={photo.renditions
                ?.map(({ file, width }) => `${file} ${width}w`)
                .join(", ")}
              sizes={
                portrait
                  ? "(max-width: 680px) 100vw, (max-width: 1326px) 49vw, 650px"
                  : "(max-width: 680px) 100vw, 76vw"
              }
              alt=""
              width={photo.width}
              height={photo.height}
              loading={visible || waiting ? "eager" : "lazy"}
              decoding="async"
              data-active={index === active}
              data-portrait={portrait}
              style={{ objectPosition: photo.position }}
            />
          );
        })}
      </div>
      {hasMultiplePhotos && playing !== null ? (
        <div
          className="inner contact-photo-controls"
          role="group"
          aria-label="Contact photo slideshow"
          onFocus={(event) => {
            if (
              !event.currentTarget.contains(event.relatedTarget) &&
              event.target.matches(":focus-visible")
            ) {
              setPlaying(false);
            }
          }}
        >
          <button
            type="button"
            aria-label={playing ? "Pause photo slideshow" : "Play photo slideshow"}
            onClick={() => setPlaying(!playing)}
          >
            {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
          </button>
          <button type="button" aria-label="Previous photo" onClick={() => selectPhoto(-1)}>
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <span className="contact-photo-count" aria-hidden="true">
            {active + 1} / {photos.length}
          </span>
          <button type="button" aria-label="Next photo" onClick={() => selectPhoto(1)}>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
          <span className="contact-photo-announcement" role="status">
            {announcement}
          </span>
        </div>
      ) : null}
    </>
  );
}
