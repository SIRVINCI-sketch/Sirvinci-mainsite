import type { WebsiteProject } from "../../types";
import hero from "./hero.jpg";
import story from "./story.jpg";
import collection from "./collection.jpg";
import propertyExperience from "./property-experience.jpg";
import propertyInMotion from "./property-in-motion.jpg";
import mobileHero from "./mobile-hero.jpg";
import mobileCollection from "./mobile-collection.jpg";

/** Sources: repository README and package.json (GitHub), Vercel project, and the live site, captured 2026-11-26. */
export const lebronxRealEstate: WebsiteProject = {
  id: "scs-0103",
  slug: "lebronx-real-estate",
  title: "LeBronx Real Estate",
  discipline: "websites",
  subcategories: ["business-website"],

  publication: "published",
  permission: "granted",
  featured: true,
  order: 6,

  status: "live",
  year: 2026,
  month: 9,
  client: "Fumaybelt Luxury Homes",
  services: ["Web design", "Front-end development"],
  tools: ["Next.js", "React", "TypeScript", "Tailwind CSS"],

  summary:
    "An editorial property showcase for Lagos residential architecture, designed as a brand experience rather than a generic listings site.",
  overview:
    "LeBronx guides visitors through a curated journey: discovery, property exploration, brand confidence and, finally, an enquiry in context. Architecture, compound arrival, landscaping and setting lead the visual hierarchy.",

  links: [{ kind: "live", url: "https://lebronx-real-estate.vercel.app" }],
  contributions: [{ area: "Design & development", by: "SIRVINCI Creative Studio" }],

  cover: { src: hero, alt: "LeBronx homepage hero: “Estate-led living for Lagos’s most discerning buyers” over a white villa", focus: "top" },

  website: {
    brief:
      "Show how high-end Lagos residential architecture, estate settings and property storytelling can be expressed through a modern web experience.",
    features: [
      {
        title: "A homepage that tells a story",
        body: "A spatial hero, a scroll-driven stacked-card sequence, an editorial property story, a cinematic video moment and featured collection cards lead into a contextual enquiry.",
        media: { src: story, alt: "“Quiet confidence, architecturally considered” section with property photography" },
      },
      {
        title: "A searchable property catalogue",
        body: "The collection grid supports live search, filtering by area and property type, status badges, a residence counter and empty states.",
        media: { src: collection, alt: "“Selected residences” collection cards with prices and specifications" },
      },
      {
        title: "Generated property detail pages",
        body: "Each residence has a statically generated page with a specification summary, a full-screen gallery with keyboard navigation, a fact sheet, an enquiry form that keeps the property in context, and related residences.",
      },
    ],
    pages: [
      { src: propertyExperience, alt: "“A property experience designed for clarity and calm” section", caption: "Property experience" },
      { src: propertyInMotion, alt: "Full-width “A property moment, revealed with pace and intention” section", caption: "Property in motion" },
    ],
    responsive: [
      { src: hero, alt: "LeBronx homepage on desktop", device: "desktop" },
      { src: mobileHero, alt: "LeBronx homepage on a phone", device: "mobile" },
      { src: mobileCollection, alt: "Property card on a phone", device: "mobile" },
    ],
  },

  review: [
    "README describes the site as a concept presentation for Fumaybelt Luxury Homes with fictional listings; the case study avoids presenting listings as real. User asked not to label projects as concept or client.",
    "Development by the studio's developer; credited publicly to the studio by request.",
  ],
};
