import { TextLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[80svh] flex-col justify-end pt-40 pb-24 md:pb-36">
      <p className="label text-muted">404 · Page not found</p>
      <h1 className="t-display mt-6 max-w-[16ch]">This page took a different route.</h1>
      <p className="t-lede mt-8 max-w-[48ch]">The link may be old, or the page may have moved. The rest of the site is still here.</p>
      <div className="mt-10 flex flex-wrap gap-9">
        <TextLink href="/" className="text-navy">Return home</TextLink>
        <TextLink href="/work" className="text-navy">See the work</TextLink>
      </div>
    </section>
  );
}
