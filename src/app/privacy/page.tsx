import type { Metadata } from "next";
import { site } from "@/content/site";
import { PageIntro } from "@/components/ui";
import { JsonLd, breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy Policy",
  description: "How SIRVINCI Creative Studio handles the information you send through the contact form on this website.",
});

/**
 * Describes only what this website actually does. Retention periods, the legal
 * entity and governing law are not documented yet and are deliberately not
 * stated here; see the project README for the open questions.
 */
const sections = [
  {
    title: "What we collect",
    body: [
      "When you send a project brief through the contact form, we receive the details you enter: your name, email address and project context, and, if you choose to add them, your company, the kind of help you need, your timeline and how you heard about us.",
      "When the form is sent, our server briefly uses your IP address to limit repeated submissions. It is held in memory for that purpose only and is not saved.",
      "We do not collect any other personal information through this website.",
    ],
  },
  {
    title: "Cookies and analytics",
    body: ["This website does not use analytics, advertising or tracking cookies, and does not run third-party tracking scripts."],
  },
  {
    title: "How we use it",
    body: [
      "We use the details you send only to read and reply to your enquiry.",
      "We do not add you to a mailing list, and we do not sell or share your details with third parties for marketing.",
    ],
  },
  {
    title: "Services we rely on",
    body: [
      "Contact form submissions are passed to Formspree, a form-handling service, which emails them to the studio and keeps a copy in the studio’s Formspree account. The website itself does not keep a database of submissions.",
      `The studio’s inbox, ${site.email}, is a Gmail account provided by Google. Form submissions, and any email you send us directly, are received and stored there.`,
      "The website is hosted on Vercel. Like any web host, Vercel receives standard technical information, such as your IP address and browser details, when pages are requested.",
    ],
  },
  {
    title: "Your choices",
    body: [`You can ask us to see, correct or delete the information you have sent us at any time by writing to ${site.email}.`],
  },
  {
    title: "Contact",
    body: [`Questions about this policy can be sent to ${site.email}.`],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: site.name, path: "/" }, { name: "Privacy Policy", path: "/privacy" }])} />
      <PageIntro eyebrow="Privacy" title="Privacy." intro="A short, plain account of what happens to the information you send through this website." />
      <div className="wrap pb-28 md:pb-40">
        {sections.map((s) => (
          <section key={s.title} className="grid gap-5 border-t border-line py-10 md:grid-cols-12 md:gap-10">
            <h2 className="t-title md:col-span-4">{s.title}</h2>
            <div className="measure space-y-4 text-[1.04rem] leading-relaxed md:col-span-7 md:col-start-6">
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        ))}
        <p className="label border-t border-line pt-8 text-muted">Last updated 27 November 2026</p>
      </div>
    </>
  );
}
