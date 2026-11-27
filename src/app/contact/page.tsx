import type { Metadata } from "next";
import { Suspense } from "react";
import { site, socialProfiles } from "@/content/site";
import { PageIntro } from "@/components/ui";
import { BriefForm, BriefFormFromParams } from "@/components/forms/BriefForm";
import { JsonLd, breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact",
  description:
    `Start a project with SIRVINCI Creative Studio in Abuja, Nigeria. Tell us about your brand, digital product or website, or write to ${site.email}.`,
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: site.name, path: "/" }, { name: "Contact", path: "/contact" }])} />
      <PageIntro
        eyebrow="Contact"
        title="Tell us what you’re trying to make possible."
        intro="You do not need a perfect brief to begin. Share the context, the challenge, and what a good outcome would look like."
      />
      <div className="wrap grid gap-16 pb-28 md:pb-40 lg:grid-cols-12">
        <section className="lg:col-span-8" aria-label="Project brief form">
          {/* Static page: a ?need= preselection (from the Services page) is read in the browser. */}
          <Suspense fallback={<BriefForm />}>
            <BriefFormFromParams />
          </Suspense>
        </section>
        <aside className="lg:col-span-3 lg:col-start-10">
          <div className="lg:sticky lg:top-28">
            <p className="label text-muted">Prefer email?</p>
            <a href={`mailto:${site.email}`} className="mt-3 block text-[1.2rem] font-semibold tracking-[-0.02em] break-all text-navy underline-offset-4 hover:underline">
              {site.email}
            </a>
            {socialProfiles.map((p) => (
              <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer" className="mt-4 block text-[1rem] font-semibold break-all text-navy underline-offset-4 hover:underline">
                <span className="label mr-2 font-normal text-muted">{p.label}</span>
                {p.handle}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
            <p className="label mt-8 text-muted">Based in</p>
            <p className="mt-2 text-[0.98rem]">{site.location.label}</p>
            <div className="mt-12 border-t border-line pt-6">
              <h2 className="label text-muted">What happens next</h2>
              <ol className="mt-4 space-y-4 text-[0.98rem] leading-relaxed">
                <li>We read every brief in full.</li>
                <li>If the project looks like a fit, we reply to arrange a conversation.</li>
                <li>After that conversation, we recommend a scope and send a proposal.</li>
              </ol>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
