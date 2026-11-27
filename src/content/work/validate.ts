import type { MediaItem, Project } from "./types";
import { disciplines, projectDisciplines } from "./categories";

/**
 * Content integrity checks. Errors stop the build so a broken or unauthorised
 * project can never be published by accident. Warnings (including each
 * project's `review` notes) are printed for the studio to resolve.
 */
export function validateProjects(all: Project[]): { errors: string[]; warnings: string[] } {
  const errors: string[] = [];
  const warnings: string[] = [];
  const slugs = new Set<string>();
  const ids = new Set<string>();
  const published = new Set(all.filter((p) => p.publication === "published").map((p) => p.slug));

  for (const p of all) {
    const at = `[work/${p.slug}]`;

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug)) errors.push(`${at} slug must be lowercase words joined by hyphens.`);
    if (slugs.has(p.slug)) errors.push(`${at} duplicate slug.`);
    if (ids.has(p.id)) errors.push(`${at} duplicate id "${p.id}".`);
    slugs.add(p.slug);
    ids.add(p.id);

    if (!p.title.trim()) errors.push(`${at} title is empty.`);
    if (!p.summary.trim()) errors.push(`${at} summary is empty.`);

    if (p.publication === "published" && p.permission === "pending") {
      errors.push(`${at} is published but permission is still "pending".`);
    }

    // Anything listed under UI/UX must say how far the product got.
    if (projectDisciplines(p).includes("ui-ux") && !p.stage) {
      errors.push(`${at} appears under UI/UX but has no "stage" (concept, design-completed, prototype, in-development, implemented).`);
    }
    if (p.stage === "implemented" && !["live", "completed", "development-completed"].includes(p.status)) {
      warnings.push(`${at} stage "implemented" with status "${p.status}": check these agree.`);
    }

    const allowed = new Set(projectDisciplines(p).flatMap((d) => disciplines[d].subcategories));
    for (const s of p.subcategories) {
      if (!allowed.has(s)) errors.push(`${at} subcategory "${s}" does not belong to its disciplines.`);
    }

    for (const l of p.links ?? []) {
      if (!/^https:\/\//.test(l.url)) errors.push(`${at} link "${l.url}" must start with https://`);
    }
    if (p.discipline === "websites" && p.website?.allowEmbed && !p.links?.some((l) => l.kind === "live")) {
      errors.push(`${at} allowEmbed is set but there is no "live" link.`);
    }

    for (const r of p.related ?? []) {
      if (!slugs.has(r) && !all.some((q) => q.slug === r)) errors.push(`${at} related project "${r}" does not exist.`);
      else if (p.publication === "published" && !published.has(r)) warnings.push(`${at} related project "${r}" is not published and will be skipped.`);
    }

    for (const [where, m] of collectMedia(p)) {
      if (!m.alt?.trim()) errors.push(`${at} ${where}: media is missing alt text.`);
      if (typeof m.src === "string" && m.kind !== "video" && (!m.width || !m.height)) {
        errors.push(`${at} ${where}: "${m.src}" is a path, so width and height are required.`);
      }
    }

    if (p.publication === "published") {
      for (const note of p.review ?? []) warnings.push(`${at} review: ${note}`);
    }
  }

  return { errors, warnings };
}

function collectMedia(p: Project): [string, MediaItem][] {
  const out: [string, MediaItem][] = [];
  const add = (where: string, items?: (MediaItem | undefined)[]) =>
    items?.forEach((m, i) => m && out.push([items.length > 1 ? `${where}[${i}]` : where, m]));

  add("cover", [p.cover]);
  add("hero", [p.hero]);
  if (p.discipline === "websites" && p.website) {
    const w = p.website;
    add("website.pages", w.pages);
    add("website.responsive", w.responsive);
    add("website.videos", w.videos);
    add("website.features", w.features?.map((f) => f.media));
  }
  if (p.discipline === "ui-ux" && p.product) {
    const d = p.product;
    add("product.research", d.research?.media);
    add("product.flows", d.flows);
    add("product.architecture", d.architecture);
    add("product.wireframes", d.wireframes);
    add("product.exploration", d.exploration);
    add("product.visualDirection", d.visualDirection?.media);
    add("product.designSystem", d.designSystem?.media);
    add("product.screens", d.screens);
    add("product.prototype", [d.prototype?.video]);
    add("product.decisions", d.decisions?.map((x) => x.media));
    add("product.comparisons", d.comparisons?.flatMap((c) => [c.before, c.after]));
  }
  if (p.discipline === "graphic-design" && p.graphic) {
    const g = p.graphic;
    for (const key of ["artwork", "variations", "logos", "applications", "mockups", "campaign", "supporting"] as const) {
      add(`graphic.${key}`, g[key]);
    }
  }
  return out;
}
