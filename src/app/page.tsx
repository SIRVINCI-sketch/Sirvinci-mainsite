import type { Metadata } from "next";
import { cta, faq, home, site } from "@/content/site";
import { getFeaturedProjects, projects } from "@/content/work";
import { Eyebrow, SectionHead, TextLink } from "@/components/ui";
import { ProjectCollection } from "@/components/work/ProjectCollection";
import { toCard } from "@/content/work/card";
import { StatementFill } from "@/components/motion/StatementFill";
import { ClientStrip, FaqList, ProcessStack, ServicesRail, Testimonials } from "@/components/sections";
import { JsonLd, organizationSchema, pageMetadata, websiteSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: `${site.name} | ${site.searchTitle}`,
  absoluteTitle: true,
  description: site.description,
});

export default function HomePage() {
  const featured = getFeaturedProjects(6);

  return (
    <>
      <JsonLd data={[organizationSchema(), websiteSchema()]} />

      {/* 01 · Hero: say who we are in one line, then get out of the way. */}
      <section className="pt-36 md:pt-48" aria-labelledby="hero-title">
        <div className="wrap">
          <Eyebrow>
            {site.name} · {site.disciplines}
          </Eyebrow>
          <h1 id="hero-title" className="t-display-xl mt-8 md:mt-10">
            <span className="rise"><span>Ideas,</span></span>
            <span className="rise"><span>executed.</span></span>
          </h1>
          <div className="fade-up mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between">
            <p className="t-lede max-w-[44ch] text-ink">{home.hero.supporting}</p>
            <div className="flex shrink-0 flex-wrap gap-x-9 gap-y-4">
              <TextLink href="#work" className="text-navy">See the work</TextLink>
              <TextLink href={cta.href} className="text-navy">{cta.label}</TextLink>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · Work, straight after the introduction. */}
      <section id="work" className="wrap section scroll-mt-20" aria-labelledby="work-title">
        <SectionHead
          title={<span id="work-title">Selected Work.</span>}
          action={projects.length > featured.length ? <TextLink href="/work" className="text-navy">All work</TextLink> : undefined}
        />
        <ProjectCollection projects={featured.map(toCard)} lead={featured.length > 2} priorityFirst />
      </section>

      {/* 03 · One sentence of positioning. */}
      <section className="wrap pb-24 md:pb-36" aria-label="Our position">
        <StatementFill text={home.statement} className="max-w-[20ch] text-[clamp(2.2rem,6vw,5rem)] leading-[1.02] font-bold tracking-[-0.045em] text-navy" />
      </section>

      <ClientStrip />

      {/* 04 · Services */}
      <section className="section bg-paper" aria-labelledby="services-title">
        <div className="wrap">
          <SectionHead title={<span id="services-title">Services.</span>} action={<TextLink href="/services" className="text-navy">All services</TextLink>} />
        </div>
        <ServicesRail />
      </section>

      {/* 05 · Process */}
      <section className="wrap section" aria-labelledby="process-title">
        <SectionHead title={<span id="process-title">How we work.</span>} action={<TextLink href="/studio#process" className="text-navy">About the studio</TextLink>} />
        <ProcessStack />
      </section>

      <Testimonials />

      {/* 06 · FAQ */}
      <section className="wrap section grid gap-10 border-t border-line md:grid-cols-12" aria-labelledby="faq-title">
        <div className="md:col-span-4">
          <h2 id="faq-title" className="t-display md:sticky md:top-28">FAQ.</h2>
        </div>
        <div className="md:col-span-8">
          <FaqList items={faq.slice(0, 6)} />
          <div className="mt-8">
            <TextLink href="/studio#faq" className="text-navy">More questions</TextLink>
          </div>
        </div>
      </section>
    </>
  );
}
