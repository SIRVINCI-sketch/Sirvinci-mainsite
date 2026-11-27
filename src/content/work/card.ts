import type { Discipline, MediaItem, ProductStage, Project, ProjectStatus, Subcategory } from "./types";

/**
 * The slim slice of a project that listings need. Keeps detail-page media and
 * long-form text out of the Work page and homepage payloads.
 */
export type CardProject = {
  slug: string;
  title: string;
  discipline: Discipline;
  alsoIn?: Discipline[];
  subcategories: Subcategory[];
  summary: string;
  year?: number;
  month?: number;
  status: ProjectStatus;
  stage?: ProductStage;
  featured?: boolean;
  client?: string;
  services?: string[];
  contribution?: string;
  liveUrl?: string;
  cover?: MediaItem;
  /** Websites: a mobile screen shown beside the desktop preview. */
  mobile?: MediaItem;
  /** UI/UX: screens used to compose the card when there is no cover. */
  screens?: MediaItem[];
  theme?: Project["theme"];
  plateLine?: string;
};

export function toCard(p: Project): CardProject {
  const card: CardProject = {
    slug: p.slug,
    title: p.title,
    discipline: p.discipline,
    alsoIn: p.alsoIn,
    subcategories: p.subcategories,
    summary: p.summary,
    year: p.year,
    month: p.month,
    status: p.status,
    stage: p.stage,
    featured: p.featured,
    client: p.client,
    services: p.services?.slice(0, 3),
    contribution: p.contributions?.[0] ? `${p.contributions[0].area}: ${p.contributions[0].by}` : undefined,
    liveUrl: p.links?.find((l) => l.kind === "live")?.url,
    cover: p.cover,
    theme: p.theme,
    plateLine: p.plateLine,
  };
  if (p.discipline === "websites") {
    card.cover ??= p.website?.pages?.find((m) => m.kind !== "video");
    card.mobile = p.website?.responsive?.find((m) => m.device === "mobile" && m.kind !== "video");
  }
  if (p.discipline === "ui-ux" && !p.cover) {
    const screens = (p.product?.screens ?? []).filter((m) => m.kind !== "video");
    const desktop = screens.find((m) => m.device !== "mobile");
    const mobiles = screens.filter((m) => m.device === "mobile").slice(0, desktop ? 1 : 3);
    card.screens = [...(desktop ? [desktop] : []), ...mobiles];
  }
  return card;
}
