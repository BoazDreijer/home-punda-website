"use client";
import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";

/**
 * Accessible image-comparison slider — no external dependency.
 *
 * Drag the vertical handle (mouse / touch) or use the arrow keys when the
 * handle is focused. The "before" image fills the box; the "after" image is
 * clipped to the right of the handle.
 */
export function ComparisonSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  beforeLabel,
  afterLabel,
  aspectClassName = "aspect-[4/3]",
  initial = 50
}: {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel: string;
  afterLabel: string;
  aspectClassName?: string;
  /** Initial position of the handle, 0–100. */
  initial?: number;
}) {
  const [pct, setPct] = useState(initial);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const titleId = useId();

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, x / rect.width));
    setPct(ratio * 100);
  }, []);

  // Global pointer listeners so dragging continues even if the pointer
  // leaves the slider.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!dragging.current) return;
      e.preventDefault();
      updateFromClientX(e.clientX);
    };
    const onUp = () => {
      dragging.current = false;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [updateFromClientX]);

  return (
    <figure aria-labelledby={titleId} className="m-0">
      <span id={titleId} className="sr-only">
        Image comparison between {beforeLabel} and {afterLabel}. Use the slider handle to reveal more of either layout.
      </span>
      <div
        ref={containerRef}
        className={`relative w-full ${aspectClassName} rounded-2xl overflow-hidden border border-ink/10 bg-cream select-none touch-none`}
        onPointerDown={(e) => {
          dragging.current = true;
          updateFromClientX(e.clientX);
        }}
      >
        {/* BEFORE — fills the box */}
        <Image
          src={beforeSrc}
          alt={beforeAlt}
          fill
          sizes="100vw"
          className="object-contain p-6 md:p-10 pointer-events-none"
          priority={false}
        />

        {/* AFTER — clipped to the right of the handle */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 0 0 ${pct}%)` }}
          aria-hidden="true"
        >
          <Image
            src={afterSrc}
            alt=""
            fill
            sizes="100vw"
            className="object-contain p-6 md:p-10 pointer-events-none bg-cream"
          />
        </div>

        {/* Corner labels */}
        <span className="absolute top-3 left-3 eyebrow bg-cream/90 backdrop-blur px-2 py-1 rounded">
          {beforeLabel}
        </span>
        <span className="absolute top-3 right-3 eyebrow bg-cream/90 backdrop-blur px-2 py-1 rounded">
          {afterLabel}
        </span>

        {/* Vertical handle line */}
        <div
          className="absolute top-0 bottom-0 w-px bg-forestDeep pointer-events-none"
          style={{ left: `${pct}%` }}
          aria-hidden="true"
        />

        {/* Draggable knob */}
        <button
          type="button"
          role="slider"
          aria-label={`Drag to compare ${beforeLabel} and ${afterLabel}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pct)}
          tabIndex={0}
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-10 w-10 rounded-full bg-forestDeep text-cream flex items-center justify-center shadow-soft cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forestDeep"
          style={{ left: `${pct}%` }}
          onKeyDown={(e) => {
            const step = e.shiftKey ? 10 : 2;
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              setPct((p) => Math.max(0, p - step));
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              setPct((p) => Math.min(100, p + step));
            } else if (e.key === "Home") {
              e.preventDefault();
              setPct(0);
            } else if (e.key === "End") {
              e.preventDefault();
              setPct(100);
            }
          }}
          onPointerDown={(e) => {
            // Take over from the container — the knob itself starts the drag.
            e.stopPropagation();
            dragging.current = true;
          }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path
              d="M5 4 L1 9 L5 14 M13 4 L17 9 L13 14"
              stroke="currentColor"
              strokeWidth="1.6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </figure>
  );
}
