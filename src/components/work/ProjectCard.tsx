import Image from "next/image";
import Link from "next/link";
import type { CardProject } from "@/content/work/card";
import type { Discipline } from "@/content/work/types";
import { disciplines, formatProjectDate, stageLabels, statusLabels, subcategoryLabels } from "@/content/work/categories";
import { Chevron, Diamond, cx } from "@/components/ui";
import { Media, PhoneFrame, ProjectPlate, aspectOf, hostOf, pxWidth } from "./Media";

export type CardSize = "full" | "wide" | "narrow" | "half" | "solo";

type Props = {
  project: CardProject;
  size?: CardSize;
  /** The filter the card is shown under: UI/UX views always show the product stage. */
  context?: Discipline | "all";
  priority?: boolean;
};

/** Dispatches to the card built for the project's primary discipline. */
export function ProjectCard(props: Props) {
  switch (props.project.discipline) {
    case "websites":
      return <WebsiteCard {...props} />;
    case "ui-ux":
      return <ProductCard {...props} />;
    case "graphic-design":
      return <GraphicCard {...props} />;
  }
}

const href = (p: CardProject) => `/work/${p.slug}`;
const isWide = (size: CardSize) => size === "full" || size === "wide";

/* ---------- shared pieces ---------- */

function TitleLink({ project, className }: { project: CardProject; className?: string }) {
  // Stretched link: the whole card is clickable, other links sit above it.
  return (
    <Link href={href(project)} className={cx("after:absolute after:inset-0 after:z-[1] after:content-['']", className)}>
      {project.title}
    </Link>
  );
}

function MetaLine({ project, className }: { project: CardProject; className?: string }) {
  const sub = project.subcategories.find((s) => disciplines[project.discipline].subcategories.includes(s));
  const date = formatProjectDate(project);
  return (
    <div className={cx("label flex items-baseline justify-between gap-4 text-muted", className)}>
      <span className="min-w-0 truncate">
        {disciplines[project.discipline].short}
        {sub ? ` · ${subcategoryLabels[sub]}` : ""}
      </span>
      {date && <span className="shrink-0 tabular-nums">{date}</span>}
    </div>
  );
}

function Chip({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "signal" | "navy" }) {
  return (
    <span
      className={cx(
        "label inline-flex h-7 items-center gap-2 rounded-full px-3 text-[0.62rem]",
        tone === "light" && "bg-paper/95 text-navy",
        tone === "signal" && "bg-signal text-navy",
        tone === "navy" && "bg-navy text-paper",
      )}
    >
      {children}
    </span>
  );
}

function StageChip({ project }: { project: CardProject }) {
  if (!project.stage) return null;
  return (
    <Chip tone={project.stage === "implemented" ? "navy" : "light"}>
      <Diamond className="size-[5px]" />
      {stageLabels[project.stage].label}
    </Chip>
  );
}

function Frame({ className, style, children }: { className?: string; style?: React.CSSProperties; children: React.ReactNode }) {
  return (
    <div className={cx("relative overflow-hidden rounded-[var(--radius-tile)] bg-stone", className)} style={style}>
      {children}
    </div>
  );
}

const hover = "transition-transform duration-700 ease-out-expo group-hover:scale-[1.03] motion-reduce:transform-none";

/* ---------- A. Websites: the implemented experience ---------- */

