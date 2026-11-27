/**
 * Site-wide content. Copy carried over from the previous site where it was
 * verified, tightened for the new structure. No invented claims or numbers.
 */

export const site = {
  name: "SIRVINCI Creative Studio",
  shortName: "SIRVINCI",
  tagline: "Ideas, executed.",
  disciplines: "Brand / Digital / Technology",
  email: "hellosirvinci@gmail.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sirvincistudio.com",
  description:
    "An independent creative studio in Abuja, Nigeria, working across brand identity, UI/UX and digital product design, and websites. Ideas, executed.",
  summary: "A creative studio for brands, products, and experiences with something to say.",
  /** What the studio does, in the words people search with. Used in the homepage title. */
  searchTitle: "Brand, UI/UX & Web Design in Abuja",
  /** Where the studio is based. Town level only: the studio has no public street address. */
  location: {
    label: "Gwagwalada, Abuja, Nigeria",
    locality: "Gwagwalada",
    region: "Federal Capital Territory",
    country: "NG",
  },
} as const;

/**
 * The studio's official social profiles. Each URL is added to the structured
 * data (schema.org `sameAs`), which helps search engines connect the profiles
 * to this website. Only add profiles the studio actually runs.
 */
export const socialProfiles: { label: string; handle: string; url: string }[] = [
  { label: "Instagram", handle: "@sirvincicreativestudio", url: "https://www.instagram.com/sirvincicreativestudio/" },
];

export const navigation = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Studio", href: "/studio" },
  { label: "Contact", href: "/contact" },
] as const;

export const cta = { label: "Start a project", href: "/contact" } as const;

export const home = {
  hero: {
    supporting:
      "We build identities, digital products, and experiences that give good ideas a clear form, and the means to move in the world.",
  },
  statement: "Not everything needs to be louder. Some things need to be clearer.",
  closing: {
    headline: "There is a better version of this idea.",
    body: "Let’s find it, give it form, and put it to work.",
  },
} as const;

export type Service = {
  id: string;
  title: string;
  shortLine: string;
  description: string;
  deliverables: string[];
  cta: string;
  need: string;
};

export const services: Service[] = [
  {
    id: "brand",
    title: "Brand identity & strategy",
    shortLine: "Give the business a point of view.",
    description:
      "We help businesses define how they want to be understood, then build the visual and verbal systems that make that position recognisable. The result is more than a mark: a coherent identity with room to grow.",
    deliverables: [
      "Brand discovery and positioning support",
      "Identity concepts",
      "Logo and wordmark systems",
      "Colour and typography",
      "Graphic language",
      "Brand guidelines",
      "Launch assets",
    ],
    cta: "Build an identity",
    need: "Brand identity",
  },
  {
    id: "digital-products",
    title: "UI/UX & digital product design",
    shortLine: "Make the complex feel clear.",
    description:
      "We design digital products around real tasks, user needs, and business objectives. From early flows to high-fidelity interfaces, we bring structure to the experience and consistency to the system behind it.",
    deliverables: [
      "Product discovery support",
      "User flows",
      "Information architecture",
      "Wireframes",
      "Interface design",
      "Clickable prototypes",
      "Design systems and components",
      "Developer handoff",
    ],
    cta: "Design a product",
    need: "Digital product",
  },
  {
    id: "websites",
    title: "Websites & digital experiences",
    shortLine: "Make the first interaction count.",
    description:
      "A website should help people understand who you are, what you offer, and what to do next. We shape the content, structure, and visual experience around that journey, with implementation considered from the start.",
    deliverables: [
      "Sitemap and page strategy",
      "Website copy direction",
      "Wireframes",
      "Responsive UI design",
      "Landing pages",
      "Product and company websites",
      "Developer-ready specifications",
      "Development support where scoped",
    ],
    cta: "Build a website",
    need: "Website",
  },
  {
    id: "technology",
    title: "Creative technology",
    shortLine: "When the idea needs more than a static frame.",
    description:
      "We explore practical ways design and technology can work together, from interactive experiences and prototypes to digital tools that help a service communicate or operate better. Scope is defined around the problem, not the novelty of the tool.",
    deliverables: [
      "Experience concepts",
      "Interactive prototypes",
      "Product requirements support",
      "Workflow and interface concepts",
      "Collaboration with development partners",
    ],
    cta: "Explore a possibility",
    need: "Creative technology",
  },
];

