import ProjectImage from "@/src/components/projects/ProjectImage";
import type { ProjectThumbnailProps } from "@/src/types/project";
import {
  getProjectStatusLabel,
  getProjectStatusStyle,
} from "@/src/utils/projects";

export default function ProjectThumbnail({
  project,
  featured = false,
}: ProjectThumbnailProps) {
  return (
    <div
      className={`relative overflow-hidden bg-muted ${
        featured
          ? "aspect-[16/9] rounded-xl"
          : "aspect-[16/10] rounded-xl"
      }`}
    >
      <ProjectImage
        src={project.thumbnail}
        alt={`${project.title} preview`}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        fallbackText="Project Preview"
        fallbackTextClassName="text-xs"
      />

      <div className="absolute left-3 top-3">
        <span
          className={`rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-md ${getProjectStatusStyle(
            project.status
          )}`}
        >
          {getProjectStatusLabel(project.status)}
        </span>
      </div>
    </div>
  );
}
