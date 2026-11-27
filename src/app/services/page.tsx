import type { Metadata } from "next";
import { services, site } from "@/content/site";
import { PageIntro, TextLink } from "@/components/ui";
import { JsonLd, breadcrumbSchema, pageMetadata, servicesSchema } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/services",
  title: "Services",
  description: "Brand identity and strategy, UI/UX and digital product design, websites, and creative technology from SIRVINCI Creative Studio.",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema([{ name: site.name, path: "/" }, { name: "Services", path: "/services" }]), servicesSchema()]} />
      <PageIntro
        eyebrow="Capabilities"
        title="Services."
        intro="We connect the thinking behind an idea to the things people see, use, and remember. Choose a discipline, or bring a challenge that crosses several."
      />

      <nav aria-label="Services on this page" className="wrap pb-10">
        <ul className="flex flex-wrap gap-2">
          {services.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="label inline-flex h-10 items-center gap-2 rounded-full px-4 text-muted shadow-[inset_0_0_0_1px_var(--color-line)] transition-colors hover:text-navy">
                <span className="tabular-nums opacity-60">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="wrap pb-28 md:pb-40">
        {services.map((s, i) => (
          <section key={s.id} id={s.id} className="scroll-mt-24 border-t border-line py-14 md:py-20" aria-labelledby={`${s.id}-title`} data-reveal>
            <div className="grid gap-8 md:grid-cols-12 md:gap-10">
              <p className="label tabular-nums text-muted md:col-span-2">( {String(i + 1).padStart(2, "0")} )</p>
              <div className="md:col-span-6">
                <h2 id={`${s.id}-title`} className="text-[clamp(2rem,4.4vw,3.4rem)] leading-[1] font-extrabold tracking-[-0.045em]">
                  {s.title}
                </h2>
                <p className="t-title mt-5 text-navy/80">{s.shortLine}</p>
                <p className="measure mt-6 text-[1.06rem] leading-relaxed">{s.description}</p>
                <div className="mt-8">
                  <TextLink href={`/contact?need=${encodeURIComponent(s.need)}`} className="text-navy">
                    {s.cta}
                  </TextLink>
                </div>
              </div>
              <div className="md:col-span-4">
                <p className="label text-muted">Deliverables</p>
                <ul className="mt-4">
                  {s.deliverables.map((d) => (
                    <li key={d} className="border-t border-line py-2.5 text-[0.98rem] text-navy">
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ))}

        <section className="mt-6 rounded-[var(--radius-panel)] bg-stone p-8 md:p-14" aria-label="Not sure where to start">
          <h2 className="t-heading max-w-[24ch]">Not sure which service fits?</h2>
          <p className="measure mt-5 text-[1.06rem] leading-relaxed">
            You do not need to arrive with the solution already named. Tell us what is not working, what is changing, or what you want to make possible.
          </p>
          <div className="mt-8">
            <TextLink href="/contact" className="text-navy">Start with a conversation</TextLink>
          </div>
        </section>
      </div>
    </>
  );
}
