import "server-only";
import type { Discipline, Project } from "./types";
import { disciplineOrder, projectDisciplines } from "./categories";
import { validateProjects } from "./validate";
// Websites & digital development
import { urbanMuse } from "./projects/urban-muse";
import { lebronxRealEstate } from "./projects/lebronx-real-estate";
import { yogaHut } from "./projects/yoga-hut";
// UI/UX & product design
import { kilo } from "./projects/kilo";
import { sawaWallet } from "./projects/sawa-wallet";
import { kopa } from "./projects/kopa";
import { dashboardDesigns } from "./projects/dashboard-designs";
// Graphic design & brand identity
import { koinoniaGlobal } from "./projects/koinonia-global";
import { excation } from "./projects/excation";
import { noirbelleRealty } from "./projects/noirbelle-realty";
import { foodcourt } from "./projects/foodcourt";
import { jemimaDamina } from "./projects/jemima-damina";
import { flyersAndPosters } from "./projects/flyers-and-posters";

/**
 * Project registry. To add a project, create `projects/<slug>/index.ts`
 * (see README.md in this folder), import it here and add it to the list.
 */
const allProjects: Project[] = [
  urbanMuse,
  lebronxRealEstate,
  yogaHut,
  kilo,
  sawaWallet,
  kopa,
  dashboardDesigns,
  koinoniaGlobal,
  excation,
  noirbelleRealty,
  foodcourt,
  jemimaDamina,
  flyersAndPosters,
];

/* ---- integrity checks: errors stop the build ---- */
const { errors, warnings } = validateProjects(allProjects);
if (errors.length) {
  throw new Error(`Portfolio content has ${errors.length} error(s):\n  ${errors.join("\n  ")}`);
}
const g = globalThis as { __workWarned?: boolean };
if (warnings.length && !g.__workWarned) {
  g.__workWarned = true;
  console.warn(`Portfolio content notes (${warnings.length}):\n  ${warnings.join("\n  ")}`);
}

/** Only published projects ever leave this module. */
export const projects: Project[] = allProjects
  .filter((p) => p.publication === "published")
  .sort((a, b) => a.order - b.order);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(limit = 6): Project[] {
  const featured = projects.filter((p) => p.featured);
  return (featured.length ? featured : projects).slice(0, limit);
}

export function projectsIn(discipline: Discipline): Project[] {
  return projects.filter((p) => projectDisciplines(p).includes(discipline));
}

export function disciplineCounts(): Record<Discipline, number> {
  return Object.fromEntries(disciplineOrder.map((d) => [d, projectsIn(d).length])) as Record<Discipline, number>;
}

/** Explicit `related` first, then shared disciplines, then the rest. */
export function getRelatedProjects(project: Project, limit = 2): Project[] {
  const others = projects.filter((p) => p.slug !== project.slug);
  const explicit = (project.related ?? []).map((s) => others.find((p) => p.slug === s)).filter((p): p is Project => !!p);
  const mine = new Set(projectDisciplines(project));
  const shared = others.filter((p) => !explicit.includes(p) && projectDisciplines(p).some((d) => mine.has(d)));
  const rest = others.filter((p) => !explicit.includes(p) && !shared.includes(p));
  return [...explicit, ...shared, ...rest].slice(0, limit);
}


export type { Project, Discipline } from "./types";
