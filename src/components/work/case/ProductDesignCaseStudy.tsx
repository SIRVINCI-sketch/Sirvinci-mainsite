import type { MediaItem, ProductDesignProject, Project } from "@/content/work/types";
import { disciplines, stageLabels, subcategoryLabels } from "@/content/work/categories";
import { cx } from "@/components/ui";
import { Media, PhoneFrame, ProjectPlate, pxWidth } from "../Media";
import { Gallery } from "../Gallery";
import { LightboxProvider, ZoomGroup, Zoomable } from "../Lightbox";
import {
  BackToWork,
  FactList,
  NumberedList,
  PaletteView,
  People,
  ProjectCTA,
  ProjectLinks,
  Prose,
  RelatedProjects,
  Sections,
  StageNotice,
  TypefaceView,
  has,
  projectFacts,
} from "./parts";

/**
 * Template B: UI/UX & product design.
 * Shows the thinking behind the interface: problem, users, structure,
 * exploration, decisions, then the screens themselves, inspectable at size.
 * The product stage is stated up front so a design is never read as a live app.
 */
export function ProductDesignCaseStudy({ project, related }: { project: ProductDesignProject; related: Project[] }) {
  const d = project.product ?? {};
  const subs = project.subcategories.filter((s) => disciplines["ui-ux"].subcategories.includes(s));
  const screens = (d.screens ?? []).filter((m) => m.kind !== "video");
  const desktopScreens = screens.filter((m) => m.device !== "mobile" && m.device !== "tablet");
  const tabletScreens = screens.filter((m) => m.device === "tablet");
  const mobileScreens = screens.filter((m) => m.device === "mobile");
  const facts = projectFacts(project);
  facts.splice(Math.max(facts.length - 1, 0), 0, ["Stage", stageLabels[project.stage].label]);
  const designLinks = project.links?.filter((l) => l.kind === "figma" || l.kind === "prototype");

  return (
    <LightboxProvider>
      <article>
        <header className="wrap pt-32 md:pt-44">
          <BackToWork />
          <div className="mt-10 grid gap-12 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-7">
              <p className="label text-muted">
                {disciplines["ui-ux"].short}
                {subs.length ? ` · ${subs.map((s) => subcategoryLabels[s]).join(", ")}` : ""}
              </p>
              <h1 className="t-display mt-5">
                <span className="rise"><span>{project.title}</span></span>
              </h1>
              <p className="t-lede fade-up mt-7 max-w-[46ch]">{project.summary}</p>
              <StageNotice project={project} className="mt-8 max-w-[34rem]" />
              <ProjectLinks links={designLinks} className="mt-8" />
            </div>
            <div className="flex items-end md:col-span-4 md:col-start-9">
              <FactList rows={facts} className="w-full" />
            </div>
          </div>
        </header>

        <div className="wrap mt-14 md:mt-20">
          <ProductHero project={project} desktop={desktopScreens[0]} mobiles={mobileScreens.slice(0, 2)} />
        </div>

        <Sections
          className="mt-24 md:mt-32"
          list={[
            has(project.overview) && { id: "overview", label: "Overview", content: <Prose text={project.overview!} className="t-lede" /> },
            has(d.background) && { id: "background", label: "Product background", content: <Prose text={d.background!} /> },
            has(d.problem) && {
              id: "problem",
              label: "Problem statement",
              content: <Prose text={d.problem!} className="max-w-[28ch] text-[clamp(1.6rem,3.2vw,2.5rem)] leading-[1.15] font-semibold tracking-[-0.03em] text-navy" />,
            },
            has(d.users) && {
              id: "users",
              label: "Who it is for",
              content: (
                <ul className="grid gap-3 sm:grid-cols-2">
                  {d.users!.map((u) => (
                    <li key={u.name} className="rounded-[var(--radius-tile)] bg-stone p-6">
                      <h3 className="t-title">{u.name}</h3>
                      <p className="mt-2 text-[1rem] leading-relaxed">{u.description}</p>
                    </li>
                  ))}
                </ul>
              ),
            },
            has(d.objectives) && { id: "objectives", label: "Objectives", content: <NumberedList items={d.objectives!} /> },
            has(d.approach) && { id: "approach", label: "Design approach", content: <Prose text={d.approach!} /> },
            d.research && has(d.research.summary) && {
              id: "discovery",
              label: "Discovery",
              content: (
                <div className="space-y-10">
                  <Prose text={d.research.summary} />
                  {has(d.research.media) && <Gallery items={d.research.media!} layout="grid-2" />}
                </div>
              ),
            },
            has(d.flows) && { id: "flows", label: "User flows", layout: "full", content: <Gallery items={d.flows!} /> },
            has(d.architecture) && { id: "architecture", label: "Information architecture", layout: "full", content: <Gallery items={d.architecture!} /> },
            has(d.wireframes) && {
              id: "wireframes",
              label: "Wireframes",
              layout: "full",
              content: (
                <div className="rounded-[var(--radius-panel)] bg-stone p-5 md:p-10">
                  <p className="label mb-6 text-muted">Low fidelity · structure before style</p>
                  <Gallery items={d.wireframes!} layout={d.wireframes!.length > 2 ? "grid-3" : "grid-2"} />
                </div>
              ),
            },
            has(d.exploration) && { id: "exploration", label: "Design exploration", layout: "full", content: <Gallery items={d.exploration!} layout="grid-2" /> },
            d.visualDirection && (has(d.visualDirection.body) || has(d.visualDirection.palette) || has(d.visualDirection.typefaces) || has(d.visualDirection.media)) && {
              id: "visual-direction",
              label: "Visual direction",
              layout: "full",
              content: (
                <div className="space-y-12">
                  {has(d.visualDirection.body) && <Prose text={d.visualDirection.body!} />}
                  {has(d.visualDirection.palette) && <PaletteView colours={d.visualDirection.palette!} />}
                  {has(d.visualDirection.typefaces) && <TypefaceView typefaces={d.visualDirection.typefaces!} />}
                  {has(d.visualDirection.media) && <Gallery items={d.visualDirection.media!} layout="grid-2" />}
                </div>
              ),
            },
            d.designSystem && (has(d.designSystem.body) || has(d.designSystem.media)) && {
              id: "design-system",
              label: "Design system & components",
              layout: "full",
              content: (
                <div className="space-y-10">
                  {has(d.designSystem.body) && <Prose text={d.designSystem.body!} />}
                  {has(d.designSystem.media) && <Gallery items={d.designSystem.media!} layout="grid-2" />}
                </div>
              ),
            },
            has(desktopScreens) && {
              id: "screens",
              label: "Final interface designs",
              // A sideways rail only for several large captures; smaller sources sit in a grid at native size rather than being stretched.
              ...(desktopScreens.length > 1 && desktopScreens.every((m) => pxWidth(m) >= 1000)
                ? { layout: "bleed" as const, content: <Gallery items={desktopScreens} layout="rail" framed /> }
                : {
                    layout: "full" as const,
                    content: (
                      <Gallery
                        items={desktopScreens}
                        layout={desktopScreens.length === 1 ? "stack" : desktopScreens.length === 2 ? "grid-2" : "grid-3"}
                        framed={desktopScreens.every((m) => pxWidth(m) >= 1000)}
                      />
                    ),
                  }),
            },
            has(tabletScreens) && { id: "tablet", label: "Tablet", layout: "full", content: <Gallery items={tabletScreens} layout="grid-2" framed /> },
            has(mobileScreens) && { id: "mobile", label: "Mobile screens", layout: "full", content: <MobileScreens items={mobileScreens} /> },
            d.prototype && (d.prototype.video || d.prototype.note) && {
              id: "prototype",
              label: "Prototype",
              layout: "full",
              content: (
                <div className="space-y-6">
                  {d.prototype.video && <Media item={d.prototype.video} sizes="100vw" className="rounded-[var(--radius-tile)] bg-ink" />}
                  {d.prototype.note && <p className="measure text-[1.04rem] leading-relaxed">{d.prototype.note}</p>}
                  <ProjectLinks links={designLinks} />
                </div>
              ),
            },
            has(d.decisions) && { id: "decisions", label: "Design decisions", layout: "full", content: <Decisions decisions={d.decisions!} /> },
            has(d.comparisons) && { id: "before-after", label: "Before & after", layout: "full", content: <Comparisons items={d.comparisons!} /> },
            has(project.outcome) && { id: "outcome", label: "Outcome", content: <Prose text={project.outcome!} className="t-lede" /> },
            (has(project.contributions) || has(project.credits) || has(project.tools)) && { id: "team", label: "Team & tools", content: <People project={project} /> },
          ]}
        />

        <RelatedProjects projects={related} />
        <ProjectCTA discipline="ui-ux" hasRelated={related.length > 0} />
      </article>
    </LightboxProvider>
  );
}

