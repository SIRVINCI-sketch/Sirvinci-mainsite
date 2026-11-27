import type { Metadata } from "next";
import { faq, site, studio } from "@/content/site";
import { Eyebrow, PageIntro, SectionHead } from "@/components/ui";
import { FaqList, ProcessStack } from "@/components/sections";
import { JsonLd, breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/studio",
  title: "Studio",
  description:
    "SIRVINCI Creative Studio is an independent design and technology practice: our point of view, our principles, and how a project runs.",
});

export default function StudioPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: site.name, path: "/" }, { name: "Studio", path: "/studio" }])} />
      <PageIntro eyebrow="The studio" title={studio.hero.headline} intro={studio.hero.intro} />

      {/* Point of view */}
      <section className="wrap section border-t border-line" aria-labelledby="pov-title">
        <div className="grid gap-10 md:grid-cols-12">
          <h2 id="pov-title" className="t-heading md:col-span-5">{studio.pointOfView.headline}</h2>
          <div className="space-y-6 text-[1.08rem] leading-relaxed md:col-span-6 md:col-start-7">
            {studio.pointOfView.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="wrap pb-24 md:pb-36" aria-labelledby="principles-title">
        <Eyebrow className="mb-10">What guides the work</Eyebrow>
        <h2 id="principles-title" className="sr-only">What guides the work</h2>
        <ul className="grid gap-px overflow-hidden rounded-[var(--radius-panel)] bg-line sm:grid-cols-2">
          {studio.principles.map((p) => (
            <li key={p.title} className="bg-paper p-8 md:p-10" data-reveal>
              <h3 className="t-title text-navy">{p.title}</h3>
              <p className="mt-3 text-[1.02rem] leading-relaxed">{p.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Process */}
      <section id="process" className="wrap section scroll-mt-20 border-t border-line" aria-labelledby="process-title">
        <SectionHead title={<span id="process-title">How we work.</span>} />
        <ProcessStack />
        <div className="mt-16 grid gap-8 md:grid-cols-12">
          <h3 className="t-title md:col-span-4">Working together</h3>
          <div className="md:col-span-7 md:col-start-6">
            <p className="t-lede">{studio.workingTogether}</p>
            <p className="mt-8 text-[1.04rem] leading-relaxed text-muted">{studio.whoWeWorkWith}</p>
          </div>
        </div>
      </section>

      {/* The name behind the practice */}
      <section className="on-navy bg-navy text-paper" data-header-inverse aria-labelledby="name-title">
        <div className="wrap py-24 md:py-36">
          <h2 id="name-title" className="label text-signal">{studio.name.headline}</h2>
          <p className="t-heading mt-6 max-w-[34ch] text-paper">{studio.name.body}</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="wrap section scroll-mt-20 grid gap-10 md:grid-cols-12" aria-labelledby="faq-title">
        <div className="md:col-span-4">
          <h2 id="faq-title" className="t-display md:sticky md:top-28">FAQ.</h2>
        </div>
        <div className="md:col-span-8">
          <FaqList items={faq} />
        </div>
      </section>
    </>
  );
}
