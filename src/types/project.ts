export type ProjectStatus =
  | "completed"
  | "in-progress"
  | "maintenance"
  | "archived";

export type ProjectCategory =
  | "web"
  | "mobile"
  | "desktop"
  | "api"
  | "other";

export interface ProjectCategoryOption {
  id: ProjectCategory;
  label: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured?: boolean;
  thumbnail: string;
  media?: string[];
  technologies: string[];
  features?: string[];
  responsibilities?: string[];
  startDate: string;
  endDate: string | null;
  links?: {
    live?: string;
    github?: string;
    documentation?: string;
    demo?: string;
  };
}

export interface ProjectProps {
  project: Project;
}

export interface ProjectThumbnailProps extends ProjectProps {
  featured?: boolean;
}

export interface ProjectImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackText?: string;
  fallbackTextClassName?: string;
}

export interface TechnologyTagsProps {
  technologies: string[];
  limit?: number;
  variant?: "card" | "detail";
}
