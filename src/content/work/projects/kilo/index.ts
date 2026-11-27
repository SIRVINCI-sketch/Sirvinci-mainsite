import type { ProductDesignProject } from "../../types";
import wireframes from "./wireframes.png";
import splash from "./splash.png";
import onboarding from "./onboarding.png";
import verificationFilled from "./verification-filled.png";
import openOrder from "./open-order.png";
import pickup from "./pickup.png";
import delivered from "./delivered.png";
import mapStart from "./map-start.png";
import mapArrived from "./map-arrived.png";
import mapPickup from "./map-pickup.png";
import profile from "./profile.png";
import history from "./history.png";
import orderDetail from "./order-detail.png";

/**
 * Source: portfolio slides 0–4 (public/brand/figma-designs). KILO is named as
 * a logistics startup on the studio's public waitlist site. Everything below
 * describes what the designs show; no build or launch is claimed.
 */
export const kilo: ProductDesignProject = {
  id: "scs-0201",
  slug: "kilo",
  title: "KILO",
  discipline: "ui-ux",
  subcategories: ["mobile-app-design"],

  publication: "published",
  permission: "not-required",
  featured: true,
  order: 2,

  status: "design-completed",
  stage: "design-completed",
  services: ["UI/UX design", "Wireframing"],

  seo: { description: "A rider app for KILO, a pick-and-drop delivery service: verification, orders, pickup and drop-off on a route map, and order history." },
  summary:
    "A rider app for KILO, a pick-and-drop delivery service: verification, accepting orders, pickup and drop-off on a route map, and order history, shown with the early paper wireframes.",
  overview:
    "The rider’s day is designed as one clear loop: switch on, accept or decline an incoming order, collect the package, follow the route, confirm delivery. A single lime-green accent marks every primary action, so the next step is always obvious.",

  contributions: [{ area: "UI/UX design", by: "SIRVINCI Creative Studio" }],

  product: {
    wireframes: [
      {
        src: wireframes,
        alt: "Hand-drawn wireframes: splash, onboarding, phone number, OTP verification, home, send package, package details and summary screens",
        caption: "Paper wireframes: splash, onboarding, phone number, OTP verification, home, send package, package details and summary.",
      },
    ],
    screens: [
      { src: onboarding, alt: "Onboarding screen: “Pick & Drop — Delivery made easy” with a rider holding a package", device: "mobile", caption: "Onboarding" },
      { src: openOrder, alt: "Home screen with an open order, pickup and delivery addresses, accept and decline buttons", device: "mobile", caption: "Accept or decline an order" },
      { src: mapStart, alt: "Route map to the delivery address with a Start Trip button", device: "mobile", caption: "Start the trip" },
      { src: splash, alt: "KILO splash screen with the logo on lime green", device: "mobile", caption: "Splash" },
      { src: verificationFilled, alt: "Rider verification screen with a five-digit code entered", device: "mobile", caption: "Rider verification" },
      { src: pickup, alt: "New order details with pickup and delivery instructions and a Package Picked Up button", device: "mobile", caption: "Pickup details" },
      { src: mapPickup, alt: "Route map to the pickup address with a Package Picked Up button", device: "mobile", caption: "At pickup" },
      { src: mapArrived, alt: "Route map with an “I Have Arrived At Delivery Address” button", device: "mobile", caption: "Arrival" },
      { src: delivered, alt: "Order details with a Package Delivered button", device: "mobile", caption: "Delivery" },
      { src: history, alt: "Order history list with past deliveries", device: "mobile", caption: "Order history" },
      { src: orderDetail, alt: "In-progress order detail with sending and returning items", device: "mobile", caption: "Order detail" },
      { src: profile, alt: "Rider profile with account settings, change password and chat support", device: "mobile", caption: "Profile" },
    ],
  },

  review: [
    "Design by the studio's lead designer (portfolio deck); credited publicly to the studio by request.",
    "Confirm stage: designs only so far, or has the KILO app been built/launched?",
    "Slide 32 (normal-designs) shows a different delivery-app onboarding (POD / 'Earn on your terms'); confirm whether it is a newer KILO version before adding it.",
  ],
};
