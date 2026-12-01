"use client";

import { useRef, useState } from "react";
import { Media } from "@/components/media";

// Slot widths as a share of the viewport, used to build `sizes` (scaled by zoom).
// Gallery column: 7/12 at lg, 8/12 at xl; the first image spans it, the rest are halves.
const SLOTS = {
  main: { xl: 66, lg: 58, base: 100 },
  half: { xl: 33, lg: 29, base: 100 },
};

function sizesFor(slot, zoom = 1) {
  const vw = (n) => `${Math.round(n * zoom)}vw`;
  return `(min-width: 1280px) ${vw(slot.xl)}, (min-width: 1024px) ${vw(slot.lg)}, ${vw(slot.base)}`;
}

/**
 * Below 1024px: an edge-to-edge swipe carousel with a position indicator.
 * From 1024px: a large first image, then the rest two-up, all visible at once.
 */
export function ProductGallery({ images, name }) {
  const rail = useRef(null);
  const [index, setIndex] = useState(0);

  function onScroll() {
    const el = rail.current;
    if (el && el.clientWidth) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  }

  function show(i) {
    const el = rail.current;
    el?.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  }

  return (
    <div>
      <ul
        ref={rail}
        onScroll={onScroll}
        aria-label={`${name} images`}
        className="bleed no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-grid lg:overflow-visible"
      >
        {images.map((img, i) => (
          <li key={i} className="w-full shrink-0 snap-start lg:first:col-span-2">
            <Media
              src={img.src}
              alt={img.alt}
              label={`${name} ${i + 1}`}
              position={img.position}
              zoom={img.zoom}
              origin={img.origin}
              preload={i === 0}
              sizes={sizesFor(i === 0 ? SLOTS.main : SLOTS.half, img.zoom)}
              className="aspect-portrait"
            />
          </li>
        ))}
      </ul>

      {images.length > 1 && (
        <div className="mt-4 flex items-center justify-between lg:hidden">
          <div className="flex gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => show(i)}
                aria-label={`Show image ${i + 1} of ${images.length}`}
                aria-current={i === index ? "true" : undefined}
                className="flex h-6 items-center"
              >
                <span className={`block h-px w-8 transition-colors ${i === index ? "bg-ink" : "bg-line"}`} />
              </button>
            ))}
          </div>
          <p className="type-caption text-ink-muted" aria-live="polite">
            {index + 1} / {images.length}
          </p>
        </div>
      )}
    </div>
  );
}
