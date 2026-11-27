import type { GraphicDesignProject } from "../../types";
import stillHungry from "./still-hungry.png";
import orderNeon from "./order-neon.png";
import orderFavourite from "./order-favourite.png";

/** Source: portfolio slide 30 (public/brand/normal-designs). Client work approved for publication. */
export const foodcourt: GraphicDesignProject = {
  id: "scs-0304",
  slug: "foodcourt",
  title: "FoodCourt",
  discipline: "graphic-design",
  subcategories: ["social-media"],

  publication: "published",
  permission: "granted",
  order: 14,

  projectType: "client",
  status: "completed",
  client: "FoodCourt",
  services: ["Social media design"],

  summary: "App-download posts for FoodCourt, a restaurant ordering app: bold red, big appetite-led headlines and a clear “download the app” close.",

  cover: { src: stillHungry, alt: "FoodCourt “Still Hungry?” post with a woman imagining a plate of food" },

  graphic: {
    artwork: [
      { src: stillHungry, alt: "“Still Hungry? FoodCourt has got you covered!” post", caption: "Still Hungry?" },
      { src: orderNeon, alt: "“Order your favorite meals” post in neon lettering with a woman ordering on her phone", caption: "Order your favourite meals (neon)" },
      { src: orderFavourite, alt: "“Order your favorite meals from your favorite restaurants on FoodCourt” post", caption: "Order your favourite meals" },
    ],
  },

  contributions: [{ area: "Graphic design", by: "SIRVINCI Creative Studio" }],

  review: ["Design by the studio's lead designer (portfolio deck); credited publicly to the studio by request. Client relationship and permission confirmed by the user on 2026-11-26."],
};
