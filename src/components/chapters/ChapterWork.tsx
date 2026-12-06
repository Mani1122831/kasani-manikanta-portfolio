"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { projectsData, type ProjectCaseStudy } from "@/data/portfolio";
import { ProjectVisual } from "../ProjectVisuals";
import {
  navigateWithViewTransition,
  savePortfolioScrollPosition,
} from "@/lib/motion";

function ProjectShowcaseFrame({
  project,
  onOpenCaseStudy,
}: {
  project: ProjectCaseStudy;
  onOpenCaseStudy: (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => void;
}) {
  const [tab, setTab] = useState<"visual" | "architecture">("visual");
  const frameRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1100px) rotateX(${(-y * 4.5).toFixed(2)}deg) rotateY(${(x * 5.5).toFixed(2)}deg) translate3d(0, -2px, 0)`;
  };

  const handlePointerLeave = () => {
    const el = frameRef.current;
    if (!el) return;
    el.style.transform =
      "perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)";
  };

  return (
    <div
      ref={frameRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="group rounded-2xl border border-[var(--hairline)] bg-[var(--bg-charcoal)] p-4 transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--hairline-strong)] sm:p-5"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px] text-[var(--ink-ash)]">
        <div
          role="group"
          aria-label={`${project.name} preview mode`}
          className="inline-flex rounded-md border border-[var(--hairline)] bg-[var(--bg-obsidian)] p-0.5"
        >
          <button
            type="button"
            onClick={() => setTab("visual")}
            className={`rounded px-2.5 py-1 transition-colors ${
              tab === "visual"
                ? "bg-[var(--ink-ivory)] text-[var(--bg-obsidian)]"
                : "text-[var(--ink-pewter)] hover:text-[var(--ink-ivory)]"
            }`}
          >
            Studio Visual
          </button>
          <button
            type="button"
            onClick={() => setTab("architecture")}
            className={`rounded px-2.5 py-1 transition-colors ${
              tab === "architecture"
                ? "bg-[var(--ink-ivory)] text-[var(--bg-obsidian)]"
                : "text-[var(--ink-pewter)] hover:text-[var(--ink-ivory)]"
            }`}
          >
            Architecture
          </button>
        </div>

        <Link
          href={`/work/${project.id}`}
          onClick={(e) => onOpenCaseStudy(e, project.id)}
          className="text-[var(--ink-pewter)] transition-colors hover:text-[var(--accent-bronze)]"
        >
          Full presentation →
        </Link>
      </div>

      {tab === "visual" ? (
        <Link
          href={`/work/${project.id}`}
          onClick={(e) => onOpenCaseStudy(e, project.id)}
          className="relative block aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--bg-obsidian)]"
        >
          <Image
            src={project.imagePath}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 48vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#0B0B0D]/88 via-[#0B0B0D]/40 to-transparent px-4 pb-3 pt-8 font-mono-tech text-[11px] text-[var(--ink-ivory)]">
            <span>{project.status}</span>
            <span style={{ color: project.accentHex }}>Open case study ↗</span>
          </div>
        </Link>
      ) : (
        <ProjectVisual project={project} />
      )}
    </div>
  );
}

export function ChapterWork() {
  const router = useRouter();

  const handleOpenCaseStudy = (
    e: React.MouseEvent<HTMLAnchorElement>,
    slug: string
  ) => {
    e.preventDefault();
    savePortfolioScrollPosition();
    navigateWithViewTransition(router.push, `/work/${slug}`);
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-[var(--hairline)] px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--hairline)] pb-4">
          <span className="font-mono-tech text-xs text-[var(--accent-bronze)]">
            [ 04 / 07 ] · SELECTED WORK
          </span>
          <span className="font-mono-tech text-xs text-[var(--ink-ash)]">
            Six verified engineering case studies
          </span>
        </div>

        <div className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <h2
            id="work-heading"
            className="chapter-heading font-display text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-[var(--ink-ivory)] sm:text-4xl lg:col-span-7 lg:text-5xl"
          >
            Practical products built{" "}
            <span className="font-serif-editorial font-normal text-[var(--accent-bronze)]">
              from architecture to deployment.
            </span>
          </h2>
          <p className="max-w-[52ch] text-sm leading-relaxed text-[var(--ink-pewter)] sm:text-base lg:col-span-5">
            Every case study below reflects actual repository code — switch
            between studio visuals and interactive architecture inline, or open
            the full scrollable case study.
          </p>
        </div>

        {/* Distinct Editorial Case Studies */}
        <div className="divide-y divide-[var(--hairline)] border-t border-[var(--hairline)]">
          {projectsData.map((project, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                key={project.id}
                aria-labelledby={`project-title-${project.id}`}
                className="scroll-reveal-native grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-16"
              >
                {/* Text Column */}
                <div
                  className={`space-y-5 lg:col-span-6 ${
                    reversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs">
                    <span
                      className="font-medium"
                      style={{ color: project.accentHex }}
                    >
                      PROJECT {project.index}
                    </span>
                    <span className="text-[var(--ink-ash)]">/</span>
                    <span className="text-[var(--ink-pewter)]">
                      {project.category}
                    </span>
                    {project.sihRef && (
                      <span className="rounded border border-[var(--hairline-strong)] bg-[var(--bg-charcoal)] px-2 py-0.5 text-[11px] text-[var(--ink-ivory)]">
                        {project.sihRef}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3
                      id={`project-title-${project.id}`}
                      className="text-2xl font-medium tracking-tight text-[var(--ink-ivory)] sm:text-3xl"
                    >
                      <Link
                        href={`/work/${project.id}`}
                        onClick={(e) => handleOpenCaseStudy(e, project.id)}
                        className="transition-colors hover:text-[var(--accent-bronze)]"
                      >
                        {project.name}
                      </Link>
                    </h3>
                    <p className="mt-1 font-serif-editorial text-lg text-[var(--ink-pewter)]">
                      {project.tagline}
                    </p>
                  </div>

                  <p className="max-w-[60ch] text-sm leading-relaxed text-[var(--ink-pewter)] sm:text-base">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <ul className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 7).map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-[var(--hairline)] bg-[var(--bg-charcoal)] px-2.5 py-1 font-mono-tech text-xs text-[var(--ink-ivory)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {project.repoNote && (
                    <p className="border-l-2 border-[var(--hairline-strong)] pl-3 font-mono-tech text-xs leading-relaxed text-[var(--ink-ash)]">
                      {project.repoNote}
                    </p>
                  )}

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      href={`/work/${project.id}`}
                      onClick={(e) => handleOpenCaseStudy(e, project.id)}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[var(--ink-ivory)] px-4 py-2 text-xs font-medium text-[var(--bg-obsidian)] transition-colors hover:bg-[var(--accent-bronze)] sm:text-sm"
                    >
                      <span>Open case study</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[var(--hairline-strong)] px-4 py-2 text-xs font-medium text-[var(--ink-ivory)] transition-colors hover:border-[var(--accent-bronze)] hover:text-[var(--accent-bronze)] sm:text-sm"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[var(--hairline)] px-4 py-2 text-xs font-medium text-[var(--ink-pewter)] transition-colors hover:border-[var(--hairline-strong)] hover:text-[var(--ink-ivory)] sm:text-sm"
                      >
                        <span>Live demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Interactive 3D Tilt Visual Showcase Column */}
                <div
                  className={`lg:col-span-6 ${
                    reversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <ProjectShowcaseFrame
                    project={project}
                    onOpenCaseStudy={handleOpenCaseStudy}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