export const processSteps = [
  {
    title: "Listen",
    body: "We learn about the business, the audience, the ambition, and the constraints. We ask what success should look like and what is currently in the way.",
  },
  {
    title: "Define",
    body: "We align on the problem, scope, priorities, deliverables, and decision-makers. Assumptions become a shared direction.",
  },
  {
    title: "Design",
    body: "We explore routes, structure information, and develop the most promising direction: identity concepts, wireframes, prototypes, or interface systems.",
  },
  {
    title: "Refine",
    body: "Focused feedback, tied to the agreed objectives, improves the work. We keep the conversation anchored to what the project needs to achieve.",
  },
  {
    title: "Deliver",
    body: "We prepare the agreed assets, specifications, and handover materials. Where implementation is in scope, we coordinate the move from design to build.",
  },
] as const;

export const studio = {
  hero: {
    headline: "We make ideas legible.",
    intro:
      "SIRVINCI Creative Studio is an independent design and technology practice working across brand identity, UI/UX and digital product design, and websites. We bring strategy, design, and execution into the same conversation, so what an organisation says, shows, and builds feels like it belongs together.",
  },
  pointOfView: {
    headline: "Design is how the thinking becomes visible.",
    paragraphs: [
      "A logo can be attractive and still say very little. A website can be polished and still leave people lost. A product can be full of features and still feel difficult to use. We look beyond the surface to understand what the work needs to do, then design the system around that purpose.",
      "Our practice sits between clarity and character: enough structure to make things work, enough personality to make them matter.",
    ],
  },
  principles: [
    { title: "Clarity over clutter.", body: "We remove what competes with the message and strengthen what deserves attention." },
    { title: "Systems over isolated moments.", body: "Identities and experiences that stay coherent across touchpoints, teams, and time." },
    { title: "Usefulness with intention.", body: "Beauty matters. So does what happens after someone clicks, reads, buys, signs up, or comes back." },
    { title: "Collaboration without theatre.", body: "Direct conversations, visible decisions, and feedback that moves the work forward." },
  ],
  whoWeWorkWith:
    "We partner with founders, growing businesses, teams building digital products, and organisations ready to make their communication more coherent. Some arrive with a detailed brief. Others arrive with a problem they can feel but have not yet named. Both are good places to begin.",
  workingTogether:
    "You bring context, access to the right people, timely feedback, and decisions. We bring the design direction, craft, project structure, and clear communication. The strongest outcomes happen when both sides treat the process as a collaboration.",
  name: {
    headline: "The name behind the practice",
    body: "SIRVINCI takes inspiration from the spirit of making: curiosity, observation, experimentation, and the belief that different disciplines strengthen one another. The aim is not to imitate the past, but to approach new problems with care and an open mind.",
  },
} as const;

export const faq = [
  {
    q: "What kind of projects do you take on?",
    a: "Brand identity, UI/UX and digital product design, and websites. The common thread is a clear problem worth solving and a willingness to work through it thoughtfully.",
  },
  {
    q: "Do you work with early-stage businesses?",
    a: "Yes. We help early-stage teams establish a clear identity, shape an initial digital experience, or lay the foundations for a consistent brand. Scope is tailored to the stage and priorities of the business.",
  },
  {
    q: "Can you work with an existing brand?",
    a: "Absolutely. Sometimes the right move is not a complete rebrand. We review what exists, identify what is working and what is not, then recommend a focused evolution or a more substantial reset.",
  },
  {
    q: "Do you design and develop websites?",
    a: "We design website structure and interfaces with implementation in mind. Development can be included where agreed in the scope or coordinated with a development partner. The proposal makes responsibilities clear.",
  },
  {
    q: "How much does a project cost?",
    a: "Pricing depends on the problem, scope, timeline, and level of support required. After an initial conversation we recommend a scope and send a proposal with deliverables and fees.",
  },
  {
    q: "How long does a project take?",
    a: "Timelines vary with complexity, feedback cycles, and the number of deliverables. We agree milestones before work begins and flag any dependencies that could affect delivery.",
  },
  {
    q: "Do you build mobile apps?",
    a: "We design digital products for mobile and web, including flows, interface systems, and prototypes. Engineering scope and delivery arrangements are confirmed at the start of each project.",
  },
  {
    q: "What do you need from us?",
    a: "Useful context, access to relevant information and decision-makers, timely feedback, and a clear point of contact. You do not need every answer; helping define the problem is part of the work.",
  },
  {
    q: "Can we hire you for one design asset?",
    a: "Depending on availability and fit, we take on focused engagements as well as broader projects. Tell us what you need and we will say whether we can support it.",
  },
  {
    q: "Can you sign an NDA?",
    a: "We discuss confidentiality during scoping and confirm appropriate terms before sensitive information is shared.",
  },
] as const;

/** Only clients who have agreed to be named. Empty sections are not rendered. */
export const clients: { name: string; logo: string; href?: string }[] = [];

/** Only quotes with the client's permission. Empty sections are not rendered. */
export const testimonials: { quote: string; name: string; role: string; company: string }[] = [];

export const contact = {
  needs: services.map((s) => s.need).concat("Not sure yet"),
} as const;
