import type { MediaItem } from "@/content/work/types";
import { cx } from "@/components/ui";
import { BrowserFrame, Media, PhoneFrame, TabletFrame } from "./Media";
import { ZoomGroup, Zoomable } from "./Lightbox";

export type GalleryLayout = "stack" | "grid-2" | "grid-3" | "masonry" | "masonry-3" | "rail";

type Props = {
  items: MediaItem[];
  layout?: GalleryLayout;
  /** Wrap screens in device frames chosen by each item's `device`. */
  framed?: boolean;
  /** Exhibition numbering: first figure number. Omit for no numbering. */
  figStart?: number;
  /** Ground behind contained images (artwork mounts). */
  ground?: string;
  className?: string;
};

const sizesFor: Record<GalleryLayout, string> = {
  stack: "(min-width: 1320px) 1240px, 100vw",
  "grid-2": "(min-width: 768px) 50vw, 100vw",
  "grid-3": "(min-width: 768px) 33vw, 100vw",
  masonry: "(min-width: 768px) 50vw, 100vw",
  "masonry-3": "(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw",
  rail: "(min-width: 768px) 70vw, 88vw",
};

/**
 * Shared gallery. Images keep their natural proportions (no forced crops),
 * open in the lightbox, and carry captions. Full-page screenshots scroll inside
 * their frame; videos render as players.
 */
export function Gallery({ items, layout = "stack", framed, figStart, ground, className }: Props) {
  if (!items.length) return null;
  const sizes = sizesFor[layout];

  const figures = items.map((item, i) => (
    <Figure key={i} item={item} index={i} sizes={sizes} framed={framed} fig={figStart !== undefined ? figStart + i : undefined} ground={ground} />
  ));

  if (layout === "rail") {
    return (
      <ZoomGroup items={items}>
        <div className={cx("no-scrollbar rail overflow-x-auto overscroll-x-contain", className)} tabIndex={0} role="region" aria-label="Screens, scroll sideways for more">
          <ul className="flex snap-x snap-mandatory items-start gap-4 pb-2 md:gap-6">
            {figures.map((f, i) => (
              <li key={i} className="w-[88vw] max-w-[64rem] shrink-0 snap-start md:w-[70vw]">
                {f}
              </li>
            ))}
          </ul>
        </div>
      </ZoomGroup>
    );
  }

  return (
    <ZoomGroup items={items}>
      <div
        className={cx(
          layout === "stack" && "flex flex-col gap-8 md:gap-12",
          layout === "grid-2" && "grid items-start gap-6 sm:grid-cols-2 md:gap-8",
          layout === "grid-3" && "grid items-start gap-6 sm:grid-cols-2 md:grid-cols-3 md:gap-8",
          layout === "masonry" && "columns-1 gap-6 sm:columns-2 md:gap-8 [&>*]:mb-6 md:[&>*]:mb-8",
          layout === "masonry-3" && "columns-1 gap-6 sm:columns-2 md:columns-3 md:gap-7 [&>*]:mb-6 md:[&>*]:mb-7",
          className,
        )}
      >
        {figures.map((f, i) => (
          <div key={i} className={layout.startsWith("masonry") ? "break-inside-avoid" : undefined}>
            {f}
          </div>
        ))}
      </div>
    </ZoomGroup>
  );
}

function Figure({ item, index, sizes, framed, fig, ground }: { item: MediaItem; index: number; sizes: string; framed?: boolean; fig?: number; ground?: string }) {
  const bg = item.ground ?? ground;
  const contained = item.fit === "contain" || !!bg;

  let body;
  if (item.kind === "video") {
    body = <Media item={item} sizes={sizes} className="rounded-[var(--radius-tile)] bg-ink" />;
  } else if (item.long) {
    body = <ScrollShot item={item} sizes={sizes} />;
  } else {
    const image = (
      <div className={cx(contained && "p-[clamp(1rem,4vw,3.5rem)]")} style={bg ? { background: bg } : undefined}>
        <Media item={item} sizes={sizes} />
      </div>
    );
    body = <Zoomable index={index}>{image}</Zoomable>;
  }

  if (framed && item.kind !== "video") {
    if (item.device === "mobile") body = <PhoneFrame className="mx-auto max-w-[20rem]">{body}</PhoneFrame>;
    else if (item.device === "tablet") body = <TabletFrame className="mx-auto max-w-[40rem]">{body}</TabletFrame>;
    else body = <BrowserFrame>{body}</BrowserFrame>;
  } else if (!framed && !contained && item.kind !== "video") {
    body = <div className="overflow-hidden rounded-[var(--radius-tile)] bg-stone">{body}</div>;
  }

  return (
    <figure>
      {body}
      {(fig !== undefined || item.caption) && (
        <figcaption className="label mt-3.5 flex gap-4 text-muted">
          {fig !== undefined && <span className="shrink-0 tabular-nums text-navy">Fig. {String(fig).padStart(2, "0")}</span>}
          {item.caption && <span className="normal-case tracking-normal font-sans text-[0.88rem]">{item.caption}</span>}
        </figcaption>
      )}
    </figure>
  );
}

/** Full-page screenshot inside a fixed-height frame that scrolls on its own. */
export function ScrollShot({ item, sizes }: { item: MediaItem; sizes: string }) {
  return (
    <div
      data-lenis-prevent
      tabIndex={0}
      role="region"
      aria-label={`${item.alt}. Full-page screenshot: scroll inside to view.`}
      className="max-h-[min(78vh,56rem)] overflow-y-auto overscroll-contain"
    >
      <Media item={item} sizes={sizes} />
    </div>
  );
}
