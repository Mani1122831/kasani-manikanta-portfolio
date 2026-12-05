"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Printer,
} from "lucide-react";
import {
  credentialsData,
  educationEntries,
  personalIdentity,
  projectsData,
  skillGroups,
  timelineData,
} from "@/data/portfolio";

interface QuickViewDossierProps {
  onSwitchToExplore: () => void;
}

export function QuickViewDossier({
  onSwitchToExplore,
}: QuickViewDossierProps) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalIdentity.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--paper-bg)] px-4 py-10 text-[var(--paper-ink)] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1040px] rounded-2xl border border-[var(--paper-hairline)] bg-[var(--paper-surface)] p-6 shadow-sm sm:p-10">
        {/* Top Recruiter Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--paper-hairline)] pb-8 md:flex-row md:items-start">
          <div>
            <p className="font-mono-tech text-xs text-[var(--accent-bronze-deep)]">
              QUICK VIEW DOSSIER · {personalIdentity.experienceLevel.toUpperCase()} · CLASS OF{" "}
              {personalIdentity.graduationYear}
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--paper-ink)] sm:text-4xl">
              {personalIdentity.fullName}
            </h1>
            <p className="mt-1.5 text-base font-medium text-[var(--paper-muted)]">
              {personalIdentity.roleLine}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--paper-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {personalIdentity.location}
              </span>
              <span>Languages: {personalIdentity.languages.join(", ")}</span>
            </div>
          </div>

          <div className="no-print flex flex-wrap gap-2.5">
            <a
              href="/resume/Kasani_Manikanta_Resume.pdf"
              download="Kasani_Manikanta_Resume.pdf"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--paper-ink)] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2a2a30]"
            >
              <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--paper-hairline)] px-3.5 py-2 text-xs font-medium text-[var(--paper-ink)] hover:bg-[var(--paper-bg)]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={onSwitchToExplore}
              className="inline-flex min-h-[40px] items-center rounded-lg border border-[var(--paper-hairline)] px-3.5 py-2 text-xs font-medium text-[var(--paper-muted)] hover:text-[var(--paper-ink)]"
            >
              Back to Explore Mode
            </button>
          </div>
        </div>

        {/* Contact Strip */}
        <div className="grid grid-cols-1 gap-3 border-b border-[var(--paper-hairline)] py-5 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.9fr_0.95fr_0.85fr]">
          <div className="flex items-center justify-between rounded-lg border border-[var(--paper-hairline)] bg-[var(--paper-bg)] px-3.5 py-2.5">
            <a
              href={`mailto:${personalIdentity.email}`}
              className="inline-flex min-w-0 items-center gap-2 text-xs font-medium text-[var(--paper-ink)] hover:underline"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="break-all sm:break-normal">{personalIdentity.email}</span>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copy email address"
              className="ml-2 shrink-0 rounded p-1 text-[var(--paper-muted)] hover:text-[var(--paper-ink)]"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          <a
            href={personalIdentity.phoneHref}
            className="flex items-center gap-2 rounded-lg border border-[var(--paper-hairline)] bg-[var(--paper-bg)] px-3.5 py-2.5 text-xs font-medium text-[var(--paper-ink)] hover:underline"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="font-mono-tech">{personalIdentity.phone}</span>
          </a>

          <a
            href={personalIdentity.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-lg border border-[var(--paper-hairline)] bg-[var(--paper-bg)] px-3.5 py-2.5 text-xs font-medium text-[var(--paper-ink)] hover:underline"
          >
            <span className="inline-flex items-center gap-2">
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub: Mani1122831</span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href={personalIdentity.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-lg border border-[var(--paper-hairline)] bg-[var(--paper-bg)] px-3.5 py-2.5 text-xs font-medium text-[var(--paper-ink)] hover:underline"
          >
            <span className="inline-flex items-center gap-2">
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn Profile</span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Career Summary & Education */}
        <div className="grid grid-cols-1 gap-8 border-b border-[var(--paper-hairline)] py-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent-bronze-deep)]">
              Summary
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--paper-muted)]">
              Final-year B.Tech Computer Science and Engineering student (2027)
              building practical AI applications, retrieval-augmented generation
              systems, agentic workflows, and full-stack web products.
            </p>
            <p className="mt-3 text-xs text-[var(--paper-muted)]">
              Interests: {personalIdentity.interests.join(" · ")}
            </p>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent-bronze-deep)]">
              Education
            </h2>
            <div className="mt-3 divide-y divide-[var(--paper-hairline)] rounded-xl border border-[var(--paper-hairline)]">
              {educationEntries.map((edu) => (
                <div
                  key={edu.degree}
                  className="flex flex-col justify-between gap-1.5 px-4 py-3 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-sm font-medium text-[var(--paper-ink)]">
                      {edu.degree}
                    </p>
                    <p className="text-xs text-[var(--paper-muted)]">
                      {edu.institution}
                    </p>
                  </div>
                  <div className="font-mono-tech text-xs text-[var(--paper-ink)] sm:text-right">
                    <span className="block">{edu.metricValue}</span>
                    <span className="text-[var(--paper-muted)]">{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Technical Skills */}
        <div className="border-b border-[var(--paper-hairline)] py-8">
          <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent-bronze-deep)]">
            Technical Skills
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <div
                key={group.id}
                className="rounded-xl border border-[var(--paper-hairline)] bg-[var(--paper-bg)] p-4"
              >
                <h3 className="text-sm font-semibold text-[var(--paper-ink)]">
                  {group.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--paper-muted)]">
                  {group.items.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Projects */}
        <div className="border-b border-[var(--paper-hairline)] py-8">
          <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent-bronze-deep)]">
            Featured Projects
          </h2>
          <div className="mt-4 divide-y divide-[var(--paper-hairline)] rounded-xl border border-[var(--paper-hairline)]">
            {projectsData.map((project) => (
              <div key={project.id} className="p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold text-[var(--paper-ink)]">
                      {project.index}. {project.name}
                    </h3>
                    <p className="text-xs font-medium text-[var(--paper-muted)]">
                      {project.tagline} {project.sihRef ? `· ${project.sihRef}` : ""}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 text-xs font-medium">
                    <a
                      href={`/work/${project.id}`}
                      className="inline-flex items-center gap-1 text-[var(--paper-ink)] underline"
                    >
                      Case Study
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--paper-ink)] underline"
                      >
                        GitHub
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--accent-bronze-deep)] underline"
                      >
                        Live Demo
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--paper-muted)]">
                  {project.description}
                </p>
                <p className="mt-2 font-mono-tech text-xs text-[var(--paper-ink)]">
                  Stack: {project.technologies.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Internships & Credentials */}
        <div className="grid grid-cols-1 gap-8 pt-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent-bronze-deep)]">
              Timeline & Training
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-[var(--paper-muted)]">
              {timelineData.map((t) => (
                <li key={t.id} className="rounded-lg border border-[var(--paper-hairline)] p-3">
                  <span className="font-mono-tech text-xs text-[var(--paper-ink)]">
                    {t.period}
                  </span>{" "}
                  — <strong className="font-medium text-[var(--paper-ink)]">{t.title}</strong>{" "}
                  ({t.institution})
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent-bronze-deep)]">
              Verified Programs & Credentials
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-[var(--paper-muted)]">
              {credentialsData.map((c) => (
                <li
                  key={c.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-[var(--paper-hairline)] px-3.5 py-2.5"
                >
                  <span className="font-medium text-[var(--paper-ink)]">
                    {c.title}
                  </span>
                  <span className="font-mono-tech text-[11px]">
                    {c.category}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
