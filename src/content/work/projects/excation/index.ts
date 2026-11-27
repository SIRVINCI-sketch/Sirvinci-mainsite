import type { GraphicDesignProject } from "../../types";
import escapeToParadise from "./escape-to-paradise.png";
import travelTheWorld from "./travel-the-world.png";
import adventureCalling from "./adventure-calling.png";
import packYourDreams from "./pack-your-dreams.png";
import wanderMore from "./wander-more.png";
import betterTogether from "./better-together.png";
import beautyOfTheWorld from "./beauty-of-the-world.png";

/** Source: portfolio slides 25–27 (public/brand/normal-designs). Client work approved for publication. */
export const excation: GraphicDesignProject = {
  id: "scs-0302",
  slug: "excation",
  title: "excation",
  discipline: "graphic-design",
  subcategories: ["social-media"],

  publication: "published",
  permission: "granted",
  order: 8,

  projectType: "client",
  status: "completed",
  client: "excation",
  services: ["Social media design"],

  summary:
    "A series of social media posts for excation, a travel booking brand: seven posts built on one deep-blue system with yellow highlights.",
  overview:
    "Every post shares the same ingredients, a saturated blue ground, bold sans-serif headlines with one yellow phrase, and a cut-out travel collage, so the series reads as one voice across very different scenes.",

  cover: { src: escapeToParadise, alt: "excation “Escape to Paradise” post: world landmarks rising from a globe on deep blue" },

  graphic: {
    artwork: [
      { src: escapeToParadise, alt: "“Escape to Paradise” post with landmarks on a globe", caption: "Escape to Paradise" },
      { src: packYourDreams, alt: "“Pack Your Dreams with excation” post with landmarks rising from a suitcase", caption: "Pack Your Dreams" },
      { src: travelTheWorld, alt: "“Travel the World with excation!” post with a cluster of travel photographs", caption: "Travel the World" },
      { src: adventureCalling, alt: "“Your Next Adventure is Calling!” post with a hiker above a coastline", caption: "Your Next Adventure" },
      { src: wanderMore, alt: "“Wander More, Worry Less!” post with a loaded off-road vehicle", caption: "Wander More, Worry Less" },
      { src: betterTogether, alt: "“Adventure is Better Together!” post with a couple walking with luggage", caption: "Better Together" },
      { src: beautyOfTheWorld, alt: "“Get Lost in the Beauty of the World” post with landmarks on an aeroplane in the clouds", caption: "Beauty of the World" },
    ],
  },

  contributions: [{ area: "Graphic design", by: "SIRVINCI Creative Studio" }],

  review: ["Design by the studio's lead designer (portfolio deck); credited publicly to the studio by request. Client relationship and permission confirmed by the user on 2026-11-26. Year not shown in the source; add if known."],
};
