import type { MouseEvent } from "react";
import { chapters, socialItems, type ChapterId } from "@/components/nav-config";
import { ProfileBlock } from "@/components/profile-block";

interface SidebarProps {
  active: ChapterId;
  theme: "dark" | "light";
  onToggleTheme: (e: MouseEvent<HTMLButtonElement>) => void;
}

export function Sidebar({ active, theme, onToggleTheme }: SidebarProps) {
  return (
    <aside
      aria-label="Profile"
      className="sticky top-0 hidden h-dvh self-start flex-col justify-between gap-2 overflow-hidden pt-6 pb-8 lg:flex"
    >
      <div className="flex flex-col gap-2">
        <ProfileBlock theme={theme} onToggleTheme={onToggleTheme} />

        <nav aria-label="Chapters" className="w-full border-t border-border pt-2">
          <ol>
            {chapters.map((ch, idx) => {
              const isActive = active === ch.id;
              return (
                <li key={ch.id}>
                  <a
                    href={`#${ch.id}`}
                    aria-keyshortcuts={String(idx + 1)}
                    className="group/ch flex w-fit items-center gap-2.5 rounded-[6px] py-[3px]"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-3.5 w-0.5 rounded-[1px] bg-text transition-[opacity,transform] duration-300 ${
                        isActive
                          ? "scale-y-100 opacity-100"
                          : "scale-y-0 opacity-0 group-hover/ch:scale-y-50 group-hover/ch:opacity-40"
                      }`}
                    />
                    <span className="w-5 text-small tabular-nums text-subtle">
                      {ch.num}
                    </span>
                    <span
                      className={`text-body-strong transition-colors duration-200 ${
                        isActive
                          ? "text-text"
                          : "text-muted group-hover/ch:text-text"
                      }`}
                    >
                      {ch.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>

      <div className="flex flex-col gap-2">
        <ul className="flex items-start gap-1">
        {socialItems.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.label}>
              <a
                href={item.href}
                aria-label={`${item.label}: ${item.handle}`}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "me noopener noreferrer" : undefined}
                className="group/soc relative flex size-[34px] items-center justify-center rounded-[9px] text-muted transition-colors duration-150 hover:bg-surface-2 hover:text-brand-x focus-visible:bg-surface-2 focus-visible:text-brand-x"
              >
                <Icon size={17} />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 translate-y-1 rounded-[6px] bg-brand-x px-2 py-1 text-[12px] leading-[18px] font-medium whitespace-nowrap text-white opacity-0 transition-[opacity,transform] duration-150 group-hover/soc:translate-y-0 group-hover/soc:opacity-100 group-focus-visible/soc:translate-y-0 group-focus-visible/soc:opacity-100 [li:first-child_&]:left-0 [li:first-child_&]:translate-x-0"
                >
                  {item.handle}
                </span>
              </a>
            </li>
          );
        })}
      </ul>

        <p className="text-small text-subtle">
          © {new Date().getFullYear()} Vinay Semwal
        </p>
      </div>
    </aside>
  );
}
