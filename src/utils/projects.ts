import { projectCategories, projects } from "@/src/constants/projects";
import type { ProjectCategory, ProjectStatus } from "@/src/types/project";

const projectStatusLabels: Record<ProjectStatus, string> = {
  completed: "Completed",
  "in-progress": "In Progress",
  maintenance: "Maintenance",
  archived: "Archived",
};

const projectStatusStyles: Record<ProjectStatus, string> = {
  completed: "bg-green-500/10 text-green-600 border-green-500/20",
  "in-progress": "bg-amber-500/10 text-amber-600 border-amber-500/20",
  maintenance: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  archived: "bg-muted text-muted-foreground border-border",
};

export function getProjectCategoryLabel(category: ProjectCategory) {
  return (
    projectCategories.find((item) => item.id === category)?.label ?? category
  );
}

export function getProjectStatusLabel(status: ProjectStatus) {
  return projectStatusLabels[status];
}

export function getProjectStatusStyle(status: ProjectStatus) {
  return projectStatusStyles[status];
}

export function getProjectCountByCategory(category: ProjectCategory) {
  return projects.filter((project) => project.category === category).length;
}
