import type { GraphicDesignProject } from "../../types";
import intenseWorship from "./intense-worship.png";
import ministeringWorshipTeam from "./ministering-worship-team.png";
import miracleService from "./miracle-service.png";
import worshipWarfareLive from "./worship-warfare-live.png";
import theMandate from "./the-mandate.png";
import firstTimers from "./first-timers.png";
import soundOfRevival from "./sound-of-revival.png";
import soundOfRevivalDay2 from "./sound-of-revival-day-2.png";
import liveGreen from "./live-green.png";
import billboard from "./billboard.png";
import brtBus from "./brt-bus.png";

/** Source: portfolio slides 17–19 and 28 (public/brand/normal-designs). Client work approved for publication. */
export const koinoniaGlobal: GraphicDesignProject = {
  id: "scs-0301",
  slug: "koinonia-global",
  title: "Koinonia Global",
  discipline: "graphic-design",
  subcategories: ["social-media", "posters-flyers"],

  publication: "published",
  permission: "granted",
  featured: true,
  order: 3,

  projectType: "client",
  status: "completed",
  year: 2025,
  client: "Koinonia Global",
  services: ["Event flyers", "Social media design", "Outdoor design"],

  seo: { description: "Event and social media artwork for Koinonia Global: weekly services, worship and revival series, and outdoor placements for The Mandate." },
  summary:
    "Event and social media artwork for Koinonia Global: weekly services, the Worship & Warfare and Sound of Revival series, and outdoor placements for The Mandate convention.",
  overview:
    "Each series has its own mood, from dramatic stone lettering and desert light for worship nights to high-contrast monochrome portraits for live sessions, while the Koinonia mark and social handles hold the whole body of work together.",

  cover: { src: intenseWorship, alt: "“Intense Worship” flyer with carved stone lettering, hanging bulbs and a desert landscape" },
  hero: { src: theMandate, alt: "“The Mandate” convention flyer: a globe of flags above the Moshood Abiola National Stadium", ground: "#e8e8ee" },

  graphic: {
    artwork: [
      { src: intenseWorship, alt: "“Intense Worship” flyer with carved stone lettering and two worship leaders", caption: "Intense Worship" },
      { src: ministeringWorshipTeam, alt: "“Ministering Worship Team” flyer with two ministers in a desert landscape", caption: "Ministering Worship Team" },
      { src: miracleService, alt: "“Apostle Joshua Selman is Live” Miracle Service flyer in black, white and gold", caption: "Miracle Service" },
      { src: worshipWarfareLive, alt: "Worship & Warfare flyer: “Apostle Joshua Selman is Live” in monochrome", caption: "Worship & Warfare" },
      { src: theMandate, alt: "“What country will you be joining us from?” flyer for The Mandate convention", caption: "The Mandate: General Assembly" },
      { src: firstTimers, alt: "“We welcome our first-timers” flyer with a family walking through open doors", caption: "Welcoming first-timers" },
      { src: soundOfRevival, alt: "The Sound of Revival flyer with a red and Union Flag treatment", caption: "The Sound of Revival" },
      { src: soundOfRevivalDay2, alt: "The Sound of Revival Day 2 evening session flyer with London backdrop", caption: "The Sound of Revival, Day 2" },
      { src: liveGreen, alt: "“Joshua Selman is Live” flyer in green with three poses", caption: "Live session" },
    ],
    mockups: [
      { src: billboard, alt: "The Mandate General Assembly poster shown on a roadside billboard mockup", caption: "Billboard mockup" },
      { src: brtBus, alt: "The Mandate General Assembly artwork shown on the back of a BRT bus mockup", caption: "Bus mockup" },
    ],
  },

  contributions: [{ area: "Graphic design", by: "SIRVINCI Creative Studio" }],

  review: ["Design by the studio's lead designer (portfolio deck); credited publicly to the studio by request. Client relationship and permission confirmed by the user on 2026-11-26."],
};