function WebsiteCard({ project, size = "wide", context, priority }: Props) {
  const wide = isWide(size);
  const host = hostOf(project.liveUrl);
  return (
    <article className="group relative">
      <Frame className={size === "full" ? "aspect-[4/3] md:aspect-[21/9]" : wide ? "aspect-[16/10]" : "aspect-[4/3]"}>
        <div className={cx("absolute inset-0", hover)}>
          {project.cover ? (
            <Media item={{ ...project.cover, focus: project.cover.focus ?? "top" }} fill priority={priority} sizes={wide ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 768px) 42vw, 100vw"} />
          ) : (
            <ProjectPlate project={project} />
          )}
        </div>
        {project.mobile && (
          <div className="absolute right-[4%] bottom-[-6%] z-[2] w-[19%] max-w-[11rem] min-w-[4.5rem] transition-transform duration-700 ease-out-expo group-hover:-translate-y-2 motion-reduce:transform-none">
            <PhoneFrame>
              <Media item={project.mobile} sizes="12rem" />
            </PhoneFrame>
          </div>
        )}
        <div className="absolute top-4 left-4 z-[2] flex flex-wrap gap-2">
          {project.status === "live" && project.liveUrl && (
            <Chip tone="signal">
              <i className="size-1.5 rounded-full bg-navy" aria-hidden="true" /> Live
            </Chip>
          )}
          {context === "ui-ux" && <StageChip project={project} />}
        </div>
      </Frame>
      <div className="mt-5">
        <MetaLine project={project} />
        <h3 className={cx("mt-2 font-bold tracking-[-0.03em] text-navy", wide ? "text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.05]" : "text-[1.45rem] leading-[1.1]")}>
          <TitleLink project={project} />
        </h3>
        <p className="mt-3 line-clamp-2 max-w-[56ch] text-[1rem] leading-relaxed">{project.summary}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
          {project.services && <p className="label text-muted">{project.services.join(" / ")}</p>}
          {host && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="label relative z-[2] inline-flex items-center gap-1.5 text-navy underline-offset-4 hover:underline"
            >
              {host}
              <Chevron direction="up-right" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

/* ---------- B. UI/UX: interface compositions ---------- */

function ProductCard({ project, size = "wide", priority }: Props) {
  const wide = isWide(size);
  const screens = project.screens ?? [];
  const desktop = screens.find((s) => s.device !== "mobile");
  const mobiles = screens.filter((s) => s.device === "mobile");
  const ground = project.theme?.background;

  return (
    <article className="group relative">
      <Frame className={size === "full" ? "aspect-[4/3] md:aspect-[21/9]" : wide ? "aspect-[16/11]" : "aspect-[4/3]"} style={ground && !project.cover ? { background: ground } : undefined}>
        <div className={cx("absolute inset-0", hover)}>
          {project.cover ? (
            <Media item={project.cover} fill priority={priority} sizes={wide ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 768px) 42vw, 100vw"} />
          ) : screens.length ? (
            <Composition desktop={desktop} mobiles={mobiles} />
          ) : (
            <ProjectPlate project={project} />
          )}
        </div>
        <div className="absolute top-4 left-4 z-[2]">
          <StageChip project={project} />
        </div>
      </Frame>
      <div className="mt-5">
        <MetaLine project={project} />
        <h3 className={cx("mt-2 font-bold tracking-[-0.03em] text-navy", wide ? "text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.05]" : "text-[1.45rem] leading-[1.1]")}>
          <TitleLink project={project} />
        </h3>
        <p className="mt-3 line-clamp-2 max-w-[56ch] text-[1rem] leading-relaxed">{project.summary}</p>
        {project.contribution && <p className="label mt-4 text-muted">{project.contribution}</p>}
      </div>
    </article>
  );
}

/** Arranges real interface screens into a card composition. */
function Composition({ desktop, mobiles }: { desktop?: CardProject["cover"]; mobiles: NonNullable<CardProject["screens"]> }) {
  if (desktop && mobiles[0]) {
    return (
      <div className="absolute inset-0">
        <div className="absolute top-[12%] left-[6%] w-[70%] overflow-hidden rounded-lg shadow-[0_24px_60px_-30px_rgb(1_0_112/0.5)]">
          <Media item={desktop} sizes="40vw" />
        </div>
        <div className="absolute top-[22%] right-[6%] w-[22%]">
          <PhoneFrame>
            <Media item={mobiles[0]} sizes="(min-width: 768px) 14vw, 24vw" />
          </PhoneFrame>
        </div>
      </div>
    );
  }
  if (mobiles.length) {
    return (
      <div className="absolute inset-0 flex items-start justify-center gap-[4%] px-[8%] pt-[10%]">
        {mobiles.map((m, i) => (
          <div key={i} className={cx("w-[26%]", i === 1 && "-mt-[3%]")}>
            <PhoneFrame>
              <Media item={m} sizes="(min-width: 768px) 20vw, 28vw" />
            </PhoneFrame>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="absolute inset-x-[8%] top-[10%] overflow-hidden rounded-lg shadow-[0_24px_60px_-30px_rgb(1_0_112/0.5)]">
      {desktop && <Media item={desktop} sizes="50vw" />}
    </div>
  );
}

/* ---------- C. Graphic design: the artwork first ---------- */

function GraphicCard({ project, size = "narrow", context, priority }: Props) {
  const cover = project.cover;
  const natural = aspectOf(cover);
  // Keep the artwork's own proportions; clamp extremes so rows stay composed.
  const ratio = natural ? Math.min(Math.max(natural, 0.7), 1.6) : 4 / 5;
  // Small originals are mounted at no more than their own pixel size instead of being stretched to fill the card.
  const small = !!cover && pxWidth(cover) > 0 && pxWidth(cover) < 800;
  const mounted = !!cover && (small || cover.fit === "contain" || !!cover.ground || Math.abs(ratio - (natural ?? ratio)) > 0.01);
  const full = size === "full";

  return (
    <article className="group relative">
      <Frame
        className={full ? "aspect-[4/3] md:aspect-[21/9]" : undefined}
        style={{
          ...(full ? {} : { aspectRatio: String(cover ? ratio : 4 / 5) }),
          ...(cover?.ground ? { background: cover.ground } : {}),
        }}
      >
        <div className={cx("absolute inset-0", hover, mounted && "p-[7%]")}>
          {cover && small ? (
            <div className="flex h-full w-full items-center justify-center">
              <Image
                src={cover.src}
                alt={cover.alt}
                priority={priority}
                sizes="(min-width: 768px) 42vw, 100vw"
                {...(typeof cover.src === "string" ? { width: cover.width ?? 800, height: cover.height ?? 1000 } : {})}
                className="h-auto max-h-full w-auto max-w-full object-contain shadow-[0_18px_40px_-24px_rgb(1_0_112/0.45)]"
                style={{ maxWidth: `min(100%, ${pxWidth(cover)}px)` }}
              />
            </div>
          ) : cover ? (
            <div className="relative h-full w-full">
              <Media item={{ ...cover, fit: mounted || full ? "contain" : cover.fit }} fill priority={priority} sizes={full ? "100vw" : "(min-width: 768px) 42vw, 100vw"} />
            </div>
          ) : (
            <ProjectPlate project={project} />
          )}
        </div>
        {context === "ui-ux" && (
          <div className="absolute top-4 left-4 z-[2]">
            <StageChip project={project} />
          </div>
        )}
      </Frame>
      <div className="mt-4">
        <h3 className="text-[1.25rem] leading-tight font-bold tracking-[-0.025em] text-navy">
          <TitleLink project={project} />
        </h3>
        <MetaLine project={project} className="mt-2" />
        {full && <p className="mt-3 line-clamp-2 max-w-[60ch] text-[1rem] leading-relaxed">{project.summary}</p>}
        {project.status !== "completed" && project.status !== "live" && (
          <p className="label mt-2 text-muted">{statusLabels[project.status]}</p>
        )}
      </div>
    </article>
  );
}
