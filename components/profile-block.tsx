"use client";

import type { MouseEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Mail, MapPin, Moon, Sparkles, Sun } from "lucide-react";
import { socials } from "@/lib/data";

interface ProfileBlockProps {
  theme: "dark" | "light";
  onToggleTheme: (e: MouseEvent<HTMLButtonElement>) => void;
  compact?: boolean;
}

export function ProfileBlock({
  theme,
  onToggleTheme,
  compact = false,
}: ProfileBlockProps) {
  const size = compact ? 156 : 124;

  return (
    <div className="flex flex-col items-start gap-2">
      <div
        className="group/photo relative shrink-0"
        style={{ width: size, height: size }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-[7.5%] rounded-full border border-border"
        />
        <div className="absolute inset-[9.17%] overflow-hidden rounded-full bg-surface-2 grayscale transition-[filter,transform] duration-300 ease-out group-hover/photo:scale-[1.03] group-hover/photo:grayscale-0">
          <Image
            src="/profile2.jpeg"
            alt="Vinay Semwal, full-stack & AI developer"
            fill
            quality={95}
            sizes="(max-width: 1024px) 240px, 256px"
            className="object-cover object-center"
            priority
          />
        </div>
        <svg
          viewBox="0 0 204 204"
          fill="none"
          aria-hidden="true"
          className="photo-circle pointer-events-none absolute inset-0 size-full -rotate-90"
        >
          <path
            d="M102 6a96 96 0 1 1-0.1 0"
            stroke="var(--brand)"
            strokeWidth="1.75"
            strokeLinecap="round"
            pathLength={1}
          />
        </svg>
      </div>

      <div className="flex flex-col gap-1">
        <p className="flex items-center gap-1.5">
          <span className="text-h1 text-text">Vinay Semwal</span>
          <Sparkles size={16} className="text-brand" aria-hidden="true" />
        </p>
        <p className="text-body text-subtle">@v-i-n-a-y-29</p>
        <p className="text-body text-muted">Full-stack &amp; AI developer</p>
      </div>

      <p className="text-small text-muted">
        I build full-stack web apps, RAG pipelines and AI-driven workflows —
        from backend architecture to clean interfaces.
      </p>

      <p className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface py-1.5 pr-3 pl-2.5 text-small text-muted">
        <span aria-hidden="true" className="relative flex size-[7px]">
          <span className="pulse-ring absolute inset-0 rounded-full bg-text" />
          <span className="relative size-[7px] rounded-full bg-text" />
        </span>
        Open to SDE, full-stack &amp; AI roles
      </p>

      <dl className="flex items-center gap-2.5 text-small">
        <MapPin size={15} className="shrink-0 text-subtle" aria-hidden="true" />
        <dt className="w-[76px] text-subtle">Location</dt>
        <dd className="text-text">Dehradun, India · IST</dd>
      </dl>

      <div className="flex items-center gap-2">
        <a
          href="#contact"
          className="inline-flex shrink-0 items-center gap-[7px] rounded-[9px] bg-brand py-[9px] pr-[15px] pl-[13px] text-small-strong whitespace-nowrap text-on-brand transition-[background-color,border-color,filter,transform,box-shadow] duration-200 hover:brightness-110 hover:shadow-[0_0_0_4px_color-mix(in_srgb,var(--brand)_22%,transparent)] active:scale-[0.97]"
        >
          <Mail size={14} aria-hidden="true" />
          Get in touch
        </a>
        <a
          href={`mailto:${socials.email}`}
          className="inline-flex shrink-0 items-center gap-[7px] rounded-[9px] border border-border py-[9px] pr-[15px] pl-[13px] text-small-strong whitespace-nowrap text-text transition-[background-color,border-color,transform] duration-200 hover:border-line hover:bg-surface active:scale-[0.97]"
        >
          Email
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        {!compact && (
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle colour theme"
            title={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="flex size-9 shrink-0 items-center justify-center rounded-[9px] border border-border text-text transition-[background-color,border-color,transform] duration-200 hover:border-line hover:bg-surface active:scale-90"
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
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </motion.span>
            </AnimatePresence>
          </button>
        )}
      </div>
    </div>
  );
}
