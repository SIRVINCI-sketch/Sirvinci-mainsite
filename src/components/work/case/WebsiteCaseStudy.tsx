import type { MediaItem, Project, WebsiteProject } from "@/content/work/types";
import { disciplines, subcategoryLabels } from "@/content/work/categories";
import { TextLink, cx } from "@/components/ui";
import { BrowserFrame, Media, PhoneFrame, ProjectPlate, TabletFrame, hostOf } from "../Media";
import { Gallery } from "../Gallery";
import { LightboxProvider, ZoomGroup, Zoomable } from "../Lightbox";
import { LivePreview } from "../LivePreview";
import { BackToWork, FactList, NumberedList, People, ProjectCTA, ProjectLinks, Prose, RelatedProjects, Sections, has, projectFacts } from "./parts";

/**
 * Template A: websites & digital development.
 * Presents an implemented experience: what was built, why, how, and where to
 * see it running. The live site is linked, never required.
 */
export function WebsiteCaseStudy({ project, related }: { project: WebsiteProject; related: Project[] }) {
  const w = project.website ?? {};
  const live = project.links?.find((l) => l.kind === "live");
  const host = hostOf(live?.url);
  const hero = project.hero ?? project.cover ?? w.pages?.find((m) => m.kind !== "video");
  const heroMobile = w.responsive?.find((m) => m.device === "mobile" && m.kind !== "video");
  const subs = project.subcategories.filter((s) => disciplines.websites.subcategories.includes(s));
  const otherLinks = project.links?.filter((l) => l.kind !== "live");

  return (
    <LightboxProvider>
      <article>
        <header className="wrap pt-32 md:pt-44">
          <BackToWork />
          <div className="mt-10 grid gap-12 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-7">
              <p className="label text-muted">
                {disciplines.websites.short}
                {subs.length ? ` · ${subs.map((s) => subcategoryLabels[s]).join(", ")}` : ""}
              </p>
              <h1 className="t-display mt-5">
                <span className="rise"><span>{project.title}</span></span>
              </h1>
              <p className="t-lede fade-up mt-7 max-w-[46ch]">{project.summary}</p>
              {live && (
                <div className="mt-8">
                  <TextLink href={live.url} external className="text-navy">
                    {live.label ?? `Visit ${host ?? "the live website"}`}
                  </TextLink>
                </div>
              )}
            </div>
            <div className="flex items-end md:col-span-4 md:col-start-9">
              <FactList rows={projectFacts(project)} className="w-full" />
            </div>
          </div>
        </header>

        {/* Hero: the site itself, desktop with its mobile view alongside. */}
        <div className="wrap mt-14 md:mt-20">
          {hero ? (
            <ZoomGroup items={[hero, ...(heroMobile ? [heroMobile] : [])]}>
              <div className="relative pb-[8%] md:pb-[5%]">
                <BrowserFrame host={host}>
                  <Zoomable index={0}>
                    <Media item={hero} sizes="(min-width: 1320px) 1240px, 100vw" priority />
                  </Zoomable>
                </BrowserFrame>
                {heroMobile && (
                  <div className="absolute right-[3%] bottom-0 w-[22%] max-w-[15rem] min-w-[5.5rem]">
                    <PhoneFrame>
                      <Zoomable index={1}>
                        <Media item={heroMobile} sizes="15rem" />
                      </Zoomable>
                    </PhoneFrame>
                  </div>
                )}
              </div>
            </ZoomGroup>
          ) : (
            <div className="relative aspect-[16/9] overflow-hidden rounded-[var(--radius-tile)]">
              <ProjectPlate project={project} size="hero" />
            </div>
          )}
        </div>

        <Sections
          className="mt-24 md:mt-32"
          list={[
            has(project.overview) && { id: "overview", label: "Overview", content: <Prose text={project.overview!} className="t-lede" /> },
            has(w.brief) && { id: "background", label: "Background", content: <Prose text={w.brief!} /> },
            has(w.problem) && { id: "opportunity", label: "The opportunity", content: <Prose text={w.problem!} /> },
            has(w.objectives) && { id: "objectives", label: "Objectives", content: <NumberedList items={w.objectives!} /> },
            has(w.approach) && { id: "approach", label: "Our approach", content: <Prose text={w.approach!} /> },
            has(w.process) && {
              id: "process",
              label: "Design & development",
              content: (
                <ol className="grid gap-px overflow-hidden rounded-[var(--radius-tile)] bg-line sm:grid-cols-2">
                  {w.process!.map((step, i) => (
                    <li key={step.title} className="bg-paper p-6 md:p-8">
                      <p className="label tabular-nums text-muted">Step {String(i + 1).padStart(2, "0")}</p>
                      <h3 className="t-title mt-3">{step.title}</h3>
                      <p className="mt-2 text-[1rem] leading-relaxed">{step.body}</p>
                    </li>
                  ))}
                </ol>
              ),
            },
            has(w.features) && { id: "features", label: "Key features", layout: "full", content: <Features features={w.features!} /> },
            has(w.pages) && { id: "presentation", label: "Final presentation", layout: "full", content: <Gallery items={w.pages!} framed /> },
            has(w.responsive) && { id: "responsive", label: "Responsive design", layout: "full", content: <Responsive items={w.responsive!} /> },
            has(w.videos) && { id: "in-use", label: "In use", layout: "full", content: <Gallery items={w.videos!} layout={w.videos!.length > 1 ? "grid-2" : "stack"} /> },
            has(project.outcome) && { id: "outcome", label: "Outcome", content: <Prose text={project.outcome!} className="t-lede" /> },
            (has(project.contributions) || has(project.credits) || has(project.tools)) && { id: "team", label: "Team & technology", content: <People project={project} /> },
            (live || has(otherLinks)) && {
              id: "visit",
              label: "See it live",
              content: (
                <div className="space-y-8">
                  <ProjectLinks links={project.links} />
                  {live && w.allowEmbed && <LivePreview url={live.url} title={project.title} />}
                </div>
              ),
            },
          ]}
        />

        <RelatedProjects projects={related} />
        <ProjectCTA discipline="websites" hasRelated={related.length > 0} />
      </article>
    </LightboxProvider>
  );
}

