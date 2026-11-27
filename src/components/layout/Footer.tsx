import Link from "next/link";
import Image from "next/image";
import { cta, home, navigation, site, socialProfiles } from "@/content/site";
import { FooterCta } from "./FooterCta";
import logoWhite from "../../../public/brand/sirvinci-logo-white.png";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-navy bg-navy text-paper" data-header-inverse>
      <FooterCta>
        <div className="wrap pt-24 pb-20 md:pt-36 md:pb-28">
          <h2 className="t-display max-w-[13ch] text-paper">{home.closing.headline}</h2>
          <p className="t-lede mt-6 text-paper/75">{home.closing.body}</p>
          <div className="mt-12 flex flex-col gap-8 md:mt-16 md:flex-row md:items-end md:justify-between">
            <a
              href={`mailto:${site.email}`}
              className="w-fit border-b-2 border-signal pb-1 text-[clamp(1.6rem,4.6vw,3.6rem)] leading-tight font-bold tracking-[-0.04em] break-all text-paper transition-colors hover:text-signal"
            >
              {site.email}
            </a>
            <Link href={cta.href} className="btn-signal w-fit">
              {cta.label}
            </Link>
          </div>
        </div>
      </FooterCta>

      <div className="wrap pb-[max(2.5rem,env(safe-area-inset-bottom,0px))]">
        <div className="grid gap-10 border-t border-line-inverse pt-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Image src={logoWhite} alt={site.name} className="h-10 w-auto" sizes="160px" />
            <p className="mt-5 max-w-[34ch] text-[0.95rem] text-paper/70">{site.summary}</p>
          </div>
          <nav aria-label="Footer" className="md:col-span-4">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-3">
              {[{ label: "Home", href: "/" }, ...navigation, { label: "Privacy", href: "/privacy" }].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-paper/85 transition-colors hover:text-signal">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3 md:text-right">
            <p className="label text-paper/60">{site.disciplines}</p>
            <p className="mt-3 text-[0.95rem] font-semibold text-paper">{site.tagline}</p>
            <p className="mt-3 text-[0.95rem] text-paper/70">{site.location.label}</p>
            {socialProfiles.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 md:justify-end">
                {socialProfiles.map((p) => (
                  <li key={p.url}>
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-[0.95rem] break-all text-paper/85 transition-colors hover:text-signal">
                      <span className="label mr-2 text-paper/60">{p.label}</span>
                      {p.handle}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <p className="label mt-14 text-paper/50">© {year} {site.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
