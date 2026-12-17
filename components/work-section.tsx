"use client";

import { useMemo, useState } from "react";
import { projects, type ProjectCategory } from "@/lib/data";
import { ProjectCard } from "@/components/project-card";

export function WorkSection() {
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");
  const [expanded, setExpanded] = useState<number[]>([]);

  const filteredProjects = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((p) => p.categories.includes(filter));
  }, [filter]);

  function toggleExpand(id: number) {
    setExpanded((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="flex scroll-mt-20 flex-col gap-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="work-heading" className="text-h2 text-text">
          Featured work
        </h2>
        <div
          role="tablist"
          aria-label="Filter projects"
          className="inline-flex items-center gap-1 rounded-full border border-border bg-surface p-1"
        >
          {(
            [
              ["all", "All"],
              ["full-stack", "Full-Stack"],
              ["ai", "AI / RAG"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={filter === key}
              onClick={() => setFilter(key)}
              className={`rounded-full px-3 py-1 text-small-strong transition-colors duration-150 ${
                filter === key
                  ? "bg-text text-bg"
                  : "text-muted hover:text-text"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid items-start gap-5 sm:grid-cols-2">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            isExpanded={expanded.includes(project.id)}
            onToggleExpand={toggleExpand}
          />
        ))}
      </div>
    </section>
  );
}
