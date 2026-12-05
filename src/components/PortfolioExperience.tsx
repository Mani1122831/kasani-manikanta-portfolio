"use client";

import React, { useEffect, useRef, useState } from "react";
import { HeaderNav, type ViewMode } from "./HeaderNav";
import { CustomCursor } from "./CustomCursor";
import { ChapterHero } from "./chapters/ChapterHero";
import { ChapterStory } from "./chapters/ChapterStory";
import { ChapterCapabilities } from "./chapters/ChapterCapabilities";
import { ChapterWork } from "./chapters/ChapterWork";
import { ChapterJourney } from "./chapters/ChapterJourney";
import { ChapterCredentials } from "./chapters/ChapterCredentials";
import { ChapterConnect } from "./chapters/ChapterConnect";
import { QuickViewDossier } from "./QuickViewDossier";
import { consumePortfolioScrollPosition } from "@/lib/motion";

export function PortfolioExperience() {
  const [mode, setMode] = useState<ViewMode>("explore");
  const [introSkipped, setIntroSkipped] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Sync URL query param (?mode=quick) and restore scroll position when returning from a case study
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("mode") === "quick") {
      setMode("quick");
    } else {
      const savedY = consumePortfolioScrollPosition();
      if (savedY !== null && savedY > 0) {
        requestAnimationFrame(() => {
          window.scrollTo({ top: savedY, behavior: "auto" });
        });
      }
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIntroSkipped(true);
    }
  }, []);

  const handleModeChange = (next: ViewMode) => {
    setMode(next);
    const url = new URL(window.location.href);
    if (next === "quick") {
      url.searchParams.set("mode", "quick");
    } else {
      url.searchParams.delete("mode");
    }
    window.history.replaceState({}, "", url.toString());
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  // Deferred desktop-only Lenis + GSAP ScrollTrigger orchestration (respects reduced motion)
  useEffect(() => {
    if (mode !== "explore") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouchOrMobile =
      window.innerWidth < 768 ||
      window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || isTouchOrMobile) return;

    let lenisInstance: import("lenis").default | null = null;
    let rafId = 0;
    let idleId: number | null = null;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    let ctx: { revert: () => void } | null = null;
    let disposed = false;

    const onPauseToggle = (ev: Event) => {
      const paused = (ev as CustomEvent<boolean>).detail;
      if (!lenisInstance) return;
      if (paused) lenisInstance.stop();
      else lenisInstance.start();
    };
    window.addEventListener("kasani:lenis-pause", onPauseToggle);

    async function setupMotion() {
      if (disposed) return;
      const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] =
        await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
          import("lenis"),
        ]);
      if (disposed) return;

      gsap.registerPlugin(ScrollTrigger);

      lenisInstance = new Lenis({
        duration: 1.0,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      lenisInstance.on("scroll", ScrollTrigger.update);

      const raf = (time: number) => {
        if (disposed) return;
        lenisInstance?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);

      ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>(".chapter-heading").forEach((el) => {
          gsap.from(el, {
            y: 16,
            duration: 0.55,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        });
      }, rootRef);
    }

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(() => void setupMotion(), {
        timeout: 1200,
      });
    } else {
      timeoutId = setTimeout(() => void setupMotion(), 500);
    }

    return () => {
      disposed = true;
      window.removeEventListener("kasani:lenis-pause", onPauseToggle);
      if (idleId !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) clearTimeout(timeoutId);
      cancelAnimationFrame(rafId);
      ctx?.revert();
      lenisInstance?.destroy();
    };
  }, [mode, introSkipped]);

  return (
    <div ref={rootRef}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <CustomCursor />

      <HeaderNav mode={mode} onModeChange={handleModeChange} />

      <main id="main-content" tabIndex={-1}>
        {mode === "quick" ? (
          <QuickViewDossier
            onSwitchToExplore={() => handleModeChange("explore")}
          />
        ) : (
          <>
            <ChapterHero
              introSkipped={introSkipped}
              onSkipIntro={() => setIntroSkipped(true)}
              onReplayIntro={() => setIntroSkipped(false)}
              onOpenQuickView={() => handleModeChange("quick")}
            />
            <ChapterStory />
            <ChapterCapabilities />
            <ChapterWork />
            <ChapterJourney />
            <ChapterCredentials />
            <ChapterConnect />
          </>
        )}
      </main>
    </div>
  );
}
