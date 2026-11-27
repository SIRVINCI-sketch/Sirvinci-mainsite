import type { StaticImageData } from "next/image";

/* ===========================================================================
   Portfolio content model
   ---------------------------------------------------------------------------
   One canonical record per project. The primary `discipline` decides which
   presentation template renders it; `alsoIn` lists other disciplines whose
   filters it should appear under (same URL, no duplicate case studies).

   Every content field below the identity block is optional. Templates render
   only what exists: no empty headings, no placeholder copy.
=========================================================================== */

export type Discipline = "websites" | "ui-ux" | "graphic-design";

export type Subcategory =
  // Websites
  | "business-website"
  | "e-commerce"
  | "web-application"
  | "digital-platform"
  // UI/UX
  | "web-app-design"
  | "mobile-app-design"
  | "dashboard-design"
  | "web-design"
  | "product-design"
  | "wireframes-prototypes"
  // Graphic design
  | "brand-identity"
  | "logo-design"
  | "social-media"
  | "posters-flyers"
  | "editorial-print"
  | "packaging";

/** Who the work was for. */
export type ProjectType = "client" | "internal" | "concept" | "personal" | "collaborative";

/** Where the project stands. Use only what is actually true. */
export type ProjectStatus = "completed" | "in-progress" | "concept" | "design-completed" | "development-completed" | "live";

/**
 * Mandatory for anything shown under UI/UX: how far the product got.
 * A design is never presented as a live application unless it is "implemented".
 */
export type ProductStage = "concept" | "design-completed" | "prototype" | "in-development" | "implemented";

/** Only "published" projects are built. Everything else is private. */
export type Publication = "draft" | "published" | "hidden" | "restricted";

/** Publishing requires "granted" (client work) or "not-required" (own work). */
export type Permission = "granted" | "not-required" | "pending";

export type Text = string | string[];

/** A static import (`import shot from "./shot.png"`) or a path under /public. */
export type ImageSource = StaticImageData | string;

export type Device = "desktop" | "tablet" | "mobile";

/**
 * One media asset. Its presentation role comes from the field it is placed in
 * (e.g. `product.wireframes`, `website.responsive`); display order is array order.
 */
export type MediaItem = {
  kind?: "image" | "video";
  /** Image: static import or /public path. Video: /public path (e.g. "/work/slug/demo.mp4"). */
  src: ImageSource;
  /** Describe what the image shows. Required. */
  alt: string;
  caption?: string;
  /** Required for /public string paths; static imports carry their own. */
  width?: number;
  height?: number;
  /** Higher-resolution version for the lightbox. */
  full?: ImageSource;
  /** Video poster frame. */
  poster?: ImageSource;
  /** Marks screens in responsive / product compositions. */
  device?: Device;
  /** CSS object-position used when an image is cropped, e.g. "top" or "50% 30%". */
  focus?: string;
  /** "contain" never crops (artwork, logos). Defaults per context. */
  fit?: "cover" | "contain";
  /** Background shown around contained artwork and logos. */
  ground?: string;
  /** A full-page screenshot: shown in a scrollable frame. */
  long?: boolean;
};

export type Colour = { name: string; hex: string; note?: string };
export type Typeface = { family: string; role?: string; specimen?: string; weights?: string[] };

export type Contribution = {
  /** e.g. "UI/UX design", "Frontend development", "Brand identity". */
  area: string;
  /** Verified person or team. Never reassign someone else's work. */
  by: string;
  detail?: string;
};

export type Credit = { role: string; name: string };

export type ProjectLink = {
  kind: "live" | "figma" | "prototype" | "repository" | "guidelines" | "other";
  url: string;
  label?: string;
};

type ProjectBase = {
  /* ---- identity ---- */
  id: string;
  slug: string;
  title: string;
  discipline: Discipline;
  /** Other disciplines whose filters list this project (same canonical page). */
  alsoIn?: Discipline[];
  subcategories: Subcategory[];

  /* ---- publication ---- */
  publication: Publication;
  permission: Permission;
  featured?: boolean;
  /** Lower numbers come first. */
  order: number;

  /* ---- facts ---- */
  /** Optional: omit to make no claim about who the work was for. */
  projectType?: ProjectType;
  status: ProjectStatus;
  /** Required whenever the project is shown under UI/UX. */
  stage?: ProductStage;
  year?: number;
  month?: number;
  /** Only when the client agreed to be named. */
  client?: string;
  services?: string[];
  /** Verified tools and technologies only. */
  tools?: string[];
  contributions?: Contribution[];
  credits?: Credit[];
  links?: ProjectLink[];
  related?: string[];

  /* ---- story ---- */
  /** One or two sentences: cards, page intro, meta description. */
  summary: string;
  overview?: Text;
  /** Verified results only. */
  outcome?: Text;

  /* ---- media ---- */
  /** Card image and share image. */
  cover?: MediaItem;
  /** Detail-page hero. Falls back to the cover, then to a typographic plate. */
  hero?: MediaItem;
  /** Colours for the typographic plate when there is no imagery. */
  theme?: { background: string; foreground: string; accent?: string };
  plateLine?: string;

  seo?: { title?: string; description?: string };

  /** Editorial notes for the studio. Never rendered; printed as build warnings. */
  review?: string[];
};

export type WebsiteProject = ProjectBase & {
  discipline: "websites";
  website?: {
    brief?: Text;
    problem?: Text;
    objectives?: string[];
    approach?: Text;
    process?: { title: string; body: string }[];
    features?: { title: string; body: string; media?: MediaItem }[];
    /** Final visual presentation: page screenshots, full-page captures. */
    pages?: MediaItem[];
    /** Device-tagged screenshots for the responsive showcase. */
    responsive?: MediaItem[];
    videos?: MediaItem[];
    /** Set only after checking the live site allows embedding. */
    allowEmbed?: boolean;
  };
};

export type ProductDesignProject = ProjectBase & {
  discipline: "ui-ux";
  stage: ProductStage;
  product?: {
    background?: Text;
    problem?: Text;
    users?: { name: string; description: string }[];
    objectives?: string[];
    approach?: Text;
    /** Only when research actually took place. */
    research?: { summary: Text; media?: MediaItem[] };
    flows?: MediaItem[];
    architecture?: MediaItem[];
    wireframes?: MediaItem[];
    exploration?: MediaItem[];
    visualDirection?: { body?: Text; palette?: Colour[]; typefaces?: Typeface[]; media?: MediaItem[] };
    designSystem?: { body?: Text; media?: MediaItem[] };
    /** Final interface designs, tagged by device. */
    screens?: MediaItem[];
    prototype?: { video?: MediaItem; note?: string };
    decisions?: { title: string; rationale: string; media?: MediaItem }[];
    comparisons?: { before: MediaItem; after: MediaItem; caption?: string }[];
  };
};

export type GraphicDesignProject = ProjectBase & {
  discipline: "graphic-design";
  graphic?: {
    brief?: Text;
    objective?: Text;
    direction?: Text;
    artwork?: MediaItem[];
    variations?: MediaItem[];
    palette?: Colour[];
    typefaces?: Typeface[];
    logos?: MediaItem[];
    applications?: MediaItem[];
    mockups?: MediaItem[];
    campaign?: MediaItem[];
    supporting?: MediaItem[];
    decisions?: string[];
  };
};

export type Project = WebsiteProject | ProductDesignProject | GraphicDesignProject;
