import Link from "next/link";
import { CalendarDays, Layers3 } from "lucide-react";

import ProjectLinks from "@/src/components/projects/ProjectLinks";
import ProjectThumbnail from "@/src/components/projects/ProjectThumbnail";
import TechnologyTags from "@/src/components/projects/TechnologyTags";
import type { ProjectProps } from "@/src/types/project";
import { formatMonthYear } from "@/src/utils/date";

export default function FeaturedProjectCard({ project }: ProjectProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl sm:p-5">
      <ProjectThumbnail project={project} featured />

      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              {project.category} Project
            </span>

            <h3 className="mt-1 text-xl font-bold">{project.title}</h3>

            {project.subtitle && (
              <p className="mt-1 text-sm font-medium text-muted-foreground">
                {project.subtitle}
              </p>
            )}
          </div>

          <span className="flex shrink-0 items-center justify-center rounded-full bg-primary/10 p-2 text-primary">
            <Layers3 className="h-5 w-5" />
          </span>
        </div>

        <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-5">
          <TechnologyTags technologies={project.technologies} limit={4} />
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 mt-6">
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <CalendarDays className="h-3.5 w-3.5" />
            {formatMonthYear(project.startDate)}
            {" – "}
            {project.endDate
              ? formatMonthYear(project.endDate)
              : "Present"}
          </span>

          <ProjectLinks project={project} />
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
