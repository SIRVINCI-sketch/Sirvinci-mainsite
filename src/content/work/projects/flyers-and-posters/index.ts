import type { GraphicDesignProject } from "../../types";
import trophyWorldCup from "./trophy-world-cup.png";
import trophyStadium from "./trophy-stadium.png";
import tilalStores from "./tilal-stores.png";
import rmd from "./rmd.png";
import qingMadi from "./qing-madi.png";
import jarvis from "./jarvis.png";
import benueForexSummit from "./benue-forex-summit.png";
import kingdomMarriage from "./kingdom-marriage.png";
import veritasApparel from "./veritas-apparel.png";

/**
 * Source: portfolio slides 16, 20, 22, 23 and 29 (public/brand/normal-designs).
 * A curated selection; client work approved for publication. Pieces carrying
 * private individuals' phone numbers or event details, and one with
 * placeholder text, were left out.
 */
export const flyersAndPosters: GraphicDesignProject = {
  id: "scs-0306",
  slug: "flyers-and-posters",
  title: "Flyers & Posters",
  discipline: "graphic-design",
  subcategories: ["posters-flyers", "social-media"],

  publication: "published",
  permission: "granted",
  order: 15,

  projectType: "client",
  status: "completed",
  services: ["Flyer design", "Poster design", "Outdoor design"],

  summary: "A selection of flyers, posters and outdoor artwork across drinks, retail, events and editorial portraits.",

  cover: { src: trophyWorldCup, alt: "Trophy lager World Cup flyer: a bottle on the centre circle of a football pitch" },

  graphic: {
    artwork: [
      { src: trophyWorldCup, alt: "Trophy lager flyer: “Your Trophy. Your World Cup.” with a bottle on a pitch", caption: "Trophy lager, International Breweries" },
      { src: trophyStadium, alt: "Trophy lager flyer with a bottle above a floodlit stadium", caption: "Trophy lager, International Breweries" },
      { src: tilalStores, alt: "Tilal Stores flyer: “Every Receipt Tells a Story.” with a hand holding a receipt over a shopping cart", caption: "Tilal Stores" },
      { src: rmd, alt: "Black-and-white editorial portrait poster of RMD, Richard Mofe-Damijo", caption: "RMD: editorial portrait" },
      { src: qingMadi, alt: "Editorial poster for the singer Qing Madi in blue and white", caption: "Qing Madi: editorial portrait" },
      { src: jarvis, alt: "Red editorial poster for the creator Jarvis with lollipops", caption: "Jarvis: editorial portrait" },
      { src: benueForexSummit, alt: "Benue Forex Mastery Summit 2025 event flyer with speaker line-up", caption: "Benue Forex Mastery Summit 2025" },
      { src: kingdomMarriage, alt: "“Grace for Kingdom Marriage” event flyer with a red rose heart", caption: "Grace for Kingdom Marriage" },
    ],
    mockups: [{ src: veritasApparel, alt: "Veritas Apparel billboard mockup: “Timeless style. Modern you.”", caption: "Veritas Apparel billboard mockup" }],
  },

  contributions: [{ area: "Graphic design", by: "SIRVINCI Creative Studio" }],

  review: [
    "Design by the studio's lead designer (portfolio deck); credited publicly to the studio by request. Client work and permission confirmed by the user on 2026-11-26.",
    "Left out: Diamond Reserve (placeholder lorem ipsum), Valentine packages and 50th birthday (private phone number / event details), LinkedIn 10K and Ikechukwu Elvis birthday (private individuals), Vinci Studio (studio's own photography service), Apostle Joshua Selman birthday tribute.",
  ],
};
