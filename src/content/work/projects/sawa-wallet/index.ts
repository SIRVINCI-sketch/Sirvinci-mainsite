import type { ProductDesignProject } from "../../types";
import wireframes1 from "./wireframes-1.png";
import wireframes2 from "./wireframes-2.png";
import unlock from "./unlock.png";
import home from "./home.png";
import swap from "./swap.png";
import settings from "./settings.png";

/**
 * Source: portfolio slides 5–6 (public/brand/figma-designs). The notebook is
 * labelled “Sawa Wireframe”; SAWA Wallet is named as a fintech startup on the
 * studio's public waitlist site. The profile screen is deliberately omitted
 * because it shows a personal email address.
 */
export const sawaWallet: ProductDesignProject = {
  id: "scs-0202",
  slug: "sawa-wallet",
  title: "SAWA Wallet",
  discipline: "ui-ux",
  subcategories: ["mobile-app-design"],

  publication: "published",
  permission: "not-required",
  order: 9,

  status: "design-completed",
  stage: "design-completed",
  services: ["UI/UX design", "Wireframing"],

  summary:
    "A dark-mode crypto wallet for SAWA Wallet: passcode unlock, a portfolio home with send, receive, pay and utility actions, token swap and security settings.",
  overview:
    "Every screen sits on a near-black ground with a single green accent for confirmation and progress, keeping balances and actions legible while giving the wallet a calm, secure feel.",

  contributions: [{ area: "UI/UX design", by: "SIRVINCI Creative Studio" }],

  product: {
    wireframes: [
      { src: wireframes1, alt: "Notebook wireframes including profile, send, receive and utility screens", caption: "Paper wireframes: profile, send, receive and utility." },
      { src: wireframes2, alt: "Notebook wireframes: splash, login, home, swap, card and buy screens", caption: "Paper wireframes: splash, login, home, swap, card and buy." },
    ],
    screens: [
      { src: home, alt: "Wallet home: portfolio balance, send, receive, pay and utility actions, and an empty assets state", device: "mobile", caption: "Portfolio home" },
      { src: swap, alt: "Token swap screen from SOL to USDC with slippage options", device: "mobile", caption: "Swap" },
      { src: unlock, alt: "Passcode unlock screen with a numeric keypad and fingerprint option", device: "mobile", caption: "Unlock" },
      { src: settings, alt: "Settings: username, email authentication, wallet information, passcode, passkey and fingerprint", device: "mobile", caption: "Security settings" },
    ],
  },

  review: [
    "Design by the studio's lead designer (portfolio deck); credited publicly to the studio by request.",
    "Profile screen omitted: it displays a personal email address.",
    "Confirm stage: designs only so far, or has SAWA Wallet been built/launched?",
  ],
};
