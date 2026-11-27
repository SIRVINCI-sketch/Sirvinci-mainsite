"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { cta, navigation, site, socialProfiles } from "@/content/site";
import { Chevron, Diamond, cx } from "@/components/ui";
import { setScrollLocked } from "@/components/motion/SmoothScroll";
import logoNavy from "../../../public/brand/sirvinci-logo-navy.png";
import logoWhite from "../../../public/brand/sirvinci-logo-white.png";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [inverse, setInverse] = useState(false);
  const light = open || inverse; // light-on-dark state
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);

  // Close the menu whenever the route changes (adjusting state during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Track scroll position, and whether a dark section ([data-header-inverse]) sits under the bar.
  useEffect(() => {
    const dark = Array.from(document.querySelectorAll<HTMLElement>("[data-header-inverse]"));
    let frame = 0;
    // At most one measurement per frame; React skips the render when neither value changes.
    const measure = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      const y = 40;
      setInverse(dark.some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= y && r.bottom >= y;
      }));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    setScrollLocked(open);
    if (!open) return;
    const panel = panelRef.current;
    const focusables = () => Array.from(panel?.querySelectorAll<HTMLElement>("a, button") ?? []);
    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      // Keep focus inside the open menu (toggle button + panel).
      const items = [toggleRef.current, ...focusables()].filter(Boolean) as HTMLElement[];
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      setScrollLocked(false);
    };
  }, [open]);

  return (
    <>
      <a href="#main" className="label fixed top-3 left-3 z-[80] -translate-y-20 rounded-full bg-navy px-4 py-2 text-paper focus:translate-y-[env(safe-area-inset-top,0px)]">
        Skip to content
      </a>
      <header
        className={cx(
          "fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top,0px)] transition-[background-color,border-color] duration-500",
          // A solid bar instead of backdrop blur: blur re-rasterises everything behind it on every scrolled frame.
          open
            ? "border-b border-transparent bg-transparent"
            : scrolled
              ? inverse
                ? "border-b border-line-inverse bg-navy"
                : "border-b border-line bg-paper"
              : "border-b border-transparent",
        )}
      >
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-6 md:h-20">
          <Link href="/" className="relative z-[51] block" aria-label={`${site.name}, home`}>
            <Image src={light ? logoWhite : logoNavy} alt="" priority className="h-9 w-auto md:h-10" sizes="160px" />
          </Link>

          <div className="relative z-[51] flex items-center gap-6 md:gap-9">
            {!open && pathname !== cta.href && (
              <Link href={cta.href} className={cx("link hidden text-[0.95rem] sm:inline-flex", light ? "text-paper" : "text-navy")}>
                <span>{cta.label}</span>
                <Chevron />
              </Link>
            )}
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((v) => !v)}
              className={cx("label flex h-11 items-center gap-3 transition-colors", light ? "text-paper" : "text-navy")}
            >
              <span>{open ? "Close" : "Menu"}</span>
              <span className="relative block h-3 w-8" aria-hidden="true">
                <i className={cx("absolute left-0 h-[2px] w-full bg-current transition-transform duration-500 ease-out-expo", open ? "top-[5px] rotate-45" : "top-0")} />
                <i className={cx("absolute left-0 h-[2px] w-full bg-current transition-transform duration-500 ease-out-expo", open ? "top-[5px] -rotate-45" : "top-[10px]")} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen menu */}
      <div
        id="site-menu"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!open}
        className="on-navy fixed inset-0 z-40 overflow-y-auto bg-navy text-paper"
      >
        <div className="wrap flex min-h-full flex-col justify-between gap-12 pt-28 pb-[max(2.5rem,env(safe-area-inset-bottom,0px))] md:pt-36">
          <nav aria-label="Main">
            <ul className="flex flex-col gap-1">
              {[{ label: "Home", href: "/" }, ...navigation].map((item, i) => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <li key={item.href} className="overflow-hidden">
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className="menu-link group flex items-center gap-5 py-1 text-[clamp(2.6rem,8.5vw,6rem)] leading-[1] font-extrabold tracking-[-0.05em] text-paper transition-colors hover:text-signal"
                      style={{ animationDelay: `${80 + i * 55}ms` }}
                    >
                      {item.label}
                      {active && <Diamond className="size-3 text-signal" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="flex flex-wrap items-end justify-between gap-8 border-t border-line-inverse pt-8">
            <div>
              <p className="label text-paper/60">New projects</p>
              <a href={`mailto:${site.email}`} className="mt-2 block text-[clamp(1.2rem,2.6vw,1.8rem)] font-semibold tracking-[-0.02em] text-paper hover:text-signal">
                {site.email}
              </a>
              {socialProfiles.map((p) => (
                <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer" className="mt-3 block text-[1rem] break-all text-paper/85 hover:text-signal">
                  <span className="label mr-2 text-paper/60">{p.label}</span>
                  {p.handle}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </div>
            <p className="label text-paper/60">{site.disciplines}</p>
          </div>
        </div>
      </div>
    </>
  );
}
