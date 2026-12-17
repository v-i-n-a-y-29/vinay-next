import { stackCategories } from "@/lib/data";
import { TechIcon } from "@/components/tech-icon";

export function StackSection() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="flex scroll-mt-20 flex-col gap-3"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 id="stack-heading" className="text-h2 text-text">
          Stack
        </h2>
        <span className="text-label text-subtle">05 / Skills</span>
      </div>
      <dl className="flex flex-col gap-3">
        {stackCategories.map((cat) => (
          <div
            key={cat.name}
            className="flex items-start gap-4 border-b border-border pb-3 sm:items-center"
          >
            <dt className="w-[100px] shrink-0 pt-1 text-small text-subtle sm:pt-0">
              {cat.name}
            </dt>
            <dd className="flex flex-1 flex-wrap gap-1.5">
              {cat.items.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface py-1 pr-2.5 pl-2 text-small-strong text-muted transition-colors duration-200 hover:border-line hover:text-text"
                >
                  <TechIcon name={item} />
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
