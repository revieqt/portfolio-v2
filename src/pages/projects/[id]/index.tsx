import Head from "next/head";
import Link from "next/link";
import type {
  GetStaticPaths,
  GetStaticProps,
  InferGetStaticPropsType,
} from "next";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Code2,
  ExternalLink,
  Globe,
} from "lucide-react";

import ProjectImage from "@/src/components/projects/ProjectImage";
import TechnologyTags from "@/src/components/projects/TechnologyTags";
import { projects } from "@/src/constants/projects";
import type { Project } from "@/src/types/project";
import { formatMonthYear } from "@/src/utils/date";
import {
  getProjectCategoryLabel,
  getProjectStatusLabel,
  getProjectStatusStyle,
} from "@/src/utils/projects";

export const getStaticPaths = (() => ({
  paths: projects.map((project) => ({
    params: { id: project.id },
  })),
  fallback: false,
})) satisfies GetStaticPaths;

export const getStaticProps = (async ({ params }) => {
  const id = params?.id;

  if (typeof id !== "string") {
    return { notFound: true };
  }

  const project = projects.find((item) => item.id === id);

  if (!project) {
    return { notFound: true };
  }

  return { props: { project } };
}) satisfies GetStaticProps<{ project: Project }>;

export default function ProjectDetailsPage({
  project,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const categoryLabel = getProjectCategoryLabel(project.category);

  return (
    <>
      <Head>
        <title>{project.title} | Projects</title>
        <meta name="description" content={project.description} />
      </Head>

      <main className="w-full flex-1 py-12 sm:py-20">
        <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
          <Link
            href="/projects"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            All projects
          </Link>

          <article className="overflow-hidden rounded-3xl border border-border bg-card">
            <div className="relative aspect-[16/8] overflow-hidden bg-muted">
              <ProjectImage
                src={project.thumbnail}
                alt={`${project.title} preview`}
              />
              <span
                className={`absolute left-4 top-4 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-md ${getProjectStatusStyle(
                  project.status
                )}`}
              >
                {getProjectStatusLabel(project.status)}
              </span>
              {project.featured && (
                <span className="absolute right-4 top-4 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary backdrop-blur-md">
                  Featured
                </span>
              )}
            </div>

            <div className="p-6 sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                {categoryLabel}
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                {project.title}
              </h1>
              {project.subtitle && (
                <p className="mt-2 text-lg text-muted-foreground">
                  {project.subtitle}
                </p>
              )}
              <p className="mt-6 leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              <dl className="mt-8 grid gap-5 border-t border-border pt-6 sm:grid-cols-2">
                <div>
                  <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CalendarDays className="h-4 w-4" />
                    Timeline
                  </dt>
                  <dd className="mt-1 font-medium">
                    {formatMonthYear(project.startDate)}
                    {" – "}
                    {project.endDate
                      ? formatMonthYear(project.endDate)
                      : "Present"}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Category</dt>
                  <dd className="mt-1 font-medium">{categoryLabel}</dd>
                </div>
              </dl>

              <section className="mt-8 border-t border-border pt-6">
                <h2 className="font-semibold">Technologies</h2>
                <TechnologyTags
                  technologies={project.technologies}
                  limit={project.technologies.length}
                  variant="detail"
                />
              </section>

              {(project.features?.length || project.responsibilities?.length) ? (
                <div className="mt-8 grid gap-8 border-t border-border pt-6 sm:grid-cols-2">
                  {project.features && project.features.length > 0 && (
                    <section>
                      <h2 className="font-semibold">Key features</h2>
                      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                        {project.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {project.responsibilities &&
                    project.responsibilities.length > 0 && (
                      <section>
                        <h2 className="font-semibold">My contributions</h2>
                        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                          {project.responsibilities.map((responsibility) => (
                            <li key={responsibility}>{responsibility}</li>
                          ))}
                        </ul>
                      </section>
                    )}
                </div>
              ) : null}

              {project.media && project.media.length > 0 && (
                <section className="mt-8 border-t border-border pt-6">
                  <h2 className="font-semibold">Gallery</h2>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {project.media.map((image, index) => (
                      <div
                        key={image}
                        className="aspect-video overflow-hidden rounded-xl border border-border bg-muted"
                      >
                        <ProjectImage
                          src={image}
                          alt={`${project.title} screenshot ${index + 1}`}
                        />
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {(project.links?.live ||
                project.links?.demo ||
                project.links?.github ||
                project.links?.documentation) && (
                <section className="mt-8 border-t border-border pt-6">
                  <h2 className="font-semibold">Project links</h2>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-80"
                      >
                        <Globe className="h-4 w-4" />
                        Live project
                      </a>
                    )}
                    {project.links.demo && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-muted"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                        Demo
                      </a>
                    )}
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-muted"
                      >
                        <Code2 className="h-4 w-4" />
                        Source code
                      </a>
                    )}
                    {project.links.documentation && (
                      <a
                        href={project.links.documentation}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-muted"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Documentation
                      </a>
                    )}
                  </div>
                </section>
              )}
            </div>
          </article>
        </div>
      </main>
    </>
  );
}
