import Link from "next/link";
import type { ReactNode } from "react";
import type { Colour, Discipline, Project, ProjectLink, Text, Typeface } from "@/content/work/types";
import { disciplines, formatProjectDate, projectTypeLabels, stageLabels, statusLabels } from "@/content/work/categories";
import { toCard } from "@/content/work/card";
import { Chevron, Diamond, TextLink, cx } from "@/components/ui";
import { ProjectCard } from "../ProjectCard";

/* ---------- text ---------- */

export function has(t?: Text | unknown[] | null): boolean {
  if (!t) return false;
  if (typeof t === "string") return t.trim().length > 0;
  return t.length > 0;
}

export function Prose({ text, className }: { text: Text; className?: string }) {
  const paras = Array.isArray(text) ? text : [text];
  return (
    <div className={cx("measure space-y-5 text-[1.08rem] leading-relaxed", className)}>
      {paras.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

export function NumberedList({ items, large }: { items: string[]; large?: boolean }) {
  return (
    <ol>
      {items.map((item, i) => (
        <li key={i} className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-3 border-t border-line py-5 last:border-b">
          <span className="label pt-1 tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
          <span className={cx("text-navy", large ? "text-[1.15rem] leading-snug" : "text-[1.04rem] leading-relaxed")}>{item}</span>
        </li>
      ))}
    </ol>
  );
}

/* ---------- sections ---------- */

export type SectionDef = {
  id: string;
  label: string;
  /** "split": label column + content. "full": label above full-width content. "bleed": content spans the viewport. */
  layout?: "split" | "full" | "bleed";
  content: ReactNode;
};

/**
 * Renders only the sections that have content, numbered in the order they
 * appear, so a project with four sections reads 01–04 with no gaps.
 */
export function Sections({ list, className }: { list: (SectionDef | false | null | undefined | "" | 0)[]; className?: string }) {
  const sections = list.filter(Boolean) as SectionDef[];
  return (
    <div className={cx("flex flex-col gap-20 md:gap-28", className)}>
      {sections.map((s, i) => {
        const label = (
          <h2 className="label flex items-center gap-3 text-muted">
            <span className="tabular-nums text-navy">{String(i + 1).padStart(2, "0")}</span>
            {s.label}
          </h2>
        );
        if (s.layout === "bleed") {
          return (
            <section key={s.id} id={s.id} aria-label={s.label} data-reveal>
              <div className="wrap mb-8">{label}</div>
              {s.content}
            </section>
          );
        }
        if (s.layout === "full") {
          return (
            <section key={s.id} id={s.id} className="wrap" aria-label={s.label} data-reveal>
              <div className="mb-8 border-t border-line pt-6">{label}</div>
              {s.content}
            </section>
          );
        }
        return (
          <section key={s.id} id={s.id} className="wrap" aria-label={s.label} data-reveal>
            <div className="grid gap-6 border-t border-line pt-6 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-3">{label}</div>
              <div className="min-w-0 md:col-span-9">{s.content}</div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

/* ---------- facts ---------- */

export function projectFacts(p: Project): [string, ReactNode][] {
  const rows: [string, ReactNode][] = [];
  if (p.client) rows.push(["Client", p.client]);
  const date = formatProjectDate(p);
  if (date) rows.push(["Year", date]);
  if (p.projectType) rows.push(["Type", projectTypeLabels[p.projectType]]);
  rows.push(["Status", statusLabels[p.status]]);
  if (p.services?.length) rows.push(["Services", p.services.join(", ")]);
  return rows;
}

export function FactList({ rows, className, inverse }: { rows: [string, ReactNode][]; className?: string; inverse?: boolean }) {
  return (
    <dl className={cx("text-[0.97rem]", className)}>
      {rows.map(([k, v]) => (
        <div key={k} className={cx("flex justify-between gap-6 border-t py-3.5", inverse ? "border-line-inverse" : "border-line")}>
          <dt className={cx("label shrink-0 pt-1", inverse ? "text-paper/65" : "text-muted")}>{k}</dt>
          <dd className={cx("text-right font-medium", inverse ? "text-paper" : "text-navy")}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Product stage, stated plainly, so design work is never mistaken for a live product. */
export function StageNotice({ project, className }: { project: Project; className?: string }) {
  if (!project.stage) return null;
  const s = stageLabels[project.stage];
  return (
    <div className={cx("flex items-start gap-3 rounded-2xl px-4 py-3.5", project.stage === "implemented" ? "bg-navy text-paper" : "bg-signal text-navy", className)}>
      <Diamond className="mt-[0.45rem] size-[7px]" />
      <p className="text-[0.95rem] leading-snug">
        <span className="font-semibold">{s.label}.</span> {s.note}
      </p>
    </div>
  );
}

/* ---------- links ---------- */

const linkLabels: Record<ProjectLink["kind"], string> = {
  live: "Visit the live website",
  figma: "View the Figma file",
  prototype: "Open the prototype",
  repository: "View the source code",
  guidelines: "Brand guidelines",
  other: "More",
};

export function ProjectLinks({ links, className }: { links?: ProjectLink[]; className?: string }) {
  if (!links?.length) return null;
  return (
    <ul className={cx("flex flex-wrap gap-x-8 gap-y-4", className)}>
      {links.map((l) => (
        <li key={l.url}>
          <TextLink href={l.url} external className="text-navy">
            {l.label ?? linkLabels[l.kind]}
          </TextLink>
        </li>
      ))}
    </ul>
  );
}

/* ---------- people ---------- */

/** Who did what. Contributions are listed separately so collaborative work is never flattened into one name. */
export function People({ project }: { project: Project }) {
  const { contributions, credits, tools } = project;
  if (!contributions?.length && !credits?.length && !tools?.length) return null;
  return (
    <div className="grid gap-12 md:grid-cols-2">
      {contributions?.length ? (
        <div>
          <p className="label text-muted">Contribution</p>
          <dl className="mt-4">
            {contributions.map((c, i) => (
              <div key={i} className="border-t border-line py-4">
                <dt className="font-semibold text-navy">{c.area}</dt>
                <dd className="mt-1">
                  {c.by}
                  {c.detail && <span className="block text-[0.95rem] text-muted">{c.detail}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}
      {credits?.length ? (
        <div>
          <p className="label text-muted">Credits</p>
          <dl className="mt-4 grid gap-x-8 sm:grid-cols-2">
            {credits.map((c) => (
              <div key={c.role + c.name} className="border-t border-line py-4">
                <dt className="label text-muted">{c.role}</dt>
                <dd className="mt-1 font-medium text-navy">{c.name}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}
      {tools?.length ? (
        <div className={cx(!contributions?.length && !credits?.length ? "" : "md:col-span-2")}>
          <p className="label text-muted">Tools &amp; technology</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {tools.map((t) => (
              <li key={t} className="label rounded-full px-3.5 py-2 text-navy shadow-[inset_0_0_0_1px_var(--color-line)]">
                {t}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

/* ---------- brand system pieces ---------- */

export function PaletteView({ colours, tall }: { colours: Colour[]; tall?: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-tile)] bg-line sm:grid-cols-3 md:flex">
      {colours.map((c) => (
        <div
          key={c.hex + c.name}
          className={cx("flex flex-1 flex-col justify-end p-5", tall ? "min-h-[15rem] md:min-h-[24rem]" : "min-h-[9rem]")}
          style={{ background: c.hex, color: readableOn(c.hex) }}
        >
          <p className="font-semibold tracking-[-0.01em]">{c.name}</p>
          <p className="label mt-1 opacity-80">{c.hex.toUpperCase()}</p>
          {c.note && <p className="mt-2 text-sm opacity-80">{c.note}</p>}
        </div>
      ))}
    </div>
  );
}

export function TypefaceView({ typefaces }: { typefaces: Typeface[] }) {
  return (
    <div className="grid gap-10">
      {typefaces.map((t) => (
        <div key={t.family} className="grid items-end gap-8 border-t border-line pt-8 md:grid-cols-12">
          <p className="text-[clamp(5rem,16vw,13rem)] leading-[0.8] font-extrabold tracking-[-0.06em] text-navy md:col-span-6" aria-hidden="true">
            Aa
          </p>
          <div className="md:col-span-6">
            <p className="label text-muted">{t.role ?? "Typeface"}</p>
            <p className="t-heading mt-2 text-navy">{t.family}</p>
            {t.specimen && <p className="t-lede mt-4">{t.specimen}</p>}
            {t.weights && <p className="label mt-4 text-muted">{t.weights.join(" · ")}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Navy or paper text for a swatch, whichever has the higher contrast. */
export function readableOn(hex: string): string {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h.slice(0, 6);
  const n = parseInt(full, 16);
  if (Number.isNaN(n)) return "#010070";
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return (lum + 0.05) / (0.0118 + 0.05) >= (0.905 + 0.05) / (lum + 0.05) ? "#010070" : "#f4f4f4";
}

/* ---------- closing ---------- */

export function BackToWork({ className, inverse }: { className?: string; inverse?: boolean }) {
  return (
    <Link href="/work" className={cx("label inline-flex items-center gap-2 transition-colors", inverse ? "text-paper/70 hover:text-paper" : "text-muted hover:text-navy", className)}>
      <Chevron direction="left" />
      All work
    </Link>
  );
}

export function RelatedProjects({ projects }: { projects: Project[] }) {
  if (!projects.length) return null;
  return (
    <section className="wrap section" aria-labelledby="related-title">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-t border-line pt-8 md:mb-14">
        <h2 id="related-title" className="t-display">More work.</h2>
        <TextLink href="/work" className="text-navy">All work</TextLink>
      </div>
      <div className="grid gap-16 md:grid-cols-2 md:gap-8">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={toCard(p)} size="half" />
        ))}
      </div>
    </section>
  );
}

const ctaCopy: Record<Discipline, { line: string; link: string }> = {
  websites: { line: "Planning a website or digital platform?", link: "Talk to us about your website" },
  "ui-ux": { line: "Designing a product people need to use?", link: "Talk to us about your product" },
  "graphic-design": { line: "Building a brand?", link: "Talk to us about your brand" },
};

/** A short, discipline-aware prompt. The footer carries the full closing call to action. */
export function ProjectCTA({ discipline, hasRelated }: { discipline: Discipline; hasRelated: boolean }) {
  const c = ctaCopy[discipline];
  return (
    <section className={cx("wrap", hasRelated ? "pb-24 md:pb-32" : "section")} aria-label="Start a project">
      <div className="flex flex-col gap-6 rounded-[var(--radius-panel)] bg-stone p-8 md:flex-row md:items-center md:justify-between md:p-12">
        <p className="t-heading max-w-[24ch]">{c.line}</p>
        <div className="flex flex-wrap gap-x-8 gap-y-4">
          <TextLink href={`/contact?need=${encodeURIComponent(disciplines[discipline].need)}`} className="text-navy">
            {c.link}
          </TextLink>
          {!hasRelated && <TextLink href="/work" className="text-navy">All work</TextLink>}
        </div>
      </div>
    </section>
  );
}
