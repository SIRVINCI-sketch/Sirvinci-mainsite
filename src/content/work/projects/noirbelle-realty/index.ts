import type { GraphicDesignProject } from "../../types";
import homeSweetHome from "./home-sweet-home.png";
import dreamHome from "./dream-home.png";
import yourWallet from "./your-wallet.png";

/** Source: portfolio slide 24 (public/brand/normal-designs). Client work approved for publication. */
export const noirbelleRealty: GraphicDesignProject = {
  id: "scs-0303",
  slug: "noirbelle-realty",
  title: "Noirbelle Realty",
  discipline: "graphic-design",
  subcategories: ["social-media"],

  publication: "published",
  permission: "granted",
  order: 12,

  projectType: "client",
  status: "completed",
  client: "Noirbelle Realty",
  services: ["Social media design"],

  summary: "Property social posts for Noirbelle Realty, presenting affordable housing in Abuja with warm orange accents and clean, open compositions.",

  cover: { src: dreamHome, alt: "Noirbelle Realty “Unlock your Dream Home” post: a hand opening doors onto a city skyline" },

  graphic: {
    artwork: [
      { src: homeSweetHome, alt: "“Home Sweet Home” post with a parent and child walking through a doorway in a field", caption: "Home Sweet Home" },
      { src: dreamHome, alt: "“Unlock your Dream Home” post with a ₦20M Airport Road, Abuja listing tag", caption: "Unlock your Dream Home" },
      { src: yourWallet, alt: "“Your Home, Your Wallet!” post with a house standing on a wallet of cash", caption: "Your Home, Your Wallet" },
    ],
  },

  contributions: [{ area: "Graphic design", by: "SIRVINCI Creative Studio" }],

  review: ["Design by the studio's lead designer (portfolio deck); credited publicly to the studio by request. Client relationship and permission confirmed by the user on 2026-11-26."],
};
