"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useMemo, type MouseEvent } from "react";
import type { CardProject } from "@/content/work/card";
import type { Discipline, Subcategory } from "@/content/work/types";
import { disciplineOrder, disciplines, isDiscipline, isSubcategory, projectDisciplines, subcategoryLabels } from "@/content/work/categories";
import { Chevron, Diamond, cx } from "@/components/ui";
import { ProjectCollection } from "./ProjectCollection";

type Filter = { d: Discipline | "all"; s?: Subcategory };

function buildQuery({ d, s }: Filter) {
  if (d === "all") return "";
  return `?d=${d}${s ? `&s=${s}` : ""}`;
}

/**
 * Discipline and subcategory filtering without page reloads. The filter lives
 * in the URL (?d=…&s=…), so views can be linked to and the back button steps
 * through previous filters. Each control is a real link, so it works with
 * keyboard, middle-click and without JavaScript.
 */
export function WorkExplorer({ projects }: { projects: CardProject[] }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const rawD = params.get("d");
  const rawS = params.get("s");
  const d: Discipline | "all" = isDiscipline(rawD) ? rawD : "all";
  const s: Subcategory | undefined = d !== "all" && isSubcategory(rawS) && disciplines[d].subcategories.includes(rawS) ? rawS : undefined;

  const counts = useMemo(() => {
    const c = { all: projects.length } as Record<Discipline | "all", number>;
    for (const key of disciplineOrder) c[key] = projects.filter((p) => projectDisciplines(p).includes(key)).length;
    return c;
  }, [projects]);

  const inDiscipline = d === "all" ? projects : projects.filter((p) => projectDisciplines(p).includes(d));
  const subOptions = d === "all" ? [] : disciplines[d].subcategories.filter((sub) => inDiscipline.some((p) => p.subcategories.includes(sub)));
  const visible = s ? inDiscipline.filter((p) => p.subcategories.includes(s)) : inDiscipline;

  const navigate = (e: MouseEvent<HTMLAnchorElement>, next: Filter) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    // Native history API: Next.js syncs useSearchParams without a server round trip.
    window.history.pushState(null, "", `${pathname}${buildQuery(next)}`);
  };

  const tabs: { id: Discipline | "all"; label: string }[] = [
    { id: "all", label: "All work" },
    ...disciplineOrder.map((id) => ({ id, label: disciplines[id].short })),
  ];

  return (
    <>
      <nav aria-label="Filter work by discipline" className="sticky top-[calc(4.5rem+env(safe-area-inset-top,0px))] z-30 -mx-5 mb-12 border-b border-line bg-paper px-5 py-3 md:top-20 md:-mx-10 md:mb-16 md:px-10">
        <ul className="no-scrollbar -mb-1 flex gap-2 overflow-x-auto pb-1">
          {tabs.map((t) => {
            const active = d === t.id;
            return (
              <li key={t.id} className="shrink-0">
                <Link
                  href={`${pathname}${buildQuery({ d: t.id })}`}
                  scroll={false}
                  onClick={(e) => navigate(e, { d: t.id })}
                  aria-current={active ? "true" : undefined}
                  className={cx(
                    "label inline-flex h-10 items-center gap-2.5 rounded-full px-4 transition-colors",
                    active ? "bg-navy text-paper" : "text-navy shadow-[inset_0_0_0_1px_var(--color-line)] hover:bg-stone",
                  )}
                >
                  {active && <Diamond className="size-[6px] text-signal" />}
                  {t.label}
                  <span className={cx("tabular-nums", active ? "text-paper/60" : "text-muted")}>{String(counts[t.id]).padStart(2, "0")}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        {subOptions.length > 1 && (
          <ul className="no-scrollbar mt-3 flex gap-x-5 gap-y-2 overflow-x-auto" aria-label={`${disciplines[d as Discipline].short} categories`}>
            <li className="shrink-0">
              <SubLink active={!s} href={`${pathname}${buildQuery({ d })}`} onClick={(e) => navigate(e, { d })}>
                All {disciplines[d as Discipline].short}
              </SubLink>
            </li>
            {subOptions.map((sub) => (
              <li key={sub} className="shrink-0">
                <SubLink active={s === sub} href={`${pathname}${buildQuery({ d, s: sub })}`} onClick={(e) => navigate(e, { d, s: sub })}>
                  {subcategoryLabels[sub]}
                </SubLink>
              </li>
            ))}
          </ul>
        )}
      </nav>

      {d !== "all" && (
        <p className="t-lede measure mb-12 text-ink md:mb-16" key={`intro-${d}`}>
          {disciplines[d].description}
        </p>
      )}

      <div key={`${d}-${s ?? ""}`} className="fade-in">
        <h2 className="sr-only">{d === "all" ? "All projects" : `${disciplines[d].short} projects`}</h2>
        {visible.length ? (
          <ProjectCollection projects={visible} context={d} lead={d === "all" && visible.length > 2} priorityFirst />
        ) : (
          <EmptyState discipline={d === "all" ? undefined : d} />
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {visible.length} {visible.length === 1 ? "project" : "projects"} shown
      </p>
    </>
  );
}

function SubLink({ active, href, onClick, children }: { active: boolean; href: string; onClick: (e: MouseEvent<HTMLAnchorElement>) => void; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      scroll={false}
      onClick={onClick}
      aria-current={active ? "true" : undefined}
      className={cx("inline-flex h-8 items-center gap-2 border-b-2 text-[0.92rem] transition-colors", active ? "border-navy font-semibold text-navy" : "border-transparent text-muted hover:text-navy")}
    >
      {children}
    </Link>
  );
}

/** Shown when a discipline has no published work yet. No stand-in projects. */
export function EmptyState({ discipline }: { discipline?: Discipline }) {
  const meta = discipline ? disciplines[discipline] : undefined;
  return (
    <div className="rounded-[var(--radius-panel)] bg-stone px-7 py-14 md:px-14 md:py-20">
      <p className="label flex items-center gap-3 text-muted">
        <Diamond className="text-navy" />
        {meta ? meta.label : "Selected work"}
      </p>
      <h2 className="t-heading mt-6 max-w-[22ch]">
        {meta ? `No ${meta.noun} case studies are published here yet.` : "No projects are published here yet."}
      </h2>
      <p className="measure mt-5 text-[1.05rem] leading-relaxed">
        {meta ? `We take on ${meta.label.toLowerCase()} work. Tell us what you are planning, or browse the rest of the portfolio.` : "Tell us what you are planning."}
      </p>
      <div className="mt-9 flex flex-wrap gap-x-9 gap-y-4">
        <Link href={`/contact?need=${encodeURIComponent(meta?.need ?? "Not sure yet")}`} className="link text-navy">
          <span>Start a project</span>
          <Chevron />
        </Link>
        {discipline && (
          <Link href="/work" className="link text-navy">
            <span>View all work</span>
            <Chevron />
          </Link>
        )}
      </div>
    </div>
  );
}
