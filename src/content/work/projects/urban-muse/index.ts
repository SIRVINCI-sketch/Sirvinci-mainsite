import type { WebsiteProject } from "../../types";
import hero from "./hero.jpg";
import philosophy from "./philosophy.jpg";
import curatedEdit from "./curated-edit.jpg";
import archive from "./archive.jpg";
import manifesto from "./manifesto.jpg";
import concierge from "./concierge.jpg";
import mobileHero from "./mobile-hero.jpg";
import mobilePhilosophy from "./mobile-philosophy.jpg";

/** Sources: repository (package.json, DESIGN.md, src/pages) and the live site, captured 2026-11-26. */
export const urbanMuse: WebsiteProject = {
  id: "scs-0102",
  slug: "urban-muse",
  title: "Urban Muse",
  discipline: "websites",
  subcategories: ["business-website"],

  publication: "published",
  permission: "granted",
  featured: true,
  order: 4,

  status: "live",
  year: 2026,
  month: 3,
  services: ["Web design", "Front-end development"],
  tools: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "React Router"],

  summary:
    "An editorial website for a fashion house, built around the idea of “The Digital Atelier”: asymmetric layouts, extreme type scale and photography given room to breathe.",
  overview:
    "Urban Muse treats the site as a gallery rather than a store. Large serif headlines, generous negative space and full-bleed photography carry the brand across the homepage, collections, atelier, concierge and product pages.",

  links: [{ kind: "live", url: "https://urban-muse-omega.vercel.app" }],
  contributions: [{ area: "Design & development", by: "SIRVINCI Creative Studio" }],

  cover: { src: hero, alt: "Urban Muse homepage hero: “We Build Beyond Sight” over editorial fashion photography", focus: "top" },

  website: {
    approach: [
      "The design system, “The Editorial Monolith”, rejects the templated look of e-commerce. Charcoal black and warm off-white do most of the work, with a copper accent reserved for calls to action.",
      "Sections are separated by tonal shifts in the background rather than 1px borders, and the navigation uses a translucent, blurred surface so photography shows through.",
      "Newsreader, a high-contrast serif, sets the headlines; Manrope handles body copy and uppercase labels.",
    ],
    features: [
      {
        title: "A curated edit, not a product grid",
        body: "Featured pieces are presented editorially, with one large image leading and supporting pieces alongside.",
        media: { src: curatedEdit, alt: "“The Curated Edit” section with a featured gown and supporting garments" },
      },
      {
        title: "Dedicated pages for each part of the house",
        body: "Beyond the homepage, the site has collections, atelier, concierge and individual product pages, connected with client-side routing.",
      },
    ],
    pages: [
      { src: philosophy, alt: "Philosophy section: “We do not follow seasons. We curate permanence.”", caption: "Brand philosophy" },
      { src: archive, alt: "“The Archive” section with collection imagery", caption: "The Archive" },
      { src: manifesto, alt: "Full-width manifesto quote on black", caption: "Manifesto" },
      { src: concierge, alt: "“The Concierge Awaits” section and footer", caption: "Concierge and footer" },
    ],
    responsive: [
      { src: hero, alt: "Urban Muse homepage on desktop", device: "desktop" },
      { src: mobileHero, alt: "Urban Muse homepage on a phone", device: "mobile" },
      { src: mobilePhilosophy, alt: "Philosophy section on a phone", device: "mobile" },
    ],
  },

  review: ["Development by the studio's developer; credited publicly to the studio by request."],
};
