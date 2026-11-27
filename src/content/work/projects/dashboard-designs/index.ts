import type { ProductDesignProject } from "../../types";
import financeDashboard from "./finance-dashboard.png";
import crmDashboard from "./crm-dashboard.png";

/** Source: portfolio slides 9–11 (“Dashboards Designs”, public/brand/figma-designs). */
export const dashboardDesigns: ProductDesignProject = {
  id: "scs-0204",
  slug: "dashboard-designs",
  title: "Dashboard Designs",
  discipline: "ui-ux",
  subcategories: ["dashboard-design", "web-app-design"],

  publication: "published",
  permission: "not-required",
  order: 13,

  status: "design-completed",
  stage: "design-completed",
  services: ["UI design"],

  seo: { description: "Two web dashboards: a finance dashboard with wallet, income analysis and virtual card, and Circle, a customer dashboard for revenue and sales." },
  summary:
    "Two web dashboards: a finance dashboard with wallet balance, income analysis and a virtual card, and Circle, a customer dashboard tracking revenue, expenses, sales and support messages.",
  overview:
    "Both dashboards put the headline numbers first in a row of summary cards, then give the detail room below: a year-long income chart and scheduled transfers in one, recent customer messages and their status in the other.",

  contributions: [{ area: "UI design", by: "SIRVINCI Creative Studio" }],

  hero: { src: crmDashboard, alt: "Circle dashboard: revenue, expenses and sales cards with recent customer messages" },

  product: {
    screens: [
      { src: financeDashboard, alt: "Finance dashboard: wallet balance, income and spend, income analysis chart, virtual card and scheduled transfers", device: "desktop", caption: "Finance dashboard" },
      { src: crmDashboard, alt: "Circle dashboard: revenue, expenses and sales charts with recent messages", device: "desktop", caption: "Circle customer dashboard" },
    ],
  },

  review: ["Design by the studio's lead designer (portfolio deck); credited publicly to the studio by request."],
};
