import { Award } from "lucide-react";
import { wins } from "@/lib/data";

export function WinsSection() {
  return (
    <section
      id="wins"
      aria-labelledby="wins-heading"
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
          <article
            key={w.id}
            className="group/win relative flex flex-col gap-3 rounded-[14px] border border-border bg-surface p-4 transition-[background-color,border-color,box-shadow] duration-200 hover:border-line hover:bg-surface-2 hover:shadow-[var(--card-shadow)]"
          >
            <h3 className="w-fit">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-accent-soft py-1 pr-2.5 pl-2 text-small-strong text-text">
                <Award size={13} className="text-brand" aria-hidden="true" />
                {w.badge}
              </span>
            </h3>
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface-2 text-small-strong text-text"
              >
                VS
              </span>
              <span className="flex min-w-0 flex-1 flex-col text-[13px]">
                <span className="leading-[18px] font-medium text-text">
                  {w.title}
                </span>
                <span className="leading-5 text-subtle">{w.org}</span>
              </span>
            </div>
            <p className="text-body text-text">{w.summary}</p>
            <div className="mt-auto flex items-center justify-between border-t border-border pt-2.5">
              <time className="text-small text-subtle">{w.date}</time>
              <span className="text-small-strong text-muted">
                Verified milestone
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
