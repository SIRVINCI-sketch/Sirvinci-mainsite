import type { WebsiteProject } from "../../types";
import hero from "./hero.jpg";
import philosophy from "./philosophy.jpg";
import practices from "./practices.jpg";
import breathe from "./breathe.jpg";
import community from "./community.jpg";
import mobileHero from "./mobile-hero.jpg";
import mobilePhilosophy from "./mobile-philosophy.jpg";

/** Sources: repository README and package.json, and the live site, captured 2026-11-26. */
export const yogaHut: WebsiteProject = {
  id: "scs-0104",
  slug: "yoga-hut",
  title: "Yoga Hut",
  discipline: "websites",
  subcategories: ["business-website"],

  publication: "published",
  permission: "granted",
  order: 10,

  status: "live",
  year: 2026,
  month: 3,
  services: ["Web design", "Front-end development"],
  tools: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Lenis"],

  summary:
    "A calm, minimal website for a yoga and wellness brand, built on generous white space, smooth motion and a restrained blue palette.",
  overview:
    "Yoga Hut is designed to feel like the practice it promotes: quiet, unhurried and precise. A full-screen hero, a philosophy statement, curated practices, an immersive parallax moment, community words and a closing invitation make up a single, flowing page.",

  links: [{ kind: "live", url: "https://yoga-hut.vercel.app" }],
  contributions: [{ area: "Design & development", by: "SIRVINCI Creative Studio" }],

  cover: { src: hero, alt: "Yoga Hut homepage hero: “Find Your Center.” over a yoga pose at sunset" },

  website: {
    approach: [
      "A four-colour palette from pale sky to deep navy, with Inter for all typography, keeps the page calm and legible.",
      "Scroll reveals, staggered text and small interactions are handled by Framer Motion, with Lenis providing inertia-based smooth scrolling.",
    ],
    features: [
      {
        title: "Curated practices",
        body: "Yoga classes, personal training and meditation sessions are introduced as three image-led cards.",
        media: { src: practices, alt: "“Curated Practices” section with three photographic cards" },
      },
      {
        title: "An immersive moment",
        body: "A full-width parallax section pauses the page with a single line: “Breathe. Release. Elevate.”",
        media: { src: breathe, alt: "Full-width parallax section: “Breathe. Release. Elevate.”" },
      },
    ],
    pages: [
      { src: philosophy, alt: "Philosophy statement: “We believe in the power of less.”", caption: "Philosophy" },
      { src: community, alt: "“Words from Our Community” section", caption: "Community" },
    ],
    responsive: [
      { src: hero, alt: "Yoga Hut homepage on desktop", device: "desktop" },
      { src: mobileHero, alt: "Yoga Hut homepage on a phone", device: "mobile" },
      { src: mobilePhilosophy, alt: "Philosophy section on a phone", device: "mobile" },
    ],
  },

  review: ["Development by the studio's developer; credited publicly to the studio by request."],
};
