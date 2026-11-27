import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

/** Forward chevron: the roofline of the mark, used on text links only. */
export function Chevron({ className, direction = "right" }: { className?: string; direction?: "right" | "left" | "down" | "up-right" }) {
  const rotate = { right: 0, left: 180, down: 90, "up-right": -45 }[direction];
  return (
    <svg
      className={cx("chev h-[0.7em] w-[0.7em] shrink-0", className)}
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      style={{ rotate: `${rotate}deg` }}
    >
      <path d="M3.5 1.5 8 6l-4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  );
}

/** Diamond marker from the base of the mark. Used for eyebrows and active states. */
export function Diamond({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cx("inline-block size-[7px] shrink-0 rotate-45 bg-current", className)} />;
}

type TextLinkProps = ComponentProps<typeof Link> & { children: ReactNode; external?: boolean };

export function TextLink({ children, className, external, ...props }: TextLinkProps) {
  const ext = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <Link className={cx("link", className)} {...ext} {...props}>
      <span>{children}</span>
      <Chevron direction={external ? "up-right" : "right"} />
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </Link>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cx("label flex items-center gap-3 text-muted", className)}>
      <Diamond className="text-navy" />
      <span>{children}</span>
    </p>
  );
}

/** Page opening used by inner pages: eyebrow, display title, optional intro. */
export function PageIntro({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro?: string; children?: ReactNode }) {
  return (
    <header className="wrap pt-36 pb-14 md:pt-48 md:pb-20">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="t-display mt-6 md:mt-8">
        <span className="rise"><span>{title}</span></span>
      </h1>
      {intro && <p className="t-lede measure fade-up mt-8 text-ink">{intro}</p>}
      {children}
    </header>
  );
}

/** Section heading row: display title left, optional action right. */
export function SectionHead({ title, action, eyebrow, className }: { title: ReactNode; action?: ReactNode; eyebrow?: string; className?: string }) {
  return (
    <div className={cx("mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 md:mb-16", className)}>
      <div>
        {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
        <h2 className="t-display">{title}</h2>
      </div>
      {action && <div className="pb-2">{action}</div>}
    </div>
  );
}
