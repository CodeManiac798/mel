"use client";

import { useCallback, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import SmartImage from "@/components/ui/SmartImage";

type BeforeAfterProps = {
  before: string;
  after: string;
  alt: string;
};

/**
 * Draggable before/after reveal using clip-path so both images stay
 * perfectly aligned at any size. Works with mouse, touch and keyboard.
 */
export default function BeforeAfter({ before, after, alt }: BeforeAfterProps) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  return (
    <div
      ref={containerRef}
      className="group relative aspect-[4/5] w-full cursor-ew-resize select-none overflow-hidden rounded-[2px]"
      onMouseDown={(e) => {
        dragging.current = true;
        updateFromClientX(e.clientX);
      }}
      onMouseMove={(e) => dragging.current && updateFromClientX(e.clientX)}
      onMouseUp={() => (dragging.current = false)}
      onMouseLeave={() => (dragging.current = false)}
      onTouchStart={(e) => updateFromClientX(e.touches[0].clientX)}
      onTouchMove={(e) => updateFromClientX(e.touches[0].clientX)}
    >
      {/* After — base layer */}
      <div className="absolute inset-0">
        <SmartImage
          photo={after}
          alt={`${alt} — after`}
          width={900}
          sizes="(max-width:1024px) 100vw, 33vw"
        />
      </div>
      <span className="absolute right-4 top-4 z-10 rounded-full bg-charcoal/80 px-3 py-1 text-[0.6rem] uppercase tracking-luxe text-ivory">
        After
      </span>

      {/* Before — clipped overlay */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <SmartImage
          photo={before}
          alt={`${alt} — before`}
          width={900}
          sizes="(max-width:1024px) 100vw, 33vw"
        />
      </div>
      <span className="absolute left-4 top-4 z-10 rounded-full bg-ivory/85 px-3 py-1 text-[0.6rem] uppercase tracking-luxe text-charcoal">
        Before
      </span>

      {/* Handle */}
      <div
        className="absolute inset-y-0 z-20 w-px bg-ivory/90 shadow-[0_0_12px_rgba(0,0,0,0.25)]"
        style={{ left: `${pos}%` }}
      >
        <button
          aria-label="Drag to compare before and after"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 4));
            if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 4));
          }}
          className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ivory text-charcoal shadow-lg ring-1 ring-charcoal/10 transition-transform duration-300 hover:scale-105"
        >
          <MoveHorizontal className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
