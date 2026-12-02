"use client";
/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import type { GalleryPhoto } from "@/lib/wedding";

const AUTOPLAY_MS = 5500;
const SWIPE_DISTANCE = 60;

type Props = {
  photos: GalleryPhoto[];
  monogram: string;
  /** Scrapbook artwork with a transparent photo window; photos show through it. */
  frameSrc: string;
};

// Scrapbook-framed carousel: arrows, dots, swipe/drag, keyboard, fade + slide transition.
// Broken or missing images fall back to a clean monogram instead of a broken icon.
export default function PhotoCarousel({ photos, monogram, frameSrc }: Props) {
  const reduceMotion = useReducedMotion();
  const total = photos.length;
  const [[index, direction], setPage] = useState<[number, number]>([0, 0]);
  const [broken, setBroken] = useState<Set<string>>(() => new Set());
  const [autoplay, setAutoplay] = useState(true);

  const go = useCallback((step: number) => setPage(([i]) => [(i + step + total) % total, step]), [total]);
  const goTo = (target: number) => setPage(([i]) => [target, target > i ? 1 : -1]);
  const stopAutoplay = () => setAutoplay(false);

  useEffect(() => {
    photos.forEach((p) => { const img = new Image(); img.src = p.src; }); // warm the cache so slides never flash empty
  }, [photos]);

  useEffect(() => {
    if (!autoplay || reduceMotion || total < 2) return;
    const id = setInterval(() => go(1), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [autoplay, reduceMotion, total, go]);

  const onDragEnd = (_: unknown, { offset }: PanInfo) => {
    if (Math.abs(offset.x) < SWIPE_DISTANCE) return;
    stopAutoplay();
    go(offset.x < 0 ? 1 : -1);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowLeft") { stopAutoplay(); go(-1); }
    if (event.key === "ArrowRight") { stopAutoplay(); go(1); }
  };

  const photo = photos[index];
  const slideShift = reduceMotion ? 0 : 36;
  const hasSlides = total > 0;
  const multiple = total > 1;

  return (
    <figure
      className="carousel"
      role="group"
      aria-roledescription="carousel"
      aria-label="Rohit and Bhavya photo gallery"
      onKeyDown={onKeyDown}
    >
      <div className="carousel__frame" tabIndex={0}>
        <div className="carousel__window">
          <div className="carousel__stage">
            {hasSlides ? (
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={photo.src}
                  className="carousel__slide"
                  custom={direction}
                  variants={{
                    enter: (d: number) => ({ opacity: 0, x: d * slideShift }),
                    center: { opacity: 1, x: 0 },
                    exit: (d: number) => ({ opacity: 0, x: d * -slideShift }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
                  drag={multiple ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.25}
                  onDragStart={stopAutoplay}
                  onDragEnd={onDragEnd}
                >
                  {broken.has(photo.src) ? (
                    <Fallback monogram={monogram} />
                  ) : (
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      draggable={false}
                      style={photo.focus ? { objectPosition: photo.focus } : undefined}
                      onError={() => setBroken((prev) => new Set(prev).add(photo.src))}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            ) : (
              <Fallback monogram={monogram} />
            )}
          </div>
        </div>

        <img className="carousel__scrapbook" src={frameSrc} alt="" aria-hidden="true" draggable={false} />

        {multiple && (
          <>
            <button type="button" className="carousel__arrow carousel__arrow--prev" onClick={() => { stopAutoplay(); go(-1); }} aria-label="Previous photo">‹</button>
            <button type="button" className="carousel__arrow carousel__arrow--next" onClick={() => { stopAutoplay(); go(1); }} aria-label="Next photo">›</button>
          </>
        )}
      </div>

      {hasSlides && (
        <figcaption className="carousel__meta" aria-live="polite">
          {photo.caption && (
            <motion.span key={photo.src} className="carousel__caption" initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              {photo.caption}
            </motion.span>
          )}
          {multiple && (
            <span className="carousel__dots">
              {photos.map((p, i) => (
                <button
                  key={p.src}
                  type="button"
                  className="carousel__dot"
                  aria-label={`Show photo ${i + 1} of ${total}`}
                  aria-current={i === index}
                  onClick={() => { stopAutoplay(); goTo(i); }}
                />
              ))}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}

function Fallback({ monogram }: { monogram: string }) {
  return (
    <div className="carousel__fallback" role="img" aria-label="Couple photo coming soon">
      <span>{monogram}</span>
      <small>Photo arriving soon</small>
    </div>
  );
}
