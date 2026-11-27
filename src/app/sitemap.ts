import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/work";

/**
 * Public pages plus every published case study. Drafts, hidden and restricted
 * projects never reach `projects`, so they can't appear here. No lastModified
 * values are given: there is no reliable per-page modification date to report.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/work", "/services", "/studio", "/contact", "/privacy"];
  return [
    ...pages.map((p) => ({ url: new URL(p, site.url).toString() })),
    ...projects.map((p) => ({ url: new URL(`/work/${p.slug}`, site.url).toString() })),
  ];
}
