"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Scroll reveal for elements marked `data-reveal`.
 * Everything is visible by default. Only elements still below the fold when
 * the page mounts are marked pending, then revealed as they enter. If this
 * script never runs, nothing is hidden.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)"));
    const fold = window.innerHeight * 0.92;
    const pending = els.filter((el) => el.getBoundingClientRect().top > fold);
    pending.forEach((el) => el.classList.add("is-pending"));

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.classList.remove("is-pending");
          el.classList.add("is-revealed");
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    pending.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      // Leave nothing hidden if the page changes mid-reveal.
      pending.forEach((el) => el.classList.remove("is-pending"));
    };
  }, [pathname]);

  return null;
}
