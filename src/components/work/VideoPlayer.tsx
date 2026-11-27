"use client";

import { useEffect, useRef } from "react";
import type { MediaItem } from "@/content/work/types";

/**
 * Muted, looping demonstration clip with native controls and a poster frame.
 * Loads nothing until it nears the viewport; plays only in view, and never
 * autoplays for visitors who prefer reduced motion.
 */
export function VideoPlayer({ item, className }: { item: MediaItem; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          if (el.preload === "none") el.preload = "metadata";
          if (!reduce) el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const poster = item.poster ? (typeof item.poster === "string" ? item.poster : item.poster.src) : undefined;
  const src = typeof item.src === "string" ? item.src : item.src.src;
  const aspect = item.width && item.height ? item.width / item.height : 16 / 9;

  return (
    <video
      ref={ref}
      className={className}
      style={{ aspectRatio: aspect }}
      src={src}
      poster={poster}
      aria-label={item.alt}
      muted
      loop
      playsInline
      controls
      preload="none"
    />
  );
}
