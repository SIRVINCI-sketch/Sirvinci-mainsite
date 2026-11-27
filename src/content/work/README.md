# Portfolio content

Every project is a single typed record in `projects/<slug>/index.ts`, with its images in the same folder. The record's primary `discipline` chooses one of three presentation templates:

| `discipline` | Template | How it presents |
| --- | --- | --- |
| `"websites"` | `WebsiteCaseStudy` | An implemented digital experience. Desktop with mobile alongside, background → objectives → approach → process → features → final pages (full-page captures scroll in their frame) → responsive showcase → team and technology → live link (and an optional embedded preview). |
| `"ui-ux"` | `ProductDesignCaseStudy` | A product design case study. The **stage notice** comes first, then problem → users → objectives → approach → discovery → flows → information architecture → wireframes → exploration → visual direction → design system → final screens (desktop rail, mobile device row) → prototype → decisions → before/after. |
| `"graphic-design"` | `GraphicDesignCaseStudy` | An editorial exhibition. Hero artwork shown uncropped on its ground, a placard of facts, then numbered figures: final artwork (masonry, native proportions) → variations → colour → typography → logo variations on their grounds → applications → mockups → adaptations (the `campaign` field). |

Every content field is optional except the identity and publication fields. **A section only appears when it has content.** Section numbers close up, so a project never shows an empty heading or placeholder copy.

## Rules the build enforces

`validate.ts` runs on every build and **fails the build** when:

- a slug is malformed or duplicated, or an id is duplicated;
- a project is `published` while `permission` is still `"pending"`;
- a project appears under UI/UX (as its discipline or in `alsoIn`) without a `stage`;
- a subcategory doesn't belong to the project's disciplines;
- any image is missing `alt` text, or a `/public` path image has no `width`/`height`;
- a link isn't `https://`, or `allowEmbed` is set without a live link;
- `related` points to a project that doesn't exist.

The `review` notes on each project are printed as build warnings and never shown on the site. Use them for anything that still needs confirming.

## Publication controls

| Field | Values | Effect |
| --- | --- | --- |
| `publication` | `draft` · `published` · `hidden` · `restricted` | Only `published` is built. Anything else has no page, no listing and no sitemap entry. |
| `permission` | `granted` · `not-required` · `pending` | `pending` can never be published. |
| `featured` | `true` | Shown in the homepage Selected Work grid. |
| `order` | number | Lower numbers come first everywhere. |
| `alsoIn` | other disciplines | The same canonical page also appears under those filters. |

## Honesty fields

- `projectType`: `client` · `internal` · `concept` · `personal` · `collaborative`.
- `status`: `completed` · `in-progress` · `concept` · `design-completed` · `development-completed` · `live`. Use only what is true.
- `stage` (required under UI/UX): `concept` · `design-completed` · `prototype` · `in-development` · `implemented`. Every UI/UX card and page shows it, and only `implemented` reads as a working product.
- `contributions`: one entry per area, e.g. `{ area: "UI/UX design", by: "Lead designer" }` and `{ area: "Frontend development", by: "…" }`. Never attribute one person's work to another. Use `detail` for nuance ("Implemented from the lead designer's designs").
- `tools` and `outcome`: verified information only.

## Where the current work came from

- **Websites:** genuine screenshots of each live site, captured in a real browser on 2026-11-26. They are 2× desktop frames (2880×1800) and 3× mobile frames (1170×2532), taken section by section while scrolling. Facts come from each repository's README, design notes and package.json.
- **UI/UX and graphic design:** individual screens and artworks cropped from the portfolio slide exports in `/design-sources` (1366×768 slides), with the deck background and name labels removed. These sources are low resolution (most flyers are about 400px wide). Galleries pick their density so pieces display near native size, but **replacing them with the original exports will make them noticeably sharper**: drop a higher-resolution file over the same filename.
- `/design-sources` is deliberately outside `/public`, so it is never served. See its README.

## Assets

Put images beside the record and **import** them. Imports get width, height and a blur placeholder automatically, and Next.js serves AVIF/WebP at responsive sizes:

```
src/content/work/projects/acme-store/
  index.ts
  cover.jpg            ← card + share image (≥ 2400px wide)
  home-desktop.jpg
  home-mobile.png
  ...
```

Keep the originals at full resolution (2400–3200px on the long edge for screens and artwork). Videos can't be imported. Place them in `public/work/<slug>/` and reference them by path, with a `poster` image.

Useful media fields:

- `device` (`desktop` · `tablet` · `mobile`): which frame a screen is shown in.
- `long: true`: marks a full-page screenshot, which scrolls inside its frame.
- `fit: "contain"` and `ground: "#hex"`: never crops (artwork, logos) and shows it on a coloured mount.
- `focus: "top"`: the crop anchor on cards.
- `full`: a higher-resolution file used in the lightbox.
- `caption`: shown under the figure and in the lightbox.

