import type { Discipline, ProductStage, Project, ProjectStatus, ProjectType, Subcategory } from "./types";

/* Labels and descriptions for everything the portfolio filters or displays.
   Client-safe: no project data in this module. */

export const disciplines: Record<
  Discipline,
  { label: string; short: string; noun: string; description: string; subcategories: Subcategory[]; need: string }
> = {
  websites: {
    label: "Websites & digital development",
    short: "Websites",
    noun: "website",
    description: "Implemented digital experiences: what was built, why, and where to see it live.",
    subcategories: ["business-website", "e-commerce", "web-application", "digital-platform"],
    need: "Website",
  },
  "ui-ux": {
    label: "UI/UX & product design",
    short: "UI/UX Design",
    noun: "UI/UX",
    description: "Interface and product design case studies, showing the thinking behind the screens.",
    subcategories: ["web-app-design", "mobile-app-design", "dashboard-design", "web-design", "product-design", "wireframes-prototypes"],
    need: "Digital product",
  },
  "graphic-design": {
    label: "Graphic design & brand identity",
    short: "Graphic Design",
    noun: "graphic design",
    description: "Identities, social media design and printed matter, exhibited with the artwork first.",
    subcategories: ["brand-identity", "logo-design", "social-media", "posters-flyers", "editorial-print", "packaging"],
    need: "Brand identity",
  },
};

export const disciplineOrder: Discipline[] = ["websites", "ui-ux", "graphic-design"];

export const subcategoryLabels: Record<Subcategory, string> = {
  "business-website": "Business websites",
  "e-commerce": "E-commerce",
  "web-application": "Web applications",
  "digital-platform": "Digital platforms",
  "web-app-design": "Web application design",
  "mobile-app-design": "Mobile application design",
  "dashboard-design": "Dashboard design",
  "product-design": "Product design",
  "wireframes-prototypes": "Wireframes & prototypes",
  "web-design": "Website & landing page design",
  "brand-identity": "Brand identity",
  "logo-design": "Logo design",
  "social-media": "Social media design",
  "posters-flyers": "Posters & flyers",
  "editorial-print": "Editorial & print",
  packaging: "Packaging",
};

export const statusLabels: Record<ProjectStatus, string> = {
  completed: "Completed",
  "in-progress": "In progress",
  concept: "Concept",
  "design-completed": "Design completed",
  "development-completed": "Development completed",
  live: "Live",
};

export const stageLabels: Record<ProductStage, { label: string; note: string }> = {
  concept: { label: "Design concept", note: "An exploratory design. Not a built product." },
  "design-completed": { label: "Completed design", note: "Final designs delivered. Not presented as a live product." },
  prototype: { label: "Interactive prototype", note: "A clickable prototype. Not a live product." },
  "in-development": { label: "In development", note: "Designs complete; the product is being built." },
  implemented: { label: "Implemented product", note: "Designed and built; in use." },
};

export const projectTypeLabels: Record<ProjectType, string> = {
  client: "Client project",
  internal: "Studio project",
  concept: "Concept project",
  personal: "Personal project",
  collaborative: "Collaboration",
};

export function projectDisciplines(p: Pick<Project, "discipline" | "alsoIn">): Discipline[] {
  return [p.discipline, ...(p.alsoIn ?? []).filter((d) => d !== p.discipline)];
}

export function formatProjectDate(p: Pick<Project, "year" | "month">): string | undefined {
  if (!p.year) return undefined;
  if (!p.month) return String(p.year);
  return `${String(p.month).padStart(2, "0")}.${String(p.year).slice(-2)}`;
}

export function isDiscipline(v: unknown): v is Discipline {
  return v === "websites" || v === "ui-ux" || v === "graphic-design";
}

export function isSubcategory(v: unknown): v is Subcategory {
  return typeof v === "string" && v in subcategoryLabels;
}
