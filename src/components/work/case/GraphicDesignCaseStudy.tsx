import Image from "next/image";
import type { GraphicDesignProject, MediaItem, Project } from "@/content/work/types";
import { disciplines, formatProjectDate, projectTypeLabels, statusLabels, subcategoryLabels } from "@/content/work/categories";
import { Media, pxWidth } from "../Media";
import { Gallery, type GalleryLayout } from "../Gallery";
import { LightboxProvider, ZoomGroup, Zoomable } from "../Lightbox";
import { BackToWork, NumberedList, PaletteView, People, ProjectCTA, ProjectLinks, Prose, RelatedProjects, Sections, TypefaceView, has, readableOn } from "./parts";

/**
 * Template C: graphic design & brand identity.
 * An exhibition: the artwork opens the page, facts sit on a placard, and every
 * piece is a numbered figure shown at its own proportions, uncropped.
 */
export function GraphicDesignCaseStudy({ project, related }: { project: GraphicDesignProject; related: Project[] }) {
  const g = project.graphic ?? {};
  const subs = project.subcategories.filter((s) => disciplines["graphic-design"].subcategories.includes(s));

  // Figures are numbered continuously through the exhibition.
  const groups = [g.artwork, g.variations, g.logos, g.applications, g.mockups, g.campaign, g.supporting];
  const starts = groups.map((_, i) => 1 + groups.slice(0, i).reduce((n, items) => n + (items?.length ?? 0), 0));
  const [artworkStart, variationsStart, logosStart, applicationsStart, mockupsStart, campaignStart, supportingStart] = starts as [number, number, number, number, number, number, number];

  const placard: [string, string][] = [];
  if (project.client) placard.push(["Client", project.client]);
  const date = formatProjectDate(project);
  if (date) placard.push(["Year", date]);
  placard.push(["Discipline", subs.length ? subs.map((s) => subcategoryLabels[s]).join(", ") : disciplines["graphic-design"].short]);
  if (project.projectType) placard.push(["Type", projectTypeLabels[project.projectType]]);
  placard.push(["Status", statusLabels[project.status]]);

  return (
    <LightboxProvider>
      <article>
        <Opening project={project} />

        {/* Placard */}
        <div className="wrap pt-10 md:pt-14">
          <div className="flex items-center justify-between gap-6">
            <BackToWork />
            <p className="label text-muted">{disciplines["graphic-design"].short}</p>
          </div>
          <dl className="mt-8 grid grid-cols-2 border-t border-line md:grid-cols-5">
            {placard.map(([k, v]) => (
              <div key={k} className="border-b border-line py-5 pr-4 md:border-b-0 md:py-6">
                <dt className="label text-muted">{k}</dt>
                <dd className="mt-2 font-medium text-navy">{v}</dd>
              </div>
            ))}
          </dl>
          {project.services?.length ? <p className="label mt-6 text-muted">{project.services.join(" / ")}</p> : null}
          <p className="t-heading mt-14 max-w-[30ch] text-navy md:mt-24">{project.summary}</p>
        </div>

        <Sections
          className="mt-24 md:mt-32"
          list={[
            has(project.overview) && { id: "overview", label: "Overview", content: <Prose text={project.overview!} className="t-lede" /> },
            has(g.brief) && { id: "brief", label: "Creative brief", content: <Prose text={g.brief!} className="t-lede" /> },
            has(g.objective) && {
              id: "objective",
              label: "Design objective",
              layout: "full",
              content: (
                <div className="border-b border-line pb-14 md:pb-20">
                  <Prose text={g.objective!} className="max-w-[22ch] text-[clamp(2rem,5vw,4.2rem)] leading-[1.02] font-bold tracking-[-0.04em] text-navy" />
                </div>
              ),
            },
            has(g.direction) && { id: "direction", label: "Creative direction", content: <Prose text={g.direction!} className="t-lede" /> },
            has(g.artwork) && { id: "artwork", label: "Final artwork", layout: "full", content: <Gallery items={g.artwork!} layout={masonryFor(g.artwork!)} figStart={artworkStart} /> },
            has(g.variations) && { id: "variations", label: "Design variations", layout: "full", content: <Gallery items={g.variations!} layout="grid-3" figStart={variationsStart} /> },
            has(g.palette) && { id: "colour", label: "Colour", layout: "full", content: <PaletteView colours={g.palette!} tall /> },
            has(g.typefaces) && { id: "typography", label: "Typography", layout: "full", content: <TypefaceView typefaces={g.typefaces!} /> },
            has(g.logos) && { id: "logos", label: "Logo variations", layout: "full", content: <Logos items={g.logos!} figStart={logosStart} /> },
            has(g.applications) && { id: "applications", label: "Brand applications", layout: "full", content: <Gallery items={g.applications!} layout={masonryFor(g.applications!)} figStart={applicationsStart} /> },
            has(g.mockups) && { id: "mockups", label: "Mockups", layout: "full", content: <Gallery items={g.mockups!} layout={g.mockups!.length > 1 ? "grid-2" : "stack"} figStart={mockupsStart} /> },
            has(g.campaign) && { id: "campaign", label: "Adaptations", layout: "full", content: <Gallery items={g.campaign!} layout={masonryFor(g.campaign!)} figStart={campaignStart} /> },
            has(g.supporting) && { id: "supporting", label: "Supporting material", layout: "full", content: <Gallery items={g.supporting!} layout="grid-3" figStart={supportingStart} /> },
            has(g.decisions) && { id: "decisions", label: "Key decisions", content: <NumberedList items={g.decisions!} large /> },
            has(project.outcome) && { id: "outcome", label: "Outcome", content: <Prose text={project.outcome!} className="t-lede" /> },
            (has(project.contributions) || has(project.credits) || has(project.tools)) && { id: "credits", label: "Credits", content: <People project={project} /> },
            has(project.links) && { id: "links", label: "Links", content: <ProjectLinks links={project.links} /> },
          ]}
        />

        <RelatedProjects projects={related} />
        <ProjectCTA discipline="graphic-design" hasRelated={related.length > 0} />
      </article>
    </LightboxProvider>
  );
}