function ProductHero({ project, desktop, mobiles }: { project: ProductDesignProject; desktop?: MediaItem; mobiles: MediaItem[] }) {
  const hero = project.hero ?? project.cover;
  const ground = project.theme?.background ?? "var(--color-stone)";
  if (hero) {
    return (
      <ZoomGroup items={[hero]}>
        <div className="overflow-hidden rounded-[var(--radius-panel)]" style={{ background: ground }}>
          <Zoomable index={0}>
            <Media item={hero} sizes="(min-width: 1320px) 1240px, 100vw" priority />
          </Zoomable>
        </div>
      </ZoomGroup>
    );
  }
  if (desktop || mobiles.length) {
    const items = [...(desktop ? [desktop] : []), ...mobiles];
    return (
      <ZoomGroup items={items}>
        <div className="flex items-end gap-[3%] rounded-[var(--radius-panel)] p-[5%]" style={{ background: ground }}>
          {desktop && (
            <div className="min-w-0 flex-[3.4] overflow-hidden rounded-lg shadow-[0_30px_70px_-34px_rgb(1_0_112/0.55)]">
              <Zoomable index={0}>
                <Media item={desktop} sizes="(min-width: 768px) 62vw, 70vw" priority />
              </Zoomable>
            </div>
          )}
          {mobiles.map((m, i) => (
            <div key={i} className={cx("min-w-0 flex-1", !desktop && "max-w-[16rem]")}>
              <PhoneFrame>
                <Zoomable index={items.indexOf(m)}>
                  <Media item={m} sizes="(min-width: 1280px) 16vw, (min-width: 768px) 34vw, 40vw" priority={!desktop} />
                </Zoomable>
              </PhoneFrame>
            </div>
          ))}
        </div>
      </ZoomGroup>
    );
  }
  return (
    <div className="relative aspect-[16/9] overflow-hidden rounded-[var(--radius-panel)]">
      <ProjectPlate project={project} size="hero" />
    </div>
  );
}

