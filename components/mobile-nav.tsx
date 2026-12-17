import type { MouseEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Mail, Moon, Sun } from "lucide-react";
import { chapters, type ChapterId } from "@/components/nav-config";

interface MobileHeaderProps {
  theme: "dark" | "light";
  onToggleTheme: (e: MouseEvent<HTMLButtonElement>) => void;
}

export function MobileHeader({ theme, onToggleTheme }: MobileHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur-md supports-[backdrop-filter]:bg-bg/75 lg:hidden">
      <div className="mx-auto flex w-full max-w-[720px] items-center justify-between gap-4 px-5 pt-3 pb-2.5">
        <a className="rounded-[6px] text-h3 text-text" href="#overview">
          Vinay Semwal
        </a>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle colour theme"
            title="Toggle theme"
            className="flex size-[34px] shrink-0 items-center justify-center rounded-[9px] border border-border text-text transition-[background-color,border-color,transform] duration-200 hover:border-line hover:bg-surface active:scale-90"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -90, scale: 0.6, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 90, scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.14, ease: "easeOut" }}
                className="flex items-center justify-center"
              >
                {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
              </motion.span>
            </AnimatePresence>
          </button>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-[7px] rounded-[9px] bg-brand py-[7px] pr-[13px] pl-[11px] text-small-strong whitespace-nowrap text-on-brand transition-[filter,transform] duration-200 hover:brightness-110 active:scale-[0.97]"
          >
            <Mail size={14} aria-hidden="true" />
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}

export function MobileBottomNav({ active }: { active: ChapterId }) {
  return (
    <nav
      aria-label="Chapters"
      className="fixed bottom-[calc(20px+env(safe-area-inset-bottom))] left-1/2 z-40 -translate-x-1/2 rounded-full border border-border bg-surface/90 p-1.5 shadow-[var(--card-shadow)] backdrop-blur-[6px] lg:hidden"
    >
      <ul className="relative flex items-center gap-0.5">
        {chapters.map((ch) => {
          const Icon = ch.icon;
          const isActive = active === ch.id;
          return (
            <li key={ch.id} className="relative">
              <a
                href={`#${ch.id}`}
                aria-label={ch.label}
                className={`relative flex size-[42px] items-center justify-center rounded-full transition-[color,transform] duration-200 active:scale-90 ${
                  isActive ? "text-text" : "text-muted hover:text-text"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-surface-2"
                  />
                )}
                <span className="relative z-10">
                  <Icon size={18} />
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