/**
 * Gallery density follows the source files: small originals sit three to a row
 * so they display near native size instead of being enlarged and softened.
 */
function masonryFor(items: MediaItem[]): GalleryLayout {
  if (items.length < 2) return "stack";
  const widths = items.map(pxWidth).filter(Boolean).sort((a, b) => a - b);
  const median = widths[Math.floor(widths.length / 2)] ?? 0;
  return median && median < 700 && items.length >= 3 ? "masonry-3" : "masonry";
}

/** Opening plate: the hero artwork, uncropped on its ground, or a typographic plate. */
function Opening({ project }: { project: GraphicDesignProject }) {
  const hero = project.hero ?? project.cover;
  if (hero) {
    const ground = hero.ground ?? "var(--color-stone)";
    const contain = hero.fit !== "cover";
    // A dark ground needs the light header, or the navy logo disappears into it.
    const darkGround = !!hero.ground?.startsWith("#") && readableOn(hero.ground) === "#f4f4f4";
    return (
      <header>
        <ZoomGroup items={[hero]}>
          <div
            className="relative h-[78svh] min-h-[26rem] w-full overflow-hidden"
            style={{ background: ground }}
            {...(darkGround ? { "data-header-inverse": "" } : {})}
          >
            <Zoomable index={0} className="absolute inset-0 h-full">
              {contain ? (
                // Contained artwork is centred and never enlarged past its own pixel size.
                <div className="absolute inset-[6%] flex items-center justify-center md:inset-[7%]">
                  <Image
                    src={hero.src}
                    alt={hero.alt}
                    priority
                    quality={90}
                    sizes="100vw"
                    {...(typeof hero.src === "string" ? { width: hero.width ?? 1600, height: hero.height ?? 1000 } : {})}
                    className="h-auto max-h-full w-auto max-w-full object-contain"
                    style={{ maxWidth: `min(100%, ${pxWidth(hero) || 1600}px)` }}
                  />
                </div>
              ) : (
                <div className="absolute inset-0">
                  <Media item={{ ...hero, fit: "cover" }} fill priority sizes="100vw" quality={90} />
                </div>
              )}
            </Zoomable>
          </div>
        </ZoomGroup>
        <div className="wrap pt-12 md:pt-16">
          <h1 className="t-display-xl">
            <span className="rise"><span>{project.title}</span></span>
          </h1>
        </div>
      </header>
    );
  }
  const theme = project.theme ?? { background: "#010070", foreground: "#f4f4f4", accent: "#fef457" };
  return (
    <header className="on-navy" data-header-inverse style={{ background: theme.background, color: theme.foreground }}>
      <div className="wrap flex min-h-[78svh] flex-col justify-end pt-36 pb-12 md:pb-16">
        {project.client && <p className="label opacity-70">{project.client}</p>}
        <h1 className="t-display-xl mt-6" style={{ color: theme.foreground }}>
          <span className="rise"><span>{project.title}</span></span>
        </h1>
        {project.plateLine && (
          <p className="fade-up mt-6 text-[clamp(1.2rem,2.4vw,2rem)] font-semibold tracking-[-0.02em]" style={{ color: theme.accent ?? theme.foreground }}>
            {project.plateLine}
          </p>
        )}
      </div>
    </header>
  );
}

/** Logo variations, each on its own ground, uncropped. */
function Logos({ items, figStart }: { items: MediaItem[]; figStart: number }) {
  return (
    <ZoomGroup items={items}>
      <div className="grid gap-px overflow-hidden rounded-[var(--radius-tile)] bg-line sm:grid-cols-2">
        {items.map((m, i) => (
          <figure key={i} className="relative" style={{ background: m.ground ?? "var(--color-paper)" }}>
            <Zoomable index={i}>
              <div className="flex aspect-[4/3] items-center justify-center p-[12%]">
                <Media item={m} sizes="(min-width: 640px) 30vw, 70vw" className="max-h-full object-contain" />
              </div>
            </Zoomable>
            <figcaption className="label absolute bottom-3 left-4 flex gap-3 text-[0.62rem]" style={{ color: m.ground?.startsWith("#") ? readableOn(m.ground) : "var(--color-muted)" }}>
              <span className="tabular-nums">Fig. {String(figStart + i).padStart(2, "0")}</span>
              {m.caption && <span>{m.caption}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </ZoomGroup>
  );
}
