import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { disciplineCounts, projects } from "@/content/work";
import { toCard } from "@/content/work/card";
import { disciplineOrder, disciplines } from "@/content/work/categories";
import { Chevron, Eyebrow } from "@/components/ui";
import { JsonLd, breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";
import { WorkExplorer } from "@/components/work/WorkExplorer";
import { ProjectCollection } from "@/components/work/ProjectCollection";

export const metadata: Metadata = pageMetadata({
  path: "/work",
  title: "Work",
  description:
    "Selected work from SIRVINCI Creative Studio across websites and digital development, UI/UX and product design, and graphic design and brand identity.",
});

export default function WorkPage() {
  const cards = projects.map(toCard);
  const counts = disciplineCounts();

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: site.name, path: "/" }, { name: "Work", path: "/work" }])} />
      {/* 1 · Editorial introduction */}
      <header className="wrap pt-36 pb-14 md:pt-48 md:pb-20">
        <Eyebrow>Selected work</Eyebrow>
        <h1 className="t-display-xl mt-8">
          <span className="rise"><span>Work.</span></span>
        </h1>
        <p className="t-lede measure fade-up mt-10 text-ink">
          Three disciplines, one studio. We build websites, design digital products, and shape the identities and graphics around them. Each project is shown the way its discipline deserves.
        </p>

        {/* The three disciplines, as an index you can jump into. */}
        <ol className="fade-up mt-14 grid border-t border-line md:mt-20 md:grid-cols-3">
          {disciplineOrder.map((d, i) => (
            <li key={d} className="border-b border-line md:border-r md:border-b-0 md:last:border-r-0">
              <Link href={`/work?d=${d}#projects`} className="group flex h-full flex-col gap-4 py-7 transition-colors md:px-7 md:first:pl-0 md:hover:bg-stone/60">
                <span className="label flex justify-between text-muted">
                  <span className="tabular-nums">( {String(i + 1).padStart(2, "0")} )</span>
                  <span className="tabular-nums">
                    {String(counts[d]).padStart(2, "0")} {counts[d] === 1 ? "project" : "projects"}
                  </span>
                </span>
                <span className="text-[1.45rem] leading-tight font-bold tracking-[-0.03em] text-navy">{disciplines[d].label}</span>
                <span className="text-[0.98rem] leading-relaxed text-ink/85">{disciplines[d].description}</span>
                <span className="label mt-auto inline-flex items-center gap-2 text-navy">
                  View <Chevron className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </header>

      {/* 2–5 · Filters and showcase. The fallback renders every project for first paint and no-JS. */}
      <section id="projects" className="wrap scroll-mt-24 pb-24 md:pb-36" aria-label="Projects">
        <Suspense fallback={<ProjectCollection projects={cards} lead={cards.length > 2} priorityFirst />}>
          <WorkExplorer projects={cards} />
        </Suspense>
      </section>

      {/* 6 · Closing: start something in any of the three disciplines. */}
      <section className="wrap pb-28 md:pb-40" aria-labelledby="work-close">
        <div className="grid gap-10 border-t border-line pt-12 md:grid-cols-12">
          <h2 id="work-close" className="t-display md:col-span-6">Bring us the next one.</h2>
          <ul className="md:col-span-5 md:col-start-8">
            {disciplineOrder.map((d) => (
              <li key={d} className="border-b border-line">
                <Link href={`/contact?need=${encodeURIComponent(disciplines[d].need)}`} className="group flex items-center justify-between gap-6 py-5 text-[1.15rem] font-semibold tracking-[-0.015em] text-navy">
                  {disciplines[d].label}
                  <Chevron className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
