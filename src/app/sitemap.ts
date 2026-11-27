import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/work";
import type { MediaItem } from "@/content/work/types";

/**
 * Public pages plus every published case study. Drafts, hidden and restricted
 * projects never reach `projects`, so they can't appear here. No lastModified
 * values are given: there is no reliable per-page modification date to report.
 *
 * Each case study also lists its cover and hero images (an image sitemap), so
 * the artwork can be found through image search.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/work", "/services", "/studio", "/contact", "/privacy"];
  const imageUrl = (item?: MediaItem) => {
    if (!item || item.kind === "video") return undefined;
    return new URL(typeof item.src === "string" ? item.src : item.src.src, site.url).toString();
  };

  return [
    ...pages.map((p) => ({ url: new URL(p, site.url).toString() })),
    ...projects.map((p) => {
      const images = [...new Set([imageUrl(p.cover), imageUrl(p.hero)].filter((u): u is string => !!u))];
      return {
        url: new URL(`/work/${p.slug}`, site.url).toString(),
        ...(images.length ? { images } : {}),
      };
    }),
  ];
}
