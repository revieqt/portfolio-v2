"use client";

import { useMemo, useState } from "react";
import { ChevronRight, Code2, Layers3 } from "lucide-react";

import FeaturedProjectCard from "@/src/components/projects/FeaturedProjectCard";
import ProjectCard from "@/src/components/projects/ProjectCard";
import {
  projectCategories,
  projects,
} from "@/src/constants/projects";
import type { ProjectCategory } from "@/src/types/project";
import { getProjectCountByCategory } from "@/src/utils/projects";

export default function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<ProjectCategory | "all">("all");

  const featuredProjects = useMemo(
    () => projects.filter((project) => project.featured === true),
    []
  );

  const filteredProjects = useMemo(() => {
    if (activeTab === "all") return projects;

    return projects.filter((project) => project.category === activeTab);
  }, [activeTab]);

  return (
    <section id="projects" className="w-full py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-2 text-sm font-medium">
            <Code2 className="h-4 w-4 text-primary" />
            My Work
          </div>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            My Projects
          </h2>

          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            A collection of applications, experiments, and solutions I&apos;ve
            designed and developed using different technologies.
          </p>
        </div>

        {featuredProjects.length > 0 && (
          <div className="mb-20">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-primary">
                  <Layers3 className="h-4 w-4" />
                  Selected Work
                </div>

                <h3 className="text-2xl font-bold sm:text-3xl">
                  Featured Projects
                </h3>

                <p className="mt-2 text-sm text-muted-foreground">
                  A closer look at some of my highlighted projects.
                </p>
              </div>

              <span className="text-sm text-muted-foreground">
                {featuredProjects.length} featured
              </span>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((project) => (
                <FeaturedProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        )}

        <div>
          <div className="mb-7">
            <h3 className="text-2xl font-bold sm:text-3xl">
              Explore Projects
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Browse through my development work by category.
            </p>
          </div>

          <div className="mb-8 flex gap-2 overflow-x-auto border-b border-border pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <button
              onClick={() => setActiveTab("all")}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === "all"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              All
              <span className="ml-2 opacity-70">{projects.length}</span>
            </button>

            {projectCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  activeTab === category.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {category.label}
                <span className="ml-2 opacity-70">
                  {getProjectCountByCategory(category.id)}
                </span>
              </button>
            ))}
          </div>

          {filteredProjects.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border px-6 py-16 text-center">
              <Code2 className="mb-4 h-10 w-10 text-muted-foreground" />

              <h4 className="font-semibold">No projects found</h4>

              <p className="mt-2 text-sm text-muted-foreground">
                There are currently no projects in this category.
              </p>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
            <p className="text-sm text-muted-foreground">
              Showing {filteredProjects.length} of {projects.length} projects
            </p>

            {activeTab !== "all" && (
              <button
                onClick={() => setActiveTab("all")}
                className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:opacity-70"
              >
                View all projects
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
