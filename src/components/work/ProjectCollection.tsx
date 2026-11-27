import type { CardProject } from "@/content/work/card";
import type { Discipline } from "@/content/work/types";
import { cx } from "@/components/ui";
import { ProjectCard, type CardSize } from "./ProjectCard";

type Placed = { project: CardProject; size: CardSize };

const weight = (p: CardProject) => (p.discipline === "graphic-design" ? "narrow" : "wide");

/**
 * Packs projects into editorial rows on a 12-column grid. Screen-based work
 * (websites, UI/UX) takes the wide 7-column slot; artwork takes 5. Two wide
 * items never share a row; two artworks split 6/6; a lone item is centred or
 * runs full width. The result varies with the mix instead of repeating one card.
 */
export function composeRows(projects: CardProject[], lead: boolean): Placed[][] {
  const rows: Placed[][] = [];
  let i = 0;
  if (lead && projects[0]) {
    rows.push([{ project: projects[0], size: "full" }]);
    i = 1;
  }
  while (i < projects.length) {
    const a = projects[i]!;
    const b = projects[i + 1];
    if (!b) {
      rows.push([{ project: a, size: weight(a) === "wide" ? "full" : "solo" }]);
      break;
    }
    const wa = weight(a);
    const wb = weight(b);
    if (wa === "wide" && wb === "wide") {
      rows.push([{ project: a, size: "full" }]);
      i += 1;
      continue;
    }
    if (wa === "narrow" && wb === "narrow") {
      rows.push([
        { project: a, size: "half" },
        { project: b, size: "half" },
      ]);
    } else {
      rows.push([
        { project: a, size: wa },
        { project: b, size: wb },
      ]);
    }
    i += 2;
  }
  return rows;
}

const span: Record<CardSize, string> = {
  full: "md:col-span-12",
  wide: "md:col-span-7",
  narrow: "md:col-span-5",
  half: "md:col-span-6",
  solo: "md:col-span-6 md:col-start-4",
};

export function ProjectCollection({
  projects,
  context = "all",
  lead = false,
  priorityFirst,
}: {
  projects: CardProject[];
  context?: Discipline | "all";
  /** Give the first project a full-width row. */
  lead?: boolean;
  priorityFirst?: boolean;
}) {
  const rows = composeRows(projects, lead);
  let n = 0;
  return (
    <ol className="flex flex-col gap-16 md:gap-24" aria-label="Projects">
      {rows.map((row, r) => (
        <li key={r} className="grid gap-16 md:grid-cols-12 md:gap-x-8 md:gap-y-0">
          {row.map(({ project, size }, c) => {
            const first = n++ === 0;
            // Narrow items beside a wide one drop slightly for an editorial rhythm.
            const offset = row.length === 2 && size === "narrow" && c === 1 ? "md:mt-20" : row.length === 2 && size === "half" && c === 1 ? "md:mt-14" : "";
            return (
              <div key={project.slug} data-reveal className={cx(span[size], offset)}>
                <ProjectCard project={project} size={size} context={context} priority={priorityFirst && first} />
              </div>
            );
          })}
        </li>
      ))}
    </ol>
  );
}
