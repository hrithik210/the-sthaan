"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { CaretLeft, CaretRight, X } from "@phosphor-icons/react";
import Reveal from "@/components/Reveal";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { CURATED, WINTER, SUMMER, THE_STAY, WATERFALL } from "@/lib/photos";

const RATIOS = ["aspect-[4/3]", "aspect-square", "aspect-[3/4]", "aspect-[4/3]"];

const ROWS = [
  { label: "Winter", photos: WINTER },
  { label: "Summer", photos: SUMMER },
  { label: "The Stay", photos: THE_STAY },
];

type Lightbox = { photos: string[]; index: number };

export default function Gallery() {
  const [expanded, setExpanded] = useState(false);
  const [lightbox, setLightbox] = useState<Lightbox | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (lightbox === null) return;

    document.body.style.overflow = "hidden";
    document.body.classList.add("lightbox-open");
    closeButtonRef.current?.focus();

    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setLightbox(null);
      else if (e.key === "ArrowRight")
        setLightbox((l) => (l ? { ...l, index: (l.index + 1) % l.photos.length } : l));
      else if (e.key === "ArrowLeft")
        setLightbox((l) => (l ? { ...l, index: (l.index - 1 + l.photos.length) % l.photos.length } : l));
    }
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("lightbox-open");
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightbox]);

  return (
    <section id="gallery" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
      <h2 className="max-w-xl font-display text-3xl text-ink md:text-4xl">
        A Closer Look
      </h2>

      {!expanded && (
        <div className="mt-12 columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4">
          {CURATED.map((src, i) => (
            <Reveal key={src} delay={(i % 8) * 0.05} className="mb-3 break-inside-avoid sm:mb-4">
              <button
                type="button"
                onClick={() => setLightbox({ photos: CURATED, index: i })}
                aria-label={`Open photo ${i + 1} of ${CURATED.length}`}
                className={`relative block w-full overflow-hidden rounded-2xl ${RATIOS[i % RATIOS.length]}`}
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
            onClick={() => setLightbox(null)}
          >
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close photo viewer"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox(null);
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
                setLightbox((l) => (l ? { ...l, index: (l.index - 1 + l.photos.length) % l.photos.length } : l));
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
                setLightbox((l) => (l ? { ...l, index: (l.index + 1) % l.photos.length } : l));
              }}
              className="absolute right-2 text-cream/80 transition-colors hover:text-cream md:right-6"
            >
              <CaretRight size={32} />
            </button>
            <div
              className="relative h-[80vh] w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              {lightbox !== null && (
                <Image
                  src={lightbox.photos[lightbox.index]}
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