function Features({ features }: { features: NonNullable<NonNullable<WebsiteProject["website"]>["features"]> }) {
  const media = features.map((f) => f.media).filter((m): m is MediaItem => !!m);
  return (
    <ZoomGroup items={media}>
      <div className="flex flex-col gap-14 md:gap-20">
        {features.map((f, i) => {
          // Features with an image alternate sides; text-only features stay in the reading column.
          const flip = !!f.media && media.indexOf(f.media) % 2 === 1;
          return (
          <div key={f.title} className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
            <div className={cx(f.media ? "md:col-span-4" : "md:col-span-8", flip && "md:order-2 md:col-start-9")}>
              <p className="label tabular-nums text-muted">Feature {String(i + 1).padStart(2, "0")}</p>
              <h3 className="t-title mt-3">{f.title}</h3>
              <p className="mt-3 text-[1.04rem] leading-relaxed">{f.body}</p>
            </div>
            {f.media && (
              <div className={cx("md:col-span-8", flip && "md:order-1 md:col-start-1")}>
                {f.media.kind === "video" ? (
                  <Media item={f.media} sizes="(min-width: 768px) 66vw, 100vw" className="rounded-[var(--radius-tile)] bg-ink" />
                ) : (
                  <div className="overflow-hidden rounded-[var(--radius-tile)] bg-stone">
                    <Zoomable index={media.indexOf(f.media)}>
                      <Media item={f.media} sizes="(min-width: 768px) 66vw, 100vw" />
                    </Zoomable>
                  </div>
                )}
                {f.media.caption && <p className="mt-3 text-[0.9rem] text-muted">{f.media.caption}</p>}
              </div>
            )}
          </div>
          );
        })}
      </div>
    </ZoomGroup>
  );
}

/** Desktop, tablet and mobile side by side, so the responsive behaviour reads at a glance. */
function Responsive({ items }: { items: MediaItem[] }) {
  const images = items.filter((m) => m.kind !== "video");
  const desktop = images.filter((m) => m.device === "desktop" || !m.device);
  const tablet = images.filter((m) => m.device === "tablet");
  const mobile = images.filter((m) => m.device === "mobile");
  const at = (m: MediaItem) => images.indexOf(m);

  return (
    <ZoomGroup items={images}>
      <div className="rounded-[var(--radius-panel)] bg-stone p-5 md:p-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:gap-8">
          {desktop[0] && (
            <figure className="min-w-0 md:flex-[3.2]">
              <BrowserFrame>
                <Zoomable index={at(desktop[0])}>
                  <Media item={desktop[0]} sizes="(min-width: 768px) 55vw, 100vw" />
                </Zoomable>
              </BrowserFrame>
              <figcaption className="label mt-3 text-muted">Desktop</figcaption>
            </figure>
          )}
          <div className="flex items-end gap-5 md:contents">
            {tablet[0] && (
              <figure className="min-w-0 flex-[1.4] md:flex-[1.3]">
                <TabletFrame>
                  <Zoomable index={at(tablet[0])}>
                    <Media item={tablet[0]} sizes="(min-width: 768px) 22vw, 45vw" />
                  </Zoomable>
                </TabletFrame>
                <figcaption className="label mt-3 text-muted">Tablet</figcaption>
              </figure>
            )}
            {mobile[0] && (
              <figure className="min-w-0 flex-1 md:flex-[0.8]">
                <PhoneFrame>
                  <Zoomable index={at(mobile[0])}>
                    <Media item={mobile[0]} sizes="(min-width: 768px) 14vw, 80vw" />
                  </Zoomable>
                </PhoneFrame>
                <figcaption className="label mt-3 text-muted">Mobile</figcaption>
              </figure>
            )}
          </div>
        </div>
        {/* Any further screens follow, still grouped by device. */}
        {images.length > desktop.slice(0, 1).length + tablet.slice(0, 1).length + mobile.slice(0, 1).length && (
          <div className="mt-8 grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6">
            {[...desktop.slice(1), ...tablet.slice(1), ...mobile.slice(1)].map((m) => (
              <div key={at(m)} className="overflow-hidden rounded-lg bg-paper">
                <Zoomable index={at(m)}>
                  <Media item={m} sizes="16vw" />
                </Zoomable>
              </div>
            ))}
          </div>
        )}
      </div>
    </ZoomGroup>
  );
}
