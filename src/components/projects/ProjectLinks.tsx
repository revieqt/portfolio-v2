import { ExternalLink, Globe } from "lucide-react";

import type { ProjectProps } from "@/src/types/project";

export default function ProjectLinks({ project }: ProjectProps) {
  return (
    <div className="flex items-center gap-2">
      {project.links?.live && (
        <a
          href={project.links.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${project.title}`}
          className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border transition-colors hover:bg-muted"
        >
          <Globe className="h-4 w-4" />
        </a>
      )}

      {project.links?.github && (
        <a
          href={project.links.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} GitHub`}
          className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border transition-colors hover:bg-muted"
        >
          {/* <Github className="h-4 w-4" /> */}
        </a>
      )}

      {project.links?.documentation && (
        <a
          href={project.links.documentation}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} documentation`}
          className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border transition-colors hover:bg-muted"
        >
          <ExternalLink className="h-4 w-4" />
        </a>
      )}
    </div>
  );
}
