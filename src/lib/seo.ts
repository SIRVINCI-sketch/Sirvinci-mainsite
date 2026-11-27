import type { Metadata } from "next";
import { createElement } from "react";
import { services, site, socialProfiles } from "@/content/site";

/* ===========================================================================
   SEO helpers: one place for page metadata and structured data.
   Canonical and Open Graph URLs resolve against metadataBase
   (NEXT_PUBLIC_SITE_URL, defaulting to https://sirvincistudio.com), never a
   temporary deployment URL.
=========================================================================== */

type PageMeta = {
  /** Path from the site root, e.g. "/work". */
  path: string;
  title: string;
  description: string;
  /** Use the title as-is instead of applying the "%s | SIRVINCI Creative Studio" template. */
  absoluteTitle?: boolean;
  /** Share image (absolute path or URL) with its size. Omit to use the studio's default card. */
  image?: { url: string; width?: number; height?: number; alt: string };
  type?: "website" | "article";
  noindex?: boolean;
};

/** The studio's generated brand card (src/app/opengraph-image.tsx), 1200×630. */
export const defaultShareImage = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` };

export function pageMetadata({ path, title, description, absoluteTitle, image = defaultShareImage, type = "website", noindex }: PageMeta): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: site.name,
      locale: "en_GB",
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export const absoluteUrl = (path: string) => new URL(path, site.url).toString();

/* ---------- structured data (schema.org JSON-LD) ---------- */

const ORG_ID = `${site.url}/#organization`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: site.name,
    url: site.url,
    logo: absoluteUrl("/brand/sirvinci-logo-navy.png"),
    image: absoluteUrl("/opengraph-image"),
    email: site.email,
    slogan: site.tagline,
    description: site.description,
    knowsAbout: services.map((s) => s.title),
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.locality,
      addressRegion: site.location.region,
      addressCountry: site.location.country,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "new projects",
      email: site.email,
      url: absoluteUrl("/contact"),
      availableLanguage: "English",
    },
    ...(socialProfiles.length ? { sameAs: socialProfiles.map((p) => p.url) } : {}),
  };
}

/** The studio's services, each linked to the organisation that provides them. */
export function servicesSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${site.name} services`,
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        "@id": `${site.url}/services#${s.id}`,
        name: s.title,
        serviceType: s.title,
        description: s.description,
        provider: { "@id": ORG_ID },
        url: absoluteUrl(`/services#${s.id}`),
      },
    })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    inLanguage: "en-GB",
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function creativeWorkSchema(work: { name: string; description: string; path: string; image?: string; year?: number; genre?: string[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: work.name,
    description: work.description,
    url: absoluteUrl(work.path),
    ...(work.image ? { image: absoluteUrl(work.image) } : {}),
    ...(work.year ? { dateCreated: String(work.year) } : {}),
    ...(work.genre?.length ? { genre: work.genre } : {}),
    creator: { "@id": ORG_ID },
  };
}

/** Renders JSON-LD safely (escapes "<" so content can never close the script tag). */
export function JsonLd({ data }: { data: object | object[] }) {
  return createElement("script", {
    type: "application/ld+json",
    dangerouslySetInnerHTML: { __html: JSON.stringify(data).replace(/</g, "\\u003c") },
  });
}
