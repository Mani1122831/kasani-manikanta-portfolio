"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, FileDown, Printer } from "lucide-react";
import {
  credentialsData,
  educationEntries,
  personalIdentity,
  projectsData,
  skillGroups,
} from "@/data/portfolio";

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[var(--paper-bg)] px-4 py-8 text-[var(--paper-ink)] sm:px-6 lg:px-10">
      <div className="no-print mx-auto mb-6 flex max-w-[900px] flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--paper-hairline)] bg-white px-3.5 py-2 text-xs font-medium text-[var(--paper-ink)] hover:bg-[var(--paper-bg)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex items-center gap-2.5">
          <a
            href="/resume/Kasani_Manikanta_Resume.pdf"
            download="Kasani_Manikanta_Resume.pdf"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--paper-ink)] px-4 py-2 text-xs font-medium text-white hover:bg-[#2a2a30]"
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download PDF</span>
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--paper-hairline)] bg-white px-3.5 py-2 text-xs font-medium text-[var(--paper-ink)] hover:bg-[var(--paper-bg)]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Print</span>
          </button>
        </div>
      </div>

      <main className="mx-auto max-w-[900px] rounded-xl border border-[var(--paper-hairline)] bg-white p-8 shadow-sm sm:p-12">
        <header className="border-b border-[var(--paper-hairline)] pb-6">
          <h1 className="font-display text-3xl font-semibold tracking-tight">
            {personalIdentity.fullName}
          </h1>
          <p className="mt-1 text-sm font-medium text-[var(--paper-muted)]">
            {personalIdentity.roleLine}
          </p>
          <p className="mt-2 font-mono-tech text-xs text-[var(--paper-muted)]">
            {personalIdentity.location} · {personalIdentity.email} ·{" "}
            {personalIdentity.phone} · GitHub: github.com/Mani1122831
          </p>
        </header>

        <section className="border-b border-[var(--paper-hairline)] py-5">
          <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent-bronze-deep)]">
            Education
          </h2>
          <div className="mt-3 space-y-2.5">
            {educationEntries.map((e) => (
              <div key={e.degree} className="flex flex-wrap justify-between gap-2 text-sm">
                <div>
                  <strong className="font-medium">{e.degree}</strong> —{" "}
                  <span className="text-[var(--paper-muted)]">{e.institution}</span>
                </div>
                <span className="font-mono-tech text-xs">
                  {e.metricValue} · {e.period}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="border-b border-[var(--paper-hairline)] py-5">
          <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent-bronze-deep)]">
            Technical Skills
          </h2>
          <div className="mt-3 space-y-1.5 text-sm">
            {skillGroups.map((g) => (
              <p key={g.id}>
                <strong className="font-medium">{g.title}:</strong>{" "}
                <span className="text-[var(--paper-muted)]">
                  {g.items.join(", ")}
                </span>
              </p>
            ))}
          </div>
        </section>

        <section className="border-b border-[var(--paper-hairline)] py-5">
          <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent-bronze-deep)]">
            Projects
          </h2>
          <div className="mt-3 space-y-4">
            {projectsData.map((p) => (
              <div key={p.id}>
                <div className="flex flex-wrap justify-between gap-2">
                  <strong className="text-sm font-semibold">{p.name}</strong>
                  <span className="font-mono-tech text-xs text-[var(--paper-muted)]">
                    {p.technologies.slice(0, 5).join(" · ")}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--paper-muted)]">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="pt-5">
          <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent-bronze-deep)]">
            Internships & Learning Programs
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[var(--paper-muted)]">
            {credentialsData.map((c) => c.title).join(" · ")}
          </p>
          <p className="mt-2 text-xs text-[var(--paper-muted)]">
            Languages: {personalIdentity.languages.join(", ")}
          </p>
        </section>
      </main>
    </div>
  );
}
