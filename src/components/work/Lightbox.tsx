"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { MediaItem } from "@/content/work/types";
import { Chevron, cx } from "@/components/ui";
import { setScrollLocked } from "@/components/motion/SmoothScroll";

type Open = (items: MediaItem[], index: number) => void;
const LightboxContext = createContext<Open | null>(null);

/**
 * Page-level image viewer on a native <dialog>: focus stays inside, Escape
 * closes, the page behind is inert. Arrow keys and swipes move between images;
 * focus returns to the image that opened it.
 */
export function LightboxProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const [items, setItems] = useState<MediaItem[]>([]);
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const touchX = useRef<number | null>(null);

  const open = useCallback<Open>((list, i) => {
    triggerRef.current = document.activeElement as HTMLElement | null;
    setItems(list);
    setIndex(i);
    setLoaded(false);
    const d = dialogRef.current;
    if (d && !d.open) {
      d.showModal();
      setScrollLocked(true);
    }
  }, []);

  const close = useCallback(() => dialogRef.current?.close(), []);

  const go = useCallback(
    (step: number) => {
      if (items.length < 2) return;
      setLoaded(false);
      setIndex((i) => (i + step + items.length) % items.length);
    },
    [items.length],
  );

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClose = () => {
      setScrollLocked(false);
      triggerRef.current?.focus();
    };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  const item = items[index];
  const src = item ? (item.full ?? item.src) : undefined;
  const dims =
    src && typeof src !== "string"
      ? { width: src.width, height: src.height }
      : { width: item?.width ?? 1600, height: item?.height ?? 1000 };

  return (
    <LightboxContext.Provider value={open}>
      {children}
      <dialog
        ref={dialogRef}
        aria-label="Image viewer"
        className="on-navy fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-ink/96 p-0 text-paper backdrop:bg-ink/80"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onPointerDown={(e) => (touchX.current = e.clientX)}
        onPointerUp={(e) => {
          if (touchX.current === null) return;
          const dx = e.clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
        }}
        onClick={(e) => {
          // Clicking the dark surround (not the image or controls) closes the viewer.
          if (e.target === e.currentTarget) close();
        }}
      >
        {item && src && (
          <div className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && close()}>
            <div className="flex items-center justify-between gap-4 px-4 pt-[max(1rem,env(safe-area-inset-top,0px))] pb-3 md:px-8">
              <p className="label tabular-nums text-paper/70" aria-live="polite">
                {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </p>
              <button type="button" autoFocus onClick={close} className="label flex h-11 items-center gap-3 text-paper hover:text-signal">
                Close
                <span aria-hidden="true" className="relative block size-4">
                  <i className="absolute top-1/2 left-0 h-0.5 w-full rotate-45 bg-current" />
                  <i className="absolute top-1/2 left-0 h-0.5 w-full -rotate-45 bg-current" />
                </span>
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 md:px-20" onClick={(e) => e.target === e.currentTarget && close()}>
              {!loaded && (
                <span className="absolute inset-0 m-auto size-8 animate-spin rounded-full border-2 border-paper/20 border-t-signal motion-reduce:animate-none" aria-hidden="true" />
              )}
              {/* Shown at most at its own pixel size, so small originals are never blown up and blurred. */}
              <Image
                key={index}
                src={src}
                alt={item.alt}
                width={dims.width}
                height={dims.height}
                sizes="100vw"
                quality={90}
                onLoad={() => setLoaded(true)}
                className={cx("h-auto max-h-full w-auto max-w-full object-contain transition-opacity duration-300", loaded ? "opacity-100" : "opacity-0")}
                style={{ maxWidth: `min(100%, ${dims.width}px)`, maxHeight: `min(100%, ${dims.height}px)` }}
              />
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous image"
                    className="absolute top-1/2 left-2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-paper/10 text-paper hover:bg-signal hover:text-navy md:left-6 md:flex"
                  >
                    <Chevron direction="left" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next image"
                    className="absolute top-1/2 right-2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-paper/10 text-paper hover:bg-signal hover:text-navy md:right-6 md:flex"
                  >
                    <Chevron />
                  </button>
                </>
              )}
            </div>

            <div className="flex items-end justify-between gap-6 px-4 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom,0px))] md:px-8">
              <p className="max-w-[60ch] text-[0.95rem] text-paper/85">{item.caption ?? item.alt}</p>
              {items.length > 1 && (
                <div className="flex shrink-0 gap-2 md:hidden">
                  <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="flex size-11 items-center justify-center rounded-full bg-paper/10">
                    <Chevron direction="left" />
                  </button>
                  <button type="button" onClick={() => go(1)} aria-label="Next image" className="flex size-11 items-center justify-center rounded-full bg-paper/10">
                    <Chevron />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </LightboxContext.Provider>
  );
}

const GroupContext = createContext<MediaItem[] | null>(null);

/** Declares a set of media the viewer can step through. Sent to the browser once. */
export function ZoomGroup({ items, children }: { items: MediaItem[]; children: ReactNode }) {
  return <GroupContext.Provider value={items}>{children}</GroupContext.Provider>;
}

/**
 * Wraps a rendered image so it opens in the viewer, stepping through its
 * surrounding ZoomGroup. Videos are skipped automatically.
 */
export function Zoomable({ index, children, className }: { index: number; children: ReactNode; className?: string }) {
  const open = useContext(LightboxContext);
  const items = useContext(GroupContext) ?? [];
  const images = items.filter((m) => m.kind !== "video");
  const target = items[index];
  const at = target ? images.indexOf(target) : -1;
  if (!open || at < 0) return <div className={className}>{children}</div>;
  return (
    <button
      type="button"
      onClick={() => open(images, at)}
      aria-label={`Enlarge image: ${target!.alt}`}
      className={cx("group/zoom relative block w-full cursor-zoom-in text-left", className)}
    >
      {children}
      <span
        aria-hidden="true"
        className="label pointer-events-none absolute right-3 bottom-3 rounded-full bg-ink/75 px-3 py-1.5 text-[0.62rem] text-paper opacity-0 transition-opacity group-hover/zoom:opacity-100 group-focus-visible/zoom:opacity-100"
      >
        Enlarge
      </span>
    </button>
  );
}
