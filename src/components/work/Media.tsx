import Image from "next/image";
import type { ReactNode } from "react";
import type { MediaItem, Project } from "@/content/work/types";
import { cx } from "@/components/ui";
import { VideoPlayer } from "./VideoPlayer";

type MediaProps = {
  item: MediaItem;
  sizes: string;
  className?: string;
  /** Fill a positioned, sized parent. Respects item.fit and item.focus. */
  fill?: boolean;
  priority?: boolean;
  quality?: number;
};

/**
 * Renders any project media item. Images go through next/image (responsive
 * sizes, AVIF/WebP, lazy below the fold, reserved dimensions). Videos render
 * a muted, poster-first player that never autoplays with sound.
 */
export function Media({ item, sizes, className, fill, priority, quality }: MediaProps) {
  if (item.kind === "video") {
    return <VideoPlayer item={item} className={cx("w-full", className)} />;
  }
  const isStatic = typeof item.src !== "string";
  const placeholder = isStatic ? "blur" : "empty";

  if (fill) {
    return (
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes={sizes}
        priority={priority}
        quality={quality}
        placeholder={placeholder}
        className={cx(item.fit === "contain" ? "object-contain" : "object-cover", className)}
        style={item.focus ? { objectPosition: item.focus } : undefined}
      />
    );
  }

  return (
    <Image
      src={item.src}
      alt={item.alt}
      sizes={sizes}
      priority={priority}
      quality={quality}
      placeholder={placeholder}
      {...(isStatic ? {} : { width: item.width ?? 1600, height: item.height ?? 1000 })}
      className={cx("mx-auto h-auto w-full", className)}
      // Never enlarge an image beyond its own pixel width: small originals stay crisp.
      style={pxWidth(item) ? { maxWidth: pxWidth(item) } : undefined}
    />
  );
}

/** Intrinsic pixel width of an item, when known (0 if unknown). */
export function pxWidth(item: MediaItem): number {
  return (typeof item.src === "string" ? item.width : item.src.width) ?? 0;
}

/** Natural aspect ratio of an item, when known. */
export function aspectOf(item?: MediaItem): number | undefined {
  if (!item) return undefined;
  const src = item.src;
  const w = typeof src === "string" ? item.width : src.width;
  const h = typeof src === "string" ? item.height : src.height;
  return w && h ? w / h : undefined;
}

/**
 * Typographic plate: what a project shows when it has no imagery yet. Built
 * from its own theme colours and title. Never stand-in pictures.
 */
export function ProjectPlate({ project, size = "card" }: { project: Pick<Project, "title" | "client" | "theme" | "plateLine">; size?: "card" | "hero" | "small" }) {
  const theme = project.theme ?? { background: "#010070", foreground: "#f4f4f4", accent: "#fef457" };
  return (
    <div
      className="absolute inset-0 flex flex-col justify-between p-[clamp(1.1rem,3vw,2.75rem)]"
      style={{ background: theme.background, color: theme.foreground }}
      role="img"
      aria-label={`${project.title} title plate`}
    >
      <span className="label opacity-75">{project.client ?? "SIRVINCI Creative Studio"}</span>
      <div>
        <p
          className={cx(
            "font-extrabold tracking-[-0.05em]",
            size === "hero" && "text-[clamp(3rem,11vw,10rem)] leading-[0.88]",
            size === "card" && "text-[clamp(2rem,4.4vw,3.8rem)] leading-[0.9]",
            size === "small" && "text-[clamp(1.6rem,3vw,2.4rem)] leading-[0.92]",
          )}
        >
          {project.title}
        </p>
        {project.plateLine && size !== "small" && (
          <p
            className={cx("mt-4 font-semibold tracking-[-0.02em]", size === "hero" ? "text-[clamp(1.2rem,2.4vw,2rem)]" : "text-[clamp(1rem,1.5vw,1.25rem)]")}
            style={{ color: theme.accent ?? theme.foreground }}
          >
            {project.plateLine}
          </p>
        )}
      </div>
    </div>
  );
}

/* ---------- device frames (used only where they help) ---------- */

export function BrowserFrame({ children, host, className }: { children: ReactNode; host?: string; className?: string }) {
  return (
    <div className={cx("overflow-hidden rounded-xl bg-paper shadow-[0_0_0_1px_var(--color-line),0_28px_60px_-32px_rgb(1_0_112/0.4)]", className)}>
      <div className="flex h-8 items-center gap-3 border-b border-line bg-stone px-3.5 md:h-9 md:px-4" aria-hidden="true">
        <span className="flex gap-1.5">
          <i className="size-2.5 rounded-full bg-paper" />
          <i className="size-2.5 rounded-full bg-paper" />
          <i className="size-2.5 rounded-full bg-paper" />
        </span>
        {host && <span className="label truncate rounded-full bg-paper px-3 py-0.5 text-[0.62rem] text-muted">{host}</span>}
      </div>
      {children}
    </div>
  );
}

export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx("overflow-hidden rounded-[clamp(1rem,2.2vw,1.6rem)] bg-ink p-[3px] shadow-[0_24px_50px_-28px_rgb(1_0_112/0.55)] md:p-1", className)}>
      <div className="overflow-hidden rounded-[calc(clamp(1rem,2.2vw,1.6rem)-3px)] bg-paper">{children}</div>
    </div>
  );
}

export function TabletFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx("overflow-hidden rounded-[clamp(0.9rem,1.6vw,1.4rem)] bg-ink p-1.5 shadow-[0_24px_50px_-28px_rgb(1_0_112/0.55)] md:p-2", className)}>
      <div className="overflow-hidden rounded-[0.6rem] bg-paper">{children}</div>
    </div>
  );
}

export function hostOf(url?: string): string | undefined {
  if (!url) return undefined;
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return undefined;
  }
}
