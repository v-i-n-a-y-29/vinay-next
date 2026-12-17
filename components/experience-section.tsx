"use client";

import { motion } from "motion/react";
import { GraduationCap } from "lucide-react";
import { education, experiences } from "@/lib/data";

export function ExperienceSection() {
  return (
    <motion.section
      id="experience"
      aria-labelledby="exp-heading"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="flex scroll-mt-20 flex-col gap-1"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 id="exp-heading" className="text-h2 text-text">
          Experience &amp; education
        </h2>
        <span className="text-label text-subtle">04 / Timeline</span>
      </div>
      <ul>
        {experiences.map((exp) => (
          <li
            key={`exp-${exp.id}`}
            className="flex gap-4 border-b border-border py-[18px]"
          >
            <span
              aria-hidden="true"
              className="flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-border bg-surface-2 text-label text-muted"
            >
              {exp.monogram}
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-0.5">
                <div className="flex items-center gap-2">
                  <h3 className="text-h3 text-text">{exp.role}</h3>
                  {exp.current && (
                    <span className="rounded-full border border-line px-[7px] py-0.5 text-[11px] leading-[14px] font-medium text-text">
                      Current
                    </span>
                  )}
                </div>
                <p className="text-small text-subtle">{exp.period}</p>
              </div>
              <p className="text-small text-muted">{exp.organization}</p>
              <ul className="mt-1 flex list-disc flex-col gap-1 pl-4 text-small text-muted">
                {exp.description.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}

        {education.map((edu, idx) => (
          <li
            key={`edu-${edu.id}`}
            className={`flex gap-4 py-[18px] ${
              idx < education.length - 1 ? "border-b border-border" : ""
            }`}
          >
            <span
              aria-hidden="true"
              className="flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-border bg-surface-2 text-label text-muted"
            >
              <GraduationCap size={16} />
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-0.5">
                <div className="flex items-center gap-2">
                  <h3 className="text-h3 text-text">{edu.degree}</h3>
                  {edu.current && (
                    <span className="rounded-full border border-line px-[7px] py-0.5 text-[11px] leading-[14px] font-medium text-text">
                      Current
                    </span>
                  )}
                </div>
                <p className="text-small text-subtle">{edu.period}</p>
              </div>
              <p className="text-small text-muted">
                {edu.institution} ·{" "}
                <span className="text-text">{edu.grade}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </motion.section>
  );
}
