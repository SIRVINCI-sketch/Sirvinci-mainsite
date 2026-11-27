import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/**
 * Production allows crawling of everything public. Vercel preview deployments
 * (VERCEL_ENV=preview) ask crawlers to stay away so test builds are never indexed.
 * robots.txt is a request to well-behaved crawlers, not access control.
 */
export default function robots(): MetadataRoute.Robots {
  const isPreview = process.env.VERCEL_ENV !== undefined && process.env.VERCEL_ENV !== "production";
  if (isPreview) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
