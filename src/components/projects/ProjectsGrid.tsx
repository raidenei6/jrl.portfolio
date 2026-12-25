"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projectCategories, projects } from "@/data/projects";

const filters = ["All", ...projectCategories];

export function ProjectsGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const visibleProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) =>
          project.category.includes(selectedCategory),
        );

  return (
    <>
      <div
        role="group"
        aria-label="Filter projects by category"
        className="mb-9 flex flex-wrap gap-2"
      >
        {filters.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={selectedCategory === category}
            onClick={() => setSelectedCategory(category)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
              selectedCategory === category
                ? "border-[var(--gold-primary)] bg-[var(--gold-primary)] text-[var(--dark-text)]"
                : "border-black/15 bg-transparent text-black/70 hover:border-[var(--gold-dark)]"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visibleProjects.length}{" "}
        {visibleProjects.length === 1 ? "project" : "projects"}.
      </p>
      <div className="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visibleProjects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </>
  );
}