## 1. Adding a website project

```ts
// src/content/work/projects/acme-store/index.ts
import type { WebsiteProject } from "../../types";
import cover from "./cover.jpg";
import home from "./home-desktop.jpg";
import homeMobile from "./home-mobile.png";
import fullPage from "./home-fullpage.jpg";

export const acmeStore: WebsiteProject = {
  id: "scs-0002",
  slug: "acme-store",
  title: "Acme Store",
  discipline: "websites",
  subcategories: ["e-commerce"],
  publication: "draft",              // → "published" once approved
  permission: "pending",             // → "granted" once the client agrees
  featured: true,
  order: 2,
  projectType: "client",
  status: "live",
  year: 2026,
  month: 3,
  client: "Acme Ltd",                // only if they agreed to be named
  services: ["Web design", "Development"],
  tools: ["Next.js", "Shopify"],     // verified only
  summary: "One or two sentences on what was built and for whom.",
  links: [{ kind: "live", url: "https://acme.example" }],
  contributions: [
    { area: "UI/UX design", by: "Name" },
    { area: "Development", by: "Name" },
  ],
  cover: { src: cover, alt: "Acme Store homepage on desktop", focus: "top" },
  website: {
    brief: "…",
    objectives: ["…", "…"],
    features: [{ title: "Checkout", body: "…", media: { src: home, alt: "…" } }],
    pages: [{ src: fullPage, alt: "Full homepage", long: true }],
    responsive: [
      { src: home, alt: "Homepage on desktop", device: "desktop" },
      { src: homeMobile, alt: "Homepage on mobile", device: "mobile" },
    ],
    // allowEmbed: true,  // only after checking the live site loads in an iframe
  },
};
```

## 2. Adding a UI/UX project

```ts
import type { ProductDesignProject } from "../../types";
import dash from "./dashboard.png";
import m1 from "./mobile-home.png";
import wf from "./wireframe-home.png";

export const ledgerApp: ProductDesignProject = {
  id: "scs-0003",
  slug: "ledger-app",
  title: "Ledger",
  discipline: "ui-ux",
  subcategories: ["mobile-app-design", "dashboard-design"],
  publication: "draft",
  permission: "pending",
  order: 3,
  projectType: "concept",
  status: "design-completed",
  stage: "prototype",                // required: how far the product got
  year: 2025,
  summary: "…",
  links: [{ kind: "prototype", url: "https://www.figma.com/proto/…" }], // public links only
  contributions: [{ area: "UI/UX design", by: "Lead designer" }],
  product: {
    problem: "…",
    users: [{ name: "Small-business owners", description: "…" }], // only if documented
    wireframes: [{ src: wf, alt: "Home screen wireframe" }],
    screens: [
      { src: dash, alt: "Dashboard overview", device: "desktop" },
      { src: m1, alt: "Mobile home", device: "mobile" },
    ],
    decisions: [{ title: "…", rationale: "…" }],
    // research: only if research actually took place
  },
};
```

Without a `cover`, the card composes itself from the first desktop screen plus a phone, or from up to three phones.

## 3. Adding a graphic design project

```ts
import type { GraphicDesignProject } from "../../types";
import poster from "./poster-a.jpg";
import logo from "./logo-primary.png";
import logoRev from "./logo-reversed.png";

export const northFestival: GraphicDesignProject = {
  id: "scs-0004",
  slug: "north-festival",
  title: "North Festival",
  discipline: "graphic-design",
  subcategories: ["brand-identity", "posters-flyers"],
  publication: "draft",
  permission: "pending",
  order: 4,
  projectType: "client",
  status: "completed",
  year: 2024,
  summary: "…",
  cover: { src: poster, alt: "Festival poster", fit: "contain", ground: "#e8e8ee" },
  graphic: {
    brief: "…",
    artwork: [{ src: poster, alt: "Main poster", caption: "A2 poster" }],  // mixed ratios welcome
    palette: [{ name: "North Red", hex: "#C8452B" }],
    typefaces: [{ family: "…", role: "Display" }],
    logos: [
      { src: logo, alt: "Primary logo", ground: "#f4f4f4", caption: "Primary" },
      { src: logoRev, alt: "Reversed logo", ground: "#010070", caption: "Reversed" },
    ],
    applications: [/* … */],
  },
};
```

## 4. Register it

In [index.ts](index.ts), import the project and add it to `allProjects`. Run `npm run build`: the validator checks the record, and the project appears once `publication` is `"published"`.

**Multi-discipline work:** keep one record and set `alsoIn`. For example, a UI/UX project that was also built becomes `discipline: "ui-ux"`, `alsoIn: ["websites"]`, `stage: "implemented"`, with `contributions` naming the designer and the developer separately. It shows under both filters and links to the same page.
