import type { GraphicDesignProject } from "../../types";
import brandBoard from "./brand-board.png";
import logo from "./logo.png";
import pattern from "./pattern.png";
import tote from "./tote.png";
import doorHanger from "./door-hanger.png";
import instagram from "./instagram.png";
import businessCard from "./business-card.png";

/** Source: portfolio slide 31 (public/brand/normal-designs). Client work approved for publication. */
export const jemimaDamina: GraphicDesignProject = {
  id: "scs-0305",
  slug: "jemima-damina",
  title: "Jemima Damina",
  discipline: "graphic-design",
  subcategories: ["brand-identity", "logo-design"],

  publication: "published",
  permission: "granted",
  featured: true,
  order: 5,

  projectType: "client",
  status: "completed",
  client: "Jemima Damina",
  services: ["Brand identity", "Logo design", "Brand applications"],

  summary: "A personal brand identity for Jemima Damina: a JD monogram and wordmark in cream on deep brown, carried into a repeat pattern and everyday applications.",

  cover: { src: logo, alt: "Jemima Damina logo: JD monogram and wordmark in cream on brown", fit: "contain", ground: "#3b1b0b" },
  hero: { src: brandBoard, alt: "Jemima Damina brand board: logo, tote bag, Instagram profile, door hanger, pattern and business card", ground: "#0d0c2b" },

  graphic: {
    logos: [{ src: logo, alt: "JD monogram with the Jemima Damina wordmark", ground: "#3b1b0b", caption: "Primary lockup" }],
    variations: [{ src: pattern, alt: "Repeat pattern of circular JD monogram badges", caption: "Monogram pattern" }],
    applications: [
      { src: tote, alt: "Brown tote bag printed with the circular JD badge", caption: "Tote bag" },
      { src: doorHanger, alt: "“Do Not Disturb” door hanger with the monogram pattern", caption: "Door hanger" },
      { src: instagram, alt: "Phone showing the Jemima Damina Instagram profile with branded highlights", caption: "Instagram profile" },
      { src: businessCard, alt: "Brown business card with the JD wordmark", caption: "Business card" },
    ],
  },

  contributions: [{ area: "Brand identity", by: "SIRVINCI Creative Studio" }],

  review: ["Design by the studio's lead designer (portfolio deck); credited publicly to the studio by request. Client relationship and permission confirmed by the user on 2026-11-26."],
};
