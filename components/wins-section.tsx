"use client";

import { motion } from "motion/react";
import { Award } from "lucide-react";
import { wins, type WinItem } from "@/lib/data";

function WinCard({ win }: { win: WinItem }) {
  return (
    <article className="group/win relative flex flex-col gap-3 rounded-[14px] border border-border bg-surface p-4 transition-[background-color,border-color,box-shadow] duration-200 hover:border-line hover:bg-surface-2 hover:shadow-[var(--card-shadow)]">
      <h3 className="relative z-10 w-fit">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-accent-soft py-1 pr-2.5 pl-2 text-small-strong text-text">
          <Award size={13} className="text-brand" aria-hidden="true" />
          {win.badge}
        </span>
      </h3>
      <div className="relative z-10 flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface-2 text-small-strong text-text"
        >
          VS
        </span>
        <span className="flex min-w-0 flex-1 flex-col text-[13px]">
          <span className="leading-[18px] font-medium text-text">
            {win.title}
          </span>
          <span className="leading-5 text-subtle">{win.org}</span>
        </span>
      </div>
      <p className="relative z-10 text-body text-text">{win.summary}</p>
      <div className="relative z-10 mt-auto flex items-center justify-between border-t border-border pt-2.5">
        <time className="text-small text-subtle">{win.date}</time>
        <span className="text-small-strong text-muted">Verified milestone</span>
      </div>
    </article>
  );
}

export function WinsSection() {
  return (
    <motion.section
      id="wins"
      aria-labelledby="wins-heading"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="flex scroll-mt-20 flex-col gap-4"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 id="wins-heading" className="text-h2 text-text">
          Wins &amp; recognition
        </h2>
        <span className="text-label text-subtle">02 / Wins</span>
      </div>
      <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-5">
        {wins.map((w) => (
          <WinCard key={w.id} win={w} />
        ))}
      </div>
    </motion.section>
  );
}
