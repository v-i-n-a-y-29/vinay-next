"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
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
    <motion.section
      id="work"
      aria-labelledby="work-heading"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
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
          ).map(([key, label]) => {
            const isSelected = filter === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setFilter(key)}
                className={`relative rounded-full px-3 py-1 text-small-strong transition-colors duration-150 ${
                  isSelected ? "text-bg" : "text-muted hover:text-text"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="work-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-text"
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout className="grid items-start gap-5 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isExpanded={expanded.includes(project.id)}
              onToggleExpand={toggleExpand}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.section>
  );
}
