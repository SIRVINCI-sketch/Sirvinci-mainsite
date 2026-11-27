import Link from "next/link";
import Image from "next/image";
import { clients, faq, processSteps, services, testimonials, type Service } from "@/content/site";
import { Chevron, cx } from "@/components/ui";

/* ---------------------------------------------------------------------------
   Reusable page sections
--------------------------------------------------------------------------- */

const cardTones = [
  "bg-stone text-ink",
  "bg-signal text-navy",
  "on-navy bg-navy text-paper",
  "bg-stone text-ink",
  "bg-ink text-paper on-navy",
] as const;

/** Horizontal, snapping rail of numbered service cards. */
export function ServicesRail({ items = services }: { items?: Service[] }) {
  return (
    <div className="no-scrollbar rail overflow-x-auto overscroll-x-contain" tabIndex={0} role="region" aria-label="Services, scroll sideways for more">
      <ul className="flex snap-x snap-mandatory gap-3 pb-2 md:gap-4">
        {items.map((s, i) => {
          const dark = i === 2 || i === 4;
          return (
            <li key={s.id} className="w-[80vw] max-w-[22rem] shrink-0 snap-start md:w-[24rem] md:max-w-none">
              <Link
                href={`/services#${s.id}`}
                className={cx(
                  "group flex h-full min-h-[22rem] flex-col justify-between rounded-[var(--radius-panel)] p-7 transition-transform duration-500 ease-out-expo hover:-translate-y-1 md:min-h-[26rem] md:p-8",
                  cardTones[i % cardTones.length],
                )}
              >
                <span className={cx("label tabular-nums", dark ? "text-paper/65" : "opacity-70")}>( {String(i + 1).padStart(2, "0")} )</span>
                <div>
                  <h3 className={cx("text-[1.6rem] leading-[1.1] font-bold tracking-[-0.03em]", dark ? "text-paper" : "text-navy")}>{s.title}</h3>
                  <p className={cx("mt-3 text-[1rem]", dark ? "text-paper/80" : "")}>{s.shortLine}</p>
                  <span className={cx("label mt-8 inline-flex items-center gap-2", dark ? "text-signal" : "text-navy")}>
                    Learn more <Chevron />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Five stages that pin and stack as the page scrolls (CSS sticky only). */
export function ProcessStack() {
  return (
    <ol className="relative">
      {processSteps.map((step, i) => (
        <li
          key={step.title}
          className="sticky mb-4 md:mb-6"
          style={{ top: `calc(6rem + ${i * 1.25}rem)`, zIndex: i + 1 }}
        >
          <div
            className={cx(
              "grid gap-6 rounded-[var(--radius-panel)] p-7 shadow-[0_-12px_40px_-24px_rgb(1_0_112/0.35)] md:grid-cols-12 md:p-12",
              i === processSteps.length - 1 ? "on-navy bg-navy text-paper" : "bg-stone",
            )}
          >
            <span className={cx("label tabular-nums md:col-span-2", i === processSteps.length - 1 ? "text-paper/65" : "text-muted")}>
              Stage {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className={cx("text-[clamp(2rem,4.5vw,3.5rem)] leading-none font-extrabold tracking-[-0.05em] md:col-span-4", i === processSteps.length - 1 ? "text-paper" : "text-navy")}>
              {step.title}
            </h3>
            <p className={cx("text-[1.05rem] leading-relaxed md:col-span-6", i === processSteps.length - 1 ? "text-paper/85" : "")}>{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Accessible accordion on native <details>. No JavaScript required. */
export function FaqList({ items = faq }: { items?: readonly { q: string; a: string }[] }) {
  return (
    <div className="border-b border-line">
      {items.map((item) => (
        <details key={item.q} className="group border-t border-line">
          <summary className="flex items-start justify-between gap-6 py-6 text-[1.12rem] font-semibold tracking-[-0.015em] text-navy md:text-[1.25rem]">
            <span>{item.q}</span>
            <span aria-hidden="true" className="relative mt-2 size-4 shrink-0">
              <i className="absolute top-1/2 left-0 h-0.5 w-full -translate-y-1/2 bg-current" />
              <i className="absolute top-0 left-1/2 h-full w-0.5 -translate-x-1/2 bg-current transition-transform duration-300 group-open:scale-y-0" />
            </span>
          </summary>
          <p className="measure -mt-1 pb-7 text-[1.02rem] leading-relaxed">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Client logos. Renders nothing until permissioned logos are added in content/site.ts. */
export function ClientStrip() {
  if (!clients.length) return null;
  return (
    <section className="wrap section" aria-label="Clients">
      <p className="label text-muted">Selected clients</p>
      <ul className="mt-10 grid grid-cols-2 items-center gap-x-10 gap-y-12 sm:grid-cols-3 lg:grid-cols-6">
        {clients.map((c) => (
          <li key={c.name} className="relative h-12">
            <Image src={c.logo} alt={c.name} fill sizes="200px" className="object-contain opacity-80 brightness-0" />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Testimonials. Renders nothing until permissioned quotes are added in content/site.ts. */
export function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section className="wrap section" aria-label="What clients say">
      <ul className="grid gap-4 md:grid-cols-2">
        {testimonials.map((t) => (
          <li key={t.name + t.company} className="rounded-[var(--radius-panel)] bg-stone p-8 md:p-10">
            <blockquote className="t-heading text-navy">“{t.quote}”</blockquote>
            <p className="label mt-8 text-muted">
              {t.name} · {t.role}, {t.company}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
