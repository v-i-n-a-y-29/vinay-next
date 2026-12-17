import type { MouseEvent } from "react";
import { tldrPoints } from "@/lib/data";
import { ProfileBlock } from "@/components/profile-block";

interface OverviewSectionProps {
  theme: "dark" | "light";
  onToggleTheme: (e: MouseEvent<HTMLButtonElement>) => void;
}

export function OverviewSection({
  theme,
  onToggleTheme,
}: OverviewSectionProps) {
  return (
    <>
      <header id="overview" className="flex scroll-mt-20 flex-col gap-2">
        <p className="text-label text-subtle">01 / Overview</p>
        <h1 className="text-[30px] leading-9 font-bold tracking-[-0.03em] text-balance text-text lg:text-display">
          The 60-second version
        </h1>
        <p className="text-body text-muted">
          For recruiters and engineers: who I am, what I’ve shipped, and how to
          reach me.
        </p>
      </header>

      <section aria-label="Profile" className="lg:hidden">
        <ProfileBlock theme={theme} onToggleTheme={onToggleTheme} compact />
      </section>

      <section
        aria-labelledby="tldr"
        className="flex flex-col gap-3 rounded-[14px] border border-border bg-surface p-5"
      >
        <h2 id="tldr" className="text-label text-subtle">
          TL;DR
        </h2>
        <ul className="flex flex-col gap-3">
          {tldrPoints.map((point) => (
            <li key={point} className="flex gap-2.5 text-body text-text">
              <span aria-hidden="true" className="text-subtle">
                —
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
