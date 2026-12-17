"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { socials } from "@/lib/data";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

const HEAT_LEVEL_CLASS: Record<number, string> = {
  0: "bg-heat/[0.07]",
  1: "bg-heat/20",
  2: "bg-heat/40",
  3: "bg-heat/[0.68]",
  4: "bg-heat",
};

function buildFallbackGrid(): ContributionDay[][] {
  const weeks: ContributionDay[][] = [];
  for (let w = 0; w < 44; w++) {
    const col: ContributionDay[] = [];
    for (let d = 0; d < 7; d++) {
      const seed = (w * 7 + d * 13) % 19;
      const level: 0 | 1 | 2 | 3 | 4 =
        seed < 9 ? 0 : seed < 13 ? 1 : seed < 16 ? 2 : seed < 18 ? 3 : 4;
      col.push({ date: "", count: 0, level });
    }
    weeks.push(col);
  }
  return weeks;
}

export function GitHubHeatmap() {
  const [heatWeeks, setHeatWeeks] = useState<ContributionDay[][]>(() =>
    buildFallbackGrid()
  );
  const [totalContribs, setTotalContribs] = useState<number | null>(null);

  useEffect(() => {
    fetch("https://github-contributions-api.jogruber.de/v4/v-i-n-a-y-29?y=last")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || !Array.isArray(data.contributions)) return;
        const days: ContributionDay[] = data.contributions;
        const weeks: ContributionDay[][] = [];
        for (let i = 0; i < days.length; i += 7) {
          weeks.push(days.slice(i, i + 7));
        }
        setHeatWeeks(weeks.slice(-46));
        if (typeof data.total?.lastYear === "number") {
          setTotalContribs(data.total.lastYear);
        }
      })
      .catch(() => {
        // Keep clean fallback grid if offline
      });
  }, []);

  return (
    <motion.section
      aria-labelledby="github-activity"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-3.5 rounded-[14px] border border-border bg-surface p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex flex-col gap-0.5">
          <p className="text-label text-subtle">GitHub activity</p>
          <h2 id="github-activity" className="text-h3 text-text">
            {totalContribs !== null
              ? `${totalContribs} contributions in the last year`
              : "Open-source & daily commits"}
          </h2>
        </div>
        <a
          href={socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-[5px] rounded-[4px] text-small-strong whitespace-nowrap text-text transition-colors duration-200 hover:text-muted"
        >
          @v-i-n-a-y-29
          <ArrowUpRight size={14} />
        </a>
      </div>

      <div className="flex justify-end overflow-hidden lg:justify-start">
        <div
          role="img"
          aria-label="GitHub contribution heatmap"
          className="flex gap-[3px]"
        >
          {heatWeeks.map((week, wIdx) => (
            <div
              key={wIdx}
              className="heat-col flex flex-col gap-[3px]"
              style={{ "--i": wIdx } as React.CSSProperties}
            >
              {week.map((day, dIdx) => (
                <span
                  key={`${wIdx}-${dIdx}`}
                  title={
                    day.date
                      ? `${day.count} contributions on ${day.date}`
                      : undefined
                  }
                  className={`size-[9px] rounded-[2px] ${
                    HEAT_LEVEL_CLASS[day.level]
                  }`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-end gap-1.5 text-[11px] text-subtle">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((lvl) => (
          <span
            key={lvl}
            className={`size-[9px] rounded-[2px] ${HEAT_LEVEL_CLASS[lvl]}`}
          />
        ))}
        <span>More</span>
      </div>
    </motion.section>
  );
}
