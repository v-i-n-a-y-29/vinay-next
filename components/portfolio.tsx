"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { chapters, type ChapterId } from "@/components/nav-config";
import { MobileBottomNav, MobileHeader } from "@/components/mobile-nav";
import { ScrollProgress } from "@/components/scroll-progress";
import { Sidebar } from "@/components/sidebar";
import { OverviewSection } from "@/components/overview-section";
import { WinsSection } from "@/components/wins-section";
import { WorkSection } from "@/components/work-section";
import { ExperienceSection } from "@/components/experience-section";
import { GitHubHeatmap } from "@/components/github-heatmap";
import { StackSection } from "@/components/stack-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function Portfolio() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [active, setActive] = useState<ChapterId>("overview");

  useEffect(() => {
    const saved =
      (localStorage.getItem("theme") as "dark" | "light" | null) || "dark";
    setTheme(saved);
    document.documentElement.classList.remove("dark", "light");
    document.documentElement.classList.add(saved);

    const onScroll = () => {
      let current: ChapterId = "overview";
      for (const ch of chapters) {
        const el = document.getElementById(ch.id);
        if (el && el.getBoundingClientRect().top < 180) {
          current = ch.id;
        }
      }
      setActive(current);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < chapters.length) {
        const targetId = chapters[idx].id;
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  function toggleTheme(e: MouseEvent<HTMLButtonElement>) {
    const next = theme === "dark" ? "light" : "dark";
    const apply = () => {
      flushSync(() => setTheme(next));
      document.documentElement.classList.remove("dark", "light");
      document.documentElement.classList.add(next);
      localStorage.setItem("theme", next);
    };

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (!doc.startViewTransition || reduceMotion) {
      apply();
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = doc.startViewTransition(apply);
    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 450,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
  }

  return (
    <>
      <ScrollProgress />
      <a
        href="#main"
        className="sr-only z-50 rounded-[9px] bg-brand px-3 py-2 text-small-strong text-on-brand focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      <MobileHeader theme={theme} onToggleTheme={toggleTheme} />

      <div className="mx-auto w-full max-w-[720px] px-5 lg:grid lg:max-w-[1140px] lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-14 lg:px-10 xl:max-w-[1220px] xl:grid-cols-[340px_720px] xl:justify-center xl:gap-20">
        <Sidebar active={active} theme={theme} onToggleTheme={toggleTheme} />

        <div className="flex min-w-0 flex-col gap-10 pt-10 lg:gap-14 lg:pt-[72px] lg:pb-24">
          <main id="main">
            <div className="animate-page-in flex flex-col gap-10 lg:gap-14">
              <OverviewSection theme={theme} onToggleTheme={toggleTheme} />
              <WinsSection />
              <WorkSection />
              <ExperienceSection />
              <GitHubHeatmap />
              <StackSection />
              <ContactSection />
            </div>
          </main>

          <Footer />
        </div>
      </div>

      <MobileBottomNav active={active} />
    </>
  );
}
