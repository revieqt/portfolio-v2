import Link from "next/link";

import ProjectLinks from "@/src/components/projects/ProjectLinks";
import ProjectThumbnail from "@/src/components/projects/ProjectThumbnail";
import TechnologyTags from "@/src/components/projects/TechnologyTags";
import type { ProjectProps } from "@/src/types/project";
import { formatMonthYear } from "@/src/utils/date";

export default function ProjectCard({ project }: ProjectProps) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg sm:p-5">
      <ProjectThumbnail project={project} />

      <div className="flex flex-1 flex-col pt-5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            {project.category}
          </span>

          <h3 className="mt-1 text-lg font-bold leading-snug">
            {project.title}
          </h3>

          {project.subtitle && (
            <p className="mt-1 text-sm text-muted-foreground">
              {project.subtitle}
            </p>
          )}
        </div>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-4">
          <TechnologyTags technologies={project.technologies} limit={4} />
        </div>

        <div className="mt-auto border-t border-border pt-4 mt-5">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-muted-foreground">
              {formatMonthYear(project.startDate)}
              {" – "}
              {project.endDate
                ? formatMonthYear(project.endDate)
                : "Present"}
            </span>

            <ProjectLinks project={project} />
          </div>
        </div>
      </div>

      <Link
        href={`/projects/${project.id}`}
        aria-label={`View details for ${project.title}`}
        className="absolute inset-0 z-0 rounded-2xl"
      />
    </article>
  );
}
