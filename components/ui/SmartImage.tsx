"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { img } from "@/lib/content";

type SmartImageProps = {
  /** Unsplash photo id (the part after `photo-`) — used as a placeholder */
  photo?: string;
  /** Preferred image source, e.g. a local file in /public (`/images/mel.jpg`) */
  src?: string;
  alt: string;
  width?: number;
  quality?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/**
 * Image with a built-in warm champagne gradient placeholder.
 *
 * Source priority: `src` (local brand photo) → `photo` (Unsplash placeholder)
 * → gradient. The image fades in once loaded; if a source fails it silently
 * falls through to the next, so the layout always reads as intentional.
 */
export default function SmartImage({
  photo,
  src,
  alt,
  width = 1200,
  quality = 80,
  className = "",
  sizes = "100vw",
  priority = false,
}: SmartImageProps) {
  const sources = useMemo(() => {
    const list: string[] = [];
    if (src) list.push(src);
    if (photo) list.push(img(photo, width, quality));
    return list;
  }, [src, photo, width, quality]);

  const [idx, setIdx] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const current = sources[idx];
  const exhausted = idx >= sources.length;

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-champagne via-beige to-sand">
      {!exhausted && current && (
        <Image
          key={current}
          src={current}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          unoptimized={current.startsWith("/")}
          onLoad={() => setLoaded(true)}
          onError={() => {
            setLoaded(false);
            setIdx((i) => i + 1);
          }}
          className={`object-cover transition-opacity duration-1000 ease-soft ${
            loaded ? "opacity-100" : "opacity-0"
          } ${className}`}
        />
      )}
      {/* subtle vignette to unify imagery with the palette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/10 via-transparent to-transparent" />
    </div>
  );
}