/** Mobile screens in device frames: a staggered row on desktop, a swipeable rail on phones. */
function MobileScreens({ items }: { items: MediaItem[] }) {
  return (
    <ZoomGroup items={items}>
      <div className="rounded-[var(--radius-panel)] bg-stone py-8 md:p-12">
        <ul className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:flex-wrap md:justify-center md:gap-x-10 md:gap-y-12 md:overflow-visible md:px-0" aria-label="Mobile screens">
          {items.map((m, i) => (
            <li key={i} className={cx("w-[58vw] max-w-[16rem] shrink-0 snap-center md:w-[15rem]", i % 2 === 1 && "md:mt-12")}>
              <figure>
                <PhoneFrame>
                  <Zoomable index={i}>
                    <Media item={m} sizes="(min-width: 768px) 20vw, 58vw" />
                  </Zoomable>
                </PhoneFrame>
                {m.caption && <figcaption className="mt-3 text-[0.88rem] text-muted">{m.caption}</figcaption>}
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </ZoomGroup>
  );
}

function Decisions({ decisions }: { decisions: NonNullable<NonNullable<ProductDesignProject["product"]>["decisions"]> }) {
  const media = decisions.map((x) => x.media).filter((m): m is MediaItem => !!m);
  return (
    <ZoomGroup items={media}>
      <ol className="flex flex-col">
        {decisions.map((dec, i) => (
          <li key={dec.title} className="grid gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-10">
            <span className="label tabular-nums text-muted md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
            <div className={dec.media ? "md:col-span-4" : "md:col-span-8"}>
              <h3 className="t-title">{dec.title}</h3>
              <p className="mt-3 text-[1.04rem] leading-relaxed">{dec.rationale}</p>
            </div>
            {dec.media && (
              <div className="overflow-hidden rounded-[var(--radius-tile)] bg-stone md:col-span-7">
                <Zoomable index={media.indexOf(dec.media)}>
                  <Media item={dec.media} sizes="(min-width: 768px) 55vw, 100vw" />
                </Zoomable>
              </div>
            )}
          </li>
        ))}
      </ol>
    </ZoomGroup>
  );
}

function Comparisons({ items }: { items: NonNullable<NonNullable<ProductDesignProject["product"]>["comparisons"]> }) {
  const media = items.flatMap((c) => [c.before, c.after]);
  return (
    <ZoomGroup items={media}>
      <div className="flex flex-col gap-14">
        {items.map((c, i) => (
          <figure key={i}>
            <div className="grid gap-4 sm:grid-cols-2 md:gap-6">
              {(["before", "after"] as const).map((k, j) => (
                <div key={k}>
                  <p className={cx("label mb-3", k === "after" ? "text-navy" : "text-muted")}>{k === "before" ? "Before" : "After"}</p>
                  <div className="overflow-hidden rounded-[var(--radius-tile)] bg-stone">
                    <Zoomable index={i * 2 + j}>
                      <Media item={c[k]} sizes="(min-width: 640px) 50vw, 100vw" />
                    </Zoomable>
                  </div>
                </div>
              ))}
            </div>
            {c.caption && <figcaption className="mt-4 text-[0.95rem] text-muted">{c.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </ZoomGroup>
  );
}
