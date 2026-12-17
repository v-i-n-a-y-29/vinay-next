"use client";

import { motion } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { Project } from "@/lib/data";
import { TechIcon } from "@/components/tech-icon";

interface ProjectCardProps {
  project: Project;
  isExpanded: boolean;
  onToggleExpand: (id: number) => void;
}

export function ProjectCard({
  project,
  isExpanded,
  onToggleExpand,
}: ProjectCardProps) {
  const primaryHref = project.links.live || project.links.code;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="group/card relative flex flex-col gap-3 rounded-[14px] border border-border bg-surface p-5 transition-[background-color,border-color,box-shadow] duration-200 hover:border-line hover:shadow-[var(--card-shadow)]"
    >

      <div className="relative z-10 flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="flex size-8 shrink-0 items-center justify-center rounded-[8px] border border-border bg-surface-2 text-small-strong text-text"
        >
          {project.monogram}
        </span>
        <h3 className="min-w-0 flex-1 text-h3 text-text">
          {primaryHref ? (
            <a
              href={primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[4px] after:absolute after:inset-0 after:rounded-[14px]"
            >
              {project.title}
            </a>
          ) : (
            project.title
          )}
        </h3>
        <span className="inline-flex shrink-0 rounded-full border border-border px-2 py-[3px] text-[11px] leading-[14px] font-medium text-muted">
          {project.badge}
        </span>
        <ArrowUpRight
          size={15}
          aria-hidden="true"
          className="shrink-0 text-subtle transition-transform duration-200 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 group-hover/card:text-text"
        />
      </div>

      <p className="relative z-10 text-label text-subtle">
        {project.categoryLabel}
      </p>
      <p className="relative z-10 text-small text-muted">
        {project.description}
      </p>

      <ul
        aria-label="Tech stack"
        className="relative z-10 -ml-1.5 flex flex-wrap gap-0.5"
      >
        {project.tech.map((t) => (
          <li key={t}>
            <span
              tabIndex={0}
              className="group/tech relative flex size-7 items-center justify-center rounded-[8px] text-muted outline-none transition-[color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-surface-2 hover:text-text focus-visible:bg-surface-2 focus-visible:text-text focus-visible:outline-2 focus-visible:outline-brand-x"
            >
              <TechIcon name={t} />
              <span
                role="tooltip"
                className="pointer-events-none absolute bottom-[calc(100%+4px)] left-0 translate-y-1 rounded-[6px] bg-text px-2 py-1 text-[12px] leading-[18px] font-medium whitespace-nowrap text-bg opacity-0 shadow-sm transition-[opacity,transform] duration-150 group-hover/tech:translate-y-0 group-hover/tech:opacity-100 group-focus-visible/tech:translate-y-0 group-focus-visible/tech:opacity-100"
              >
                {t}
              </span>
            </span>
          </li>
        ))}
      </ul>

      <div
        aria-hidden={!isExpanded}
        className={`relative z-10 grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          isExpanded
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="flex list-disc flex-col gap-1 pt-1 pl-4 text-small text-muted">
            {project.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative z-10 mt-auto flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap gap-x-3 gap-y-1">
          {project.links.code && (
            <a
              href={project.links.code}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 text-small-strong text-text transition-colors hover:text-muted"
            >
              GitHub
              <ArrowUpRight size={13} />
            </a>
          )}
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 text-small-strong text-text transition-colors hover:text-muted"
            >
              Live demo
              <ArrowUpRight size={13} />
            </a>
          )}
        </div>

        <button
          type="button"
          aria-expanded={isExpanded}
          onClick={() => onToggleExpand(project.id)}
          className="inline-flex items-center gap-1 text-small text-subtle transition-colors hover:text-text"
        >
          {isExpanded ? "Hide details" : "Details"}
          <ChevronDown
            size={13}
            className={`transition-transform duration-200 ${
              isExpanded ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>
    </motion.article>
  );
}
