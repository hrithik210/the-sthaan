"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { CaretLeft, CaretRight, X } from "@phosphor-icons/react";
import Reveal from "@/components/Reveal";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { CURATED, WINTER, SUMMER, THE_STAY, WATERFALL } from "@/lib/photos";

// Featured-mosaic spans, one per CURATED photo. Two feature tiles (0, 7) span 2x2 from
// `sm` up; mobile (2 cols) stays uniform. grid-flow-dense backfills the gaps.
const SPANS = [
  "sm:col-span-2 sm:row-span-2",
  "",
  "",
  "",
  "",
  "",
  "",
  "sm:col-span-2 sm:row-span-2",
  "",
  "",
  "",
  "",
];

const ROWS = [
  { label: "Winter", photos: WINTER },
  { label: "Summer", photos: SUMMER },
  { label: "The Stay", photos: THE_STAY },
];

type Lightbox = { photos: string[]; index: number };

export default function Gallery() {
  const [expanded, setExpanded] = useState(false);
  const [lightbox, setLightbox] = useState<Lightbox | null>(null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();
  const isOpen = lightbox !== null;

  const closeLightbox = useCallback(() => setLightbox(null), []);
  const go = useCallback(
    (dir: number) =>
      setLightbox((l) => (l ? { ...l, index: (l.index + dir + l.photos.length) % l.photos.length } : l)),
    [],
  );

  // Reset the per-photo loading flag whenever the shown photo changes.
  useEffect(() => {
    setImgLoaded(false);
  }, [lightbox?.index, lightbox?.photos]);

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";
    document.body.classList.add("lightbox-open");
    closeButtonRef.current?.focus();

    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    }
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("lightbox-open");
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, go, closeLightbox]);

  function onTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }
  function onTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    touchStartX.current = null;
  }

  return (
    <section id="gallery" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
      <h2 className="max-w-xl font-display text-3xl text-ink md:text-4xl">
        A Closer Look
      </h2>

      {!expanded && (
        <div className="mt-12 grid grid-cols-2 gap-3 [grid-auto-flow:dense] auto-rows-[8.5rem] sm:grid-cols-3 sm:gap-4 sm:auto-rows-[10rem] lg:grid-cols-4 lg:auto-rows-[12rem]">
          {CURATED.map((src, i) => (
            <Reveal key={src} delay={(i % 8) * 0.05} className={SPANS[i % SPANS.length]}>
              <button
                type="button"
                onClick={() => setLightbox({ photos: CURATED, index: i })}
                aria-label={`Open photo ${i + 1} of ${CURATED.length}`}
                className="relative block h-full w-full overflow-hidden rounded-2xl"
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </button>
            </Reveal>
          ))}
        </div>
      )}

      {expanded && (
        <div className="mt-12 flex flex-col gap-12">
          <Reveal>
            <h3 className="font-display text-xl text-ink">The Waterfall</h3>
            <p className="mt-1 text-sm text-muted">3 minutes from the property.</p>
            <div className="mt-4 grid max-w-xl grid-cols-2 gap-3">
              {WATERFALL.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setLightbox({ photos: WATERFALL, index: i })}
                  aria-label={`Open waterfall photo ${i + 1} of ${WATERFALL.length}`}
                  className="relative block aspect-[4/3] w-full overflow-hidden rounded-2xl"
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 25vw, 50vw"
                    className="object-cover transition-transform duration-300 hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </Reveal>

          {ROWS.map((row) => (
            <Reveal key={row.label}>
              <h3 className="font-display text-xl text-ink">{row.label}</h3>
              <div className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2">
                {row.photos.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setLightbox({ photos: row.photos, index: i })}
                    aria-label={`Open ${row.label} photo ${i + 1} of ${row.photos.length}`}
                    className="relative block aspect-[4/3] w-56 shrink-0 snap-start overflow-hidden rounded-2xl sm:w-64"
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="256px"
                      className="object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </button>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      )}

      {!expanded && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="rounded-full border border-hairline px-6 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ochre-strong hover:bg-ochre/10"
          >
            View all photos
          </button>
        </div>
      )}

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            initial={reduceMotion ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/90 p-4"
            onClick={closeLightbox}
          >
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close photo viewer"
              onClick={(e) => {
                e.stopPropagation();
                closeLightbox();
              }}
              className="absolute right-4 top-4 text-cream/80 transition-colors hover:text-cream"
            >
              <X size={28} />
            </button>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              className="absolute left-2 text-cream/80 transition-colors hover:text-cream md:left-6"
            >
              <CaretLeft size={32} />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              className="absolute right-2 text-cream/80 transition-colors hover:text-cream md:right-6"
            >
              <CaretRight size={32} />
            </button>
            <div
              className="relative h-[80vh] w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              {!imgLoaded && (
                <span className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 animate-spin rounded-full border-2 border-cream/30 border-t-cream" />
              )}
              <Image
                key={lightbox.photos[lightbox.index]}
                src={lightbox.photos[lightbox.index]}
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 1024px, 100vw"
                onLoad={() => setImgLoaded(true)}
                className={`object-contain transition-opacity duration-300 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
              />
              {/* Preload the neighbours so prev/next swaps are instant. */}
              {[-1, 1].map((d) => {
                const n = (lightbox.index + d + lightbox.photos.length) % lightbox.photos.length;
                return (
                  <Image
                    key={`preload-${lightbox.photos[n]}`}
                    src={lightbox.photos[n]}
                    alt=""
                    fill
                    aria-hidden
                    sizes="(min-width: 1024px) 1024px, 100vw"
                    className="pointer-events-none object-contain opacity-0"
                  />
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
