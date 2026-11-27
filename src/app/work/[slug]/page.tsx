import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, getRelatedProjects, projects } from "@/content/work";
import { disciplines, subcategoryLabels } from "@/content/work/categories";
import type { Project } from "@/content/work/types";
import { pxWidth } from "@/components/work/Media";
import { site } from "@/content/site";
import { JsonLd, breadcrumbSchema, creativeWorkSchema, pageMetadata } from "@/lib/seo";
import { WebsiteCaseStudy } from "@/components/work/case/WebsiteCaseStudy";
import { ProductDesignCaseStudy } from "@/components/work/case/ProductDesignCaseStudy";
import { GraphicDesignCaseStudy } from "@/components/work/case/GraphicDesignCaseStudy";

type Props = { params: Promise<{ slug: string }> };

/** Only published projects get a route; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

/** A project image is used for sharing only when it is large enough to look sharp (≥1200px wide). */
function shareImage(project: Project) {
  const item = project.cover ?? project.hero;
  if (!item || item.kind === "video") return undefined;
  const width = pxWidth(item);
  if (width < 1200) return undefined;
  const src = typeof item.src === "string" ? item.src : item.src.src;
  const height = typeof item.src === "string" ? item.height : item.src.height;
  return { url: src, width, height, alt: item.alt };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    path: `/work/${project.slug}`,
    title: project.seo?.title ?? `${project.title}: ${disciplines[project.discipline].short}`,
    description: project.seo?.description ?? project.summary,
    type: "article",
    image: shareImage(project),
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const related = getRelatedProjects(project, 2);

  const path = `/work/${project.slug}`;
  const structured = [
    breadcrumbSchema([
      { name: site.name, path: "/" },
      { name: "Work", path: "/work" },
      { name: project.title, path },
    ]),
    creativeWorkSchema({
      name: project.title,
      description: project.summary,
      path,
      image: shareImage(project)?.url,
      year: project.year,
      genre: project.subcategories.map((s) => subcategoryLabels[s]),
    }),
  ];

  return (
    <>
      <JsonLd data={structured} />
      {project.discipline === "websites" && <WebsiteCaseStudy project={project} related={related} />}
      {project.discipline === "ui-ux" && <ProductDesignCaseStudy project={project} related={related} />}
      {project.discipline === "graphic-design" && <GraphicDesignCaseStudy project={project} related={related} />}
    </>
  );
}
