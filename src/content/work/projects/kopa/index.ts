import type { ProductDesignProject } from "../../types";
import wireframes from "./wireframes.png";
import onboarding from "./onboarding.png";
import createAccount from "./create-account.png";
import home from "./home.png";
import insights from "./insights.png";

/** Source: portfolio slides 7–8 (public/brand/figma-designs). Describes what the designs show only. */
export const kopa: ProductDesignProject = {
  id: "scs-0203",
  slug: "kopa",
  title: "KOPA",
  discipline: "ui-ux",
  subcategories: ["mobile-app-design"],

  publication: "published",
  permission: "not-required",
  order: 7,

  status: "design-completed",
  stage: "design-completed",
  services: ["UI/UX design", "Wireframing"],

  seo: { description: "KOPA, a personal finance app that talks like its users: spending by category, recent transactions and plain-language insights." },
  summary:
    "A personal finance app that talks like its users: “No more money wahala. Track am, understand am, grow am with KOPA.” Spending by category, recent transactions and plain-language insights.",
  overview:
    "KOPA pairs friendly Nigerian Pidgin copy with a clear green interface. The home screen leads with balance and today’s spending, breaks spending into categories, and lists recent transactions; an insights screen turns the numbers into short, readable observations.",

  contributions: [{ area: "UI/UX design", by: "SIRVINCI Creative Studio" }],

  product: {
    wireframes: [
      { src: wireframes, alt: "Hand-drawn KOPA wireframes on lined paper, starting from the KOPA onboarding screen and create account", caption: "Paper wireframes." },
    ],
    screens: [
      { src: onboarding, alt: "Onboarding: “No more money wahala” with a smiling man holding cash and an “Oya, let’s go” button", device: "mobile", caption: "Onboarding" },
      { src: home, alt: "Home: total balance, today’s spending, category breakdown and recent transactions", device: "mobile", caption: "Home" },
      { src: insights, alt: "Insights: food spending, weekend spending and transport trends", device: "mobile", caption: "Insights" },
      { src: createAccount, alt: "Create account form: name, email, phone and password, with an “Oya, you don set!” button", device: "mobile", caption: "Create account" },
    ],
  },

  review: ["Design by the studio's lead designer (portfolio deck); credited publicly to the studio by request.", "Confirm stage and whether KOPA was a client brief or a studio concept."],
};
