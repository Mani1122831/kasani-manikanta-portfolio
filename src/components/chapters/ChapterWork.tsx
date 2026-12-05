"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Github, Maximize2, X } from "lucide-react";
import { projectsData, type ProjectCaseStudy } from "@/data/portfolio";
import { ProjectVisual } from "../ProjectVisuals";

export function ChapterWork() {
  const [activeProject, setActiveProject] =
    useState<ProjectCaseStudy | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeProject) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [activeProject]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      setActiveProject(null);
    }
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
            className="font-display text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-[var(--ink-ivory)] sm:text-4xl lg:col-span-7 lg:text-5xl"
          >
            Practical products built{" "}
            <span className="font-serif-editorial font-normal text-[var(--accent-bronze)]">
              from architecture to deployment.
            </span>
          </h2>
          <p className="max-w-[52ch] text-sm leading-relaxed text-[var(--ink-pewter)] sm:text-base lg:col-span-5">
            Every case study below reflects actual repository code — documenting
            the real problem, implementation constraints, and verified links.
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
                      {project.name}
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
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[var(--ink-ivory)] px-4 py-2 text-xs font-medium text-[var(--bg-obsidian)] transition-colors hover:bg-[var(--accent-bronze)] sm:text-sm"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open case study</span>
                    </button>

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

                {/* Visual Archetype Column */}
                <div
                  className={`lg:col-span-6 ${
                    reversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--bg-charcoal)] p-4 sm:p-5">
                    <div className="mb-3 flex items-center justify-between font-mono-tech text-[11px] text-[var(--ink-ash)]">
                      <span>{project.status}</span>
                      <span>Interactive architecture</span>
                    </div>
                    <ProjectVisual project={project} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Native Accessible Case Study Dialog */}
      <dialog
        ref={dialogRef}
        onCancel={() => setActiveProject(null)}
        onClick={handleBackdropClick}
        aria-labelledby="dialog-project-title"
        className="m-auto max-h-[90svh] w-[min(92vw,880px)] overflow-y-auto rounded-2xl border border-[var(--hairline-strong)] bg-[var(--bg-charcoal)] p-0 text-[var(--ink-ivory)] shadow-2xl"
      >
        {activeProject && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--hairline)] pb-5">
              <div>
                <p
                  className="font-mono-tech text-xs"
                  style={{ color: activeProject.accentHex }}
                >
                  CASE STUDY {activeProject.index} · {activeProject.category}
                </p>
                <h1
                  id="dialog-project-title"
                  className="mt-1 text-2xl font-medium tracking-tight text-[var(--ink-ivory)] sm:text-3xl"
                >
                  {activeProject.name}
                </h1>
                <p className="mt-1 font-serif-editorial text-lg text-[var(--ink-pewter)]">
                  {activeProject.tagline}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close case study"
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[var(--hairline)] bg-[var(--bg-obsidian)] text-[var(--ink-pewter)] transition-colors hover:text-[var(--ink-ivory)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <ProjectVisual project={activeProject} />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--hairline)] bg-[var(--bg-obsidian)] p-5">
                  <h2 className="font-mono-tech text-xs text-[var(--accent-bronze)]">
                    Problem addressed
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-pewter)]">
                    {activeProject.problem}
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--hairline)] bg-[var(--bg-obsidian)] p-5">
                  <h2 className="font-mono-tech text-xs text-[var(--accent-bronze)]">
                    My contribution
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-pewter)]">
                    {activeProject.contribution}
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--hairline)] bg-[var(--bg-obsidian)] p-5">
                  <h2 className="font-mono-tech text-xs text-[var(--accent-bronze)]">
                    Engineering challenges
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-pewter)]">
                    {activeProject.challenges}
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--hairline)] bg-[var(--bg-obsidian)] p-5">
                  <h2 className="font-mono-tech text-xs text-[var(--accent-bronze)]">
                    Implemented solutions
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-pewter)]">
                    {activeProject.solution}
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-mono-tech text-xs text-[var(--ink-pewter)]">
                  Verified capabilities
                </h2>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {activeProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-[var(--hairline)] bg-[var(--bg-obsidian)] px-3.5 py-2.5 text-sm text-[var(--ink-ivory)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-mono-tech text-xs text-[var(--ink-pewter)]">
                  Technologies used
                </h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {activeProject.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-[var(--hairline)] bg-[var(--bg-obsidian)] px-2.5 py-1 font-mono-tech text-xs text-[var(--ink-ivory)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-[var(--hairline)] pt-5">
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[var(--ink-ivory)] px-4 py-2 text-sm font-medium text-[var(--bg-obsidian)] hover:bg-[var(--accent-bronze)]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>View GitHub repository</span>
                  </a>
                )}

                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[var(--hairline-strong)] px-4 py-2 text-sm font-medium text-[var(--ink-ivory)] hover:border-[var(--accent-bronze)] hover:text-[var(--accent-bronze)]"
                  >
                    <span>Open live demo</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
