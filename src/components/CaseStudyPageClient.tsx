"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Maximize2,
  Minimize2,
  X,
} from "lucide-react";
import type { ProjectCaseStudy } from "@/data/portfolio";
import { ProjectVisual } from "./ProjectVisuals";
import { MonogramMark } from "./MonogramMark";
import { CustomCursor } from "./CustomCursor";
import { MagneticWrap } from "./MagneticButton";
import { navigateWithViewTransition } from "@/lib/motion";

interface CaseStudyPageClientProps {
  project: ProjectCaseStudy;
  nextProject: ProjectCaseStudy;
  totalCount: number;
}

export function CaseStudyPageClient({
  project,
  nextProject,
  totalCount,
}: CaseStudyPageClientProps) {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const fullscreenRef = useRef<HTMLDialogElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [stageMode, setStageMode] = useState<"visual" | "architecture">(
    "visual"
  );

  // Scroll progress tracking (passive, lightweight)
  useEffect(() => {
    const onScroll = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      );
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Desktop-only Lenis + GSAP ScrollTrigger choreography (never locks scroll)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobileOrTouch =
      window.innerWidth < 768 ||
      window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || isMobileOrTouch) return;

    let disposed = false;
    let rafId = 0;
    let lenisInstance: import("lenis").default | null = null;
    let ctx: { revert: () => void } | null = null;

    const onPauseToggle = (ev: Event) => {
      const detail = (ev as CustomEvent<boolean>).detail;
      if (!lenisInstance) return;
      if (detail) lenisInstance.stop();
      else lenisInstance.start();
    };
    window.addEventListener("kasani:lenis-pause", onPauseToggle);

    async function initMotion() {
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
        gsap.utils.toArray<HTMLElement>(".cs-reveal-block").forEach((el) => {
          gsap.from(el, {
            y: 20,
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

        const pathEl = document.querySelector<SVGPathElement>(".cs-process-line");
        if (pathEl) {
          const len = pathEl.getTotalLength();
          gsap.set(pathEl, {
            strokeDasharray: len,
            strokeDashoffset: len,
          });
          gsap.to(pathEl, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: ".cs-process-section",
              start: "top 75%",
              end: "bottom 75%",
              scrub: 0.4,
            },
          });
        }
      }, rootRef);
    }

    initMotion();

    return () => {
      disposed = true;
      window.removeEventListener("kasani:lenis-pause", onPauseToggle);
      cancelAnimationFrame(rafId);
      ctx?.revert();
      lenisInstance?.destroy();
    };
  }, [project.id]);

  // Manage fullscreen visualizer dialog cleanly without locking main route
  useEffect(() => {
    const dialog = fullscreenRef.current;
    if (!dialog) return;

    if (fullscreenOpen) {
      if (!dialog.open) dialog.showModal();
      window.dispatchEvent(new CustomEvent("kasani:lenis-pause", { detail: true }));
    } else {
      if (dialog.open) dialog.close();
      window.dispatchEvent(new CustomEvent("kasani:lenis-pause", { detail: false }));
    }
    return () => {
      window.dispatchEvent(new CustomEvent("kasani:lenis-pause", { detail: false }));
    };
  }, [fullscreenOpen]);

  const handleBackToPortfolio = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigateWithViewTransition(router.push, "/");
  };

  const handleNextProject = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigateWithViewTransition(router.push, `/work/${nextProject.id}`);
  };

  const titleWords = project.name.split(" ");

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-[var(--bg-obsidian)] text-[var(--ink-ivory)]"
    >
      <a href="#case-study-main" className="skip-link">
        Skip to case study content
      </a>

      <CustomCursor />

      {/* Sticky Case Study Header */}
      <header className="sticky top-0 z-50 border-b border-[var(--hairline)] bg-[var(--bg-obsidian)]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              onClick={handleBackToPortfolio}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--hairline)] bg-[var(--bg-charcoal)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-ivory)] transition-colors hover:border-[var(--accent-bronze)] hover:text-[var(--accent-bronze)] sm:text-sm"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to portfolio</span>
            </Link>
          </div>

          <div className="hidden items-center gap-3 font-mono-tech text-xs text-[var(--ink-pewter)] md:flex">
            <span style={{ color: project.accentHex }}>
              CASE STUDY {project.index} / 0{totalCount}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.name}</span>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/?mode=quick"
              className="inline-flex min-h-[36px] items-center rounded-lg border border-[var(--hairline)] px-3 py-1.5 text-xs text-[var(--ink-pewter)] transition-colors hover:border-[var(--hairline-strong)] hover:text-[var(--ink-ivory)]"
            >
              Quick View
            </Link>
            <Link
              href="/"
              onClick={handleBackToPortfolio}
              aria-label="Kasani Manikanta home"
              className="inline-flex items-center"
            >
              <MonogramMark size={32} />
            </Link>
          </div>
        </div>

        {/* Scroll-linked Progress Indicator */}
        <div aria-hidden="true" className="h-[2px] w-full bg-transparent">
          <div
            className="h-full origin-left transition-transform duration-100 ease-out"
            style={{
              backgroundColor: project.accentHex,
              transform: `scaleX(${scrollProgress})`,
            }}
          />
        </div>
      </header>

      <main id="case-study-main" tabIndex={-1}>
        {/* 1. Full-Screen Project Introduction */}
        <section
          aria-labelledby="case-study-title"
          className="relative flex min-h-[78svh] flex-col justify-between border-b border-[var(--hairline)] px-4 pb-12 pt-10 sm:px-6 lg:px-10 lg:pb-16 lg:pt-14"
          style={{
            background: `radial-gradient(ellipse 60% 50% at 78% 28%, ${project.accentHex}18, rgba(11, 11, 13, 0.96) 62%, #0B0B0D 100%)`,
          }}
        >
          <div className="mx-auto flex w-full max-w-[1360px] flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline)] pb-4 font-mono-tech text-xs text-[var(--ink-pewter)]">
            <span style={{ color: project.accentHex }}>
              [ CASE STUDY {project.index} / 0{totalCount} ] · {project.category.toUpperCase()}
            </span>
            <span>{project.status}</span>
          </div>

          <div className="mx-auto my-auto grid w-full max-w-[1360px] grid-cols-1 items-end gap-10 py-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              {project.sihRef && (
                <span className="mb-4 inline-block rounded-md border border-[var(--hairline-strong)] bg-[var(--bg-charcoal)] px-3 py-1 font-mono-tech text-xs text-[var(--ink-ivory)]">
                  {project.sihRef}
                </span>
              )}

              <h1
                id="case-study-title"
                className="font-display text-[clamp(2.4rem,6vw,5.25rem)] font-semibold leading-[1.0] tracking-[-0.03em] text-[var(--ink-ivory)]"
              >
                {titleWords.map((word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    className="mr-[0.26em] inline-block overflow-hidden pb-1 align-bottom"
                  >
                    <span
                      className="hero-line-animate inline-block"
                      style={{ animationDelay: `${idx * 55}ms` }}
                    >
                      {word}
                    </span>
                  </span>
                ))}
              </h1>

              <p className="mt-4 font-serif-editorial text-2xl text-[var(--accent-bronze)] sm:text-3xl">
                {project.tagline}
              </p>

              <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-[var(--ink-pewter)] sm:text-lg">
                {project.overview}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                {project.liveUrl && (
                  <MagneticWrap>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[var(--ink-ivory)] px-5 py-2.5 text-sm font-medium text-[var(--bg-obsidian)] transition-colors hover:bg-[var(--accent-bronze)]"
                    >
                      <span>Open live demo</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </MagneticWrap>
                )}

                {project.githubUrl && (
                  <MagneticWrap>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[var(--hairline-strong)] bg-[var(--bg-charcoal)] px-5 py-2.5 text-sm font-medium text-[var(--ink-ivory)] transition-colors hover:border-[var(--accent-bronze)] hover:text-[var(--accent-bronze)]"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>View source on GitHub</span>
                    </a>
                  </MagneticWrap>
                )}

                <button
                  type="button"
                  onClick={() => setFullscreenOpen(true)}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[var(--hairline)] px-4 py-2.5 text-sm text-[var(--ink-pewter)] transition-colors hover:border-[var(--hairline-strong)] hover:text-[var(--ink-ivory)]"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  <span>Inspect architecture fullscreen</span>
                </button>
              </div>
            </div>

            {/* Interactive Studio Visual & Architecture Stage Preview */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[var(--hairline-strong)] bg-[var(--bg-charcoal)]/90 p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-xs text-[var(--ink-ash)]">
                  <div
                    role="group"
                    aria-label="Hero showcase view"
                    className="inline-flex rounded-md border border-[var(--hairline)] bg-[var(--bg-obsidian)] p-0.5 text-[11px]"
                  >
                    <button
                      type="button"
                      onClick={() => setStageMode("visual")}
                      className={`rounded px-2.5 py-1 transition-colors ${
                        stageMode === "visual"
                          ? "bg-[var(--ink-ivory)] text-[var(--bg-obsidian)]"
                          : "text-[var(--ink-pewter)] hover:text-[var(--ink-ivory)]"
                      }`}
                    >
                      Studio Visual
                    </button>
                    <button
                      type="button"
                      onClick={() => setStageMode("architecture")}
                      className={`rounded px-2.5 py-1 transition-colors ${
                        stageMode === "architecture"
                          ? "bg-[var(--ink-ivory)] text-[var(--bg-obsidian)]"
                          : "text-[var(--ink-pewter)] hover:text-[var(--ink-ivory)]"
                      }`}
                    >
                      Architecture
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFullscreenOpen(true)}
                    className="inline-flex items-center gap-1 text-[var(--ink-pewter)] hover:text-[var(--ink-ivory)]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Expand</span>
                  </button>
                </div>

                {stageMode === "visual" ? (
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--bg-obsidian)]">
                    <Image
                      src={project.imagePath}
                      alt={project.imageAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <ProjectVisual project={project} />
                )}
              </div>
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between pt-4 font-mono-tech text-xs text-[var(--ink-ash)]">
            <span>Scroll down for problem, development process & outcomes</span>
            <a
              href="#case-study-overview"
              className="text-[var(--ink-pewter)] hover:text-[var(--accent-bronze)]"
            >
              Problem & Solution ↓
            </a>
          </div>
        </section>

        {/* 2. Problem, Contribution, Challenges & Solution */}
        <section
          id="case-study-overview"
          aria-labelledby="overview-heading"
          className="border-b border-[var(--hairline)] px-4 py-20 sm:px-6 lg:px-10 lg:py-24"
        >
          <div className="mx-auto max-w-[1360px]">
            <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--hairline)] pb-4">
              <h2
                id="overview-heading"
                className="font-mono-tech text-xs text-[var(--accent-bronze)]"
              >
                01 · PROBLEM, CONTRIBUTION & SOLUTION
              </h2>
              <span className="font-mono-tech text-xs text-[var(--ink-ash)]">
                Verified repository engineering notes
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="cs-reveal-block rounded-2xl border border-[var(--hairline)] bg-[var(--bg-charcoal)] p-6 sm:p-8">
                <span className="font-mono-tech text-xs text-[var(--accent-bronze)]">
                  Real problem addressed
                </span>
                <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[var(--ink-pewter)]">
                  {project.problem}
                </p>
              </div>

              <div className="cs-reveal-block rounded-2xl border border-[var(--hairline)] bg-[var(--bg-charcoal)] p-6 sm:p-8">
                <span className="font-mono-tech text-xs text-[var(--accent-bronze)]">
                  My actual contribution
                </span>
                <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[var(--ink-pewter)]">
                  {project.contribution}
                </p>
              </div>

              <div className="cs-reveal-block rounded-2xl border border-[var(--hairline)] bg-[var(--bg-charcoal)] p-6 sm:p-8">
                <span className="font-mono-tech text-xs text-[var(--accent-bronze)]">
                  Implementation challenges
                </span>
                <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[var(--ink-pewter)]">
                  {project.challenges}
                </p>
              </div>

              <div className="cs-reveal-block rounded-2xl border border-[var(--hairline)] bg-[var(--bg-charcoal)] p-6 sm:p-8">
                <span className="font-mono-tech text-xs text-[var(--accent-bronze)]">
                  Implemented solution
                </span>
                <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[var(--ink-pewter)]">
                  {project.solution}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Scroll-Driven Development Process */}
        <section
          aria-labelledby="process-heading"
          className="cs-process-section border-b border-[var(--hairline)] bg-[var(--bg-charcoal)]/40 px-4 py-20 sm:px-6 lg:px-10 lg:py-24"
        >
          <div className="mx-auto max-w-[1360px]">
            <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--hairline)] pb-4">
              <h2
                id="process-heading"
                className="font-mono-tech text-xs text-[var(--accent-bronze)]"
              >
                02 · DEVELOPMENT PROCESS & ARCHITECTURE
              </h2>
              <span className="font-mono-tech text-xs text-[var(--ink-ash)]">
                Four-stage verified build progression
              </span>
            </div>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h3 className="font-display text-3xl font-medium leading-tight tracking-tight text-[var(--ink-ivory)]">
                  From architecture blueprint to working modules.
                </h3>
                <p className="mt-4 max-w-[44ch] text-sm leading-relaxed text-[var(--ink-pewter)]">
                  Every stage below maps directly to modules and files verified
                  inside the project repository.
                </p>
                {project.repoNote && (
                  <p className="mt-5 border-l-2 border-[var(--accent-bronze)] pl-3 font-mono-tech text-xs leading-relaxed text-[var(--ink-pewter)]">
                    {project.repoNote}
                  </p>
                )}
              </div>

              <div className="relative lg:col-span-8">
                {/* Animated SVG Path Rail */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 8 400"
                  preserveAspectRatio="none"
                  className="absolute bottom-4 left-3 top-4 hidden h-[calc(100%-2rem)] w-2 sm:block"
                >
                  <path
                    d="M 4 0 L 4 400"
                    stroke="rgba(242,239,233,0.12)"
                    strokeWidth="2"
                    fill="none"
                  />
                  <path
                    className="cs-process-line"
                    d="M 4 0 L 4 400"
                    stroke={project.accentHex}
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>

                <ol className="space-y-5 sm:pl-10">
                  {project.processSteps.map((ps) => (
                    <li
                      key={ps.step}
                      className="cs-reveal-block rounded-xl border border-[var(--hairline)] bg-[var(--bg-obsidian)] p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="font-mono-tech text-xs font-medium"
                          style={{ color: project.accentHex }}
                        >
                          STAGE {ps.step}
                        </span>
                        <span className="rounded border border-[var(--hairline)] bg-[var(--bg-charcoal)] px-2.5 py-0.5 font-mono-tech text-[11px] text-[var(--ink-pewter)]">
                          {ps.artifact}
                        </span>
                      </div>
                      <h4 className="mt-2 text-lg font-medium text-[var(--ink-ivory)]">
                        {ps.title}
                      </h4>
                      <p className="mt-2 max-w-[64ch] text-sm leading-relaxed text-[var(--ink-pewter)]">
                        {ps.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Technology Stack & Verified Outcomes */}
        <section
          aria-labelledby="outcomes-heading"
          className="border-b border-[var(--hairline)] px-4 py-20 sm:px-6 lg:px-10 lg:py-24"
        >
          <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="cs-reveal-block lg:col-span-6">
              <h2
                id="outcomes-heading"
                className="font-mono-tech text-xs text-[var(--accent-bronze)]"
              >
                03 · VERIFIED CAPABILITIES & OUTCOMES
              </h2>
              <ul className="mt-5 space-y-3">
                {project.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-3 rounded-xl border border-[var(--hairline)] bg-[var(--bg-charcoal)] p-4 text-sm text-[var(--ink-ivory)]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: project.accentHex }}
                      aria-hidden="true"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 space-y-2.5 rounded-xl border border-[var(--hairline)] bg-[var(--bg-charcoal)] p-5">
                <p className="font-mono-tech text-xs text-[var(--ink-ash)]">
                  Repository & deployment verification
                </p>
                {project.verifiedOutcomes.map((out) => (
                  <p
                    key={out}
                    className="text-sm leading-relaxed text-[var(--ink-pewter)]"
                  >
                    • {out}
                  </p>
                ))}
              </div>
            </div>

            <div className="cs-reveal-block lg:col-span-6">
              <h2 className="font-mono-tech text-xs text-[var(--accent-bronze)]">
                04 · TECHNOLOGY STACK
              </h2>
              <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {project.technologies.map((tech, idx) => (
                  <li
                    key={tech}
                    className="flex items-center justify-between rounded-xl border border-[var(--hairline)] bg-[var(--bg-charcoal)] px-4 py-3 text-sm text-[var(--ink-ivory)]"
                  >
                    <span>{tech}</span>
                    <span className="font-mono-tech text-[11px] text-[var(--ink-ash)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 5. Next Project & Back Navigation */}
        <section
          aria-label="Next case study navigation"
          className="px-4 py-16 sm:px-6 lg:px-10 lg:py-24"
        >
          <div className="mx-auto max-w-[1360px]">
            <p className="font-mono-tech text-xs text-[var(--ink-ash)]">
              CONTINUE TO NEXT CASE STUDY
            </p>
            <Link
              href={`/work/${nextProject.id}`}
              onClick={handleNextProject}
              className="group mt-4 flex flex-col justify-between gap-6 rounded-2xl border border-[var(--hairline-strong)] bg-[var(--bg-charcoal)] p-6 transition-colors hover:border-[var(--accent-bronze)] sm:flex-row sm:items-center sm:p-10"
            >
              <div>
                <span
                  className="font-mono-tech text-xs"
                  style={{ color: nextProject.accentHex }}
                >
                  PROJECT {nextProject.index} · {nextProject.category}
                </span>
                <h2 className="mt-2 font-display text-2xl font-medium tracking-tight text-[var(--ink-ivory)] transition-colors group-hover:text-[var(--accent-bronze)] sm:text-4xl">
                  {nextProject.name}
                </h2>
                <p className="mt-1 font-serif-editorial text-lg text-[var(--ink-pewter)]">
                  {nextProject.tagline}
                </p>
              </div>
              <span className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-lg bg-[var(--ink-ivory)] px-5 py-2.5 text-sm font-medium text-[var(--bg-obsidian)] transition-colors group-hover:bg-[var(--accent-bronze)]">
                <span>Next case study</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--hairline)] pt-6 font-mono-tech text-xs text-[var(--ink-pewter)]">
              <Link
                href="/"
                onClick={handleBackToPortfolio}
                className="inline-flex items-center gap-2 hover:text-[var(--ink-ivory)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Return to portfolio</span>
              </Link>
              <span>© {new Date().getFullYear()} Kasani Manikanta</span>
            </div>
          </div>
        </section>
      </main>

      {/* Fullscreen Architecture Lightbox (data-lenis-prevent ensures native scroll works) */}
      <dialog
        ref={fullscreenRef}
        data-lenis-prevent
        onCancel={() => setFullscreenOpen(false)}
        onClick={(e) => {
          if (e.target === fullscreenRef.current) setFullscreenOpen(false);
        }}
        aria-labelledby="fullscreen-arch-title"
        className="m-auto max-h-[92svh] w-[min(94vw,1060px)] overflow-y-auto overscroll-contain rounded-2xl border border-[var(--hairline-strong)] bg-[var(--bg-charcoal)] p-0 text-[var(--ink-ivory)] shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--hairline)] bg-[var(--bg-charcoal)]/95 px-6 py-4 backdrop-blur">
          <div>
            <p
              className="font-mono-tech text-xs"
              style={{ color: project.accentHex }}
            >
              FULLSCREEN ARCHITECTURE · {project.index}
            </p>
            <h2 id="fullscreen-arch-title" className="text-lg font-medium">
              {project.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setFullscreenOpen(false)}
            aria-label="Exit fullscreen architecture"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--bg-obsidian)] px-3 py-1.5 text-xs text-[var(--ink-ivory)] hover:border-[var(--accent-bronze)]"
          >
            <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Close</span>
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
        <div className="space-y-6 p-6 sm:p-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--bg-obsidian)]">
            <Image
              src={project.imagePath}
              alt={project.imageAlt}
              fill
              sizes="90vw"
              className="object-cover"
            />
          </div>
          <ProjectVisual project={project} />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {project.processSteps.map((ps) => (
              <div
                key={ps.step}
                className="rounded-xl border border-[var(--hairline)] bg-[var(--bg-obsidian)] p-4"
              >
                <span
                  className="font-mono-tech text-xs"
                  style={{ color: project.accentHex }}
                >
                  STAGE {ps.step} · {ps.artifact}
                </span>
                <p className="mt-1 text-sm font-medium text-[var(--ink-ivory)]">
                  {ps.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-pewter)]">
                  {ps.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </dialog>
    </div>
  );
}
