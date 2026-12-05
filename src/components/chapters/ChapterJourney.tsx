import React from "react";
import { timelineData } from "@/data/portfolio";

export function ChapterJourney() {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="border-b border-[var(--hairline)] bg-[var(--bg-charcoal)]/40 px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--hairline)] pb-4">
          <span className="font-mono-tech text-xs text-[var(--accent-bronze)]">
            [ 05 / 07 ] · THE JOURNEY
          </span>
          <span className="font-mono-tech text-xs text-[var(--ink-ash)]">
            Education, internships & structured training
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2
              id="journey-heading"
              className="font-display text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-[var(--ink-ivory)] sm:text-4xl"
            >
              Chronology of{" "}
              <span className="font-serif-editorial font-normal text-[var(--accent-bronze)]">
                academic & practical growth.
              </span>
            </h2>
            <p className="mt-4 max-w-[42ch] text-sm leading-relaxed text-[var(--ink-pewter)]">
              Verified academic milestones from 2021 through expected 2027
              graduation, paired with virtual internships and focused cloud/AI
              programs.
            </p>
          </div>

          <ol className="relative space-y-6 border-l border-[var(--hairline-strong)] pl-6 sm:pl-8 lg:col-span-8">
            {timelineData.map((entry) => (
              <li
                key={entry.id}
                className="scroll-reveal-native relative rounded-xl border border-[var(--hairline)] bg-[var(--bg-obsidian)] p-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-7 h-2.5 w-2.5 rounded-full border border-[var(--bg-obsidian)] bg-[var(--accent-bronze)] sm:-left-[39px]"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs text-[var(--accent-bronze)]">
                    {entry.period}
                  </span>
                  {entry.verifiedMetric && (
                    <span className="rounded border border-[var(--hairline)] bg-[var(--bg-charcoal)] px-2.5 py-0.5 font-mono-tech text-xs text-[var(--ink-ivory)]">
                      {entry.verifiedMetric}
                    </span>
                  )}
                </div>

                <h3 className="mt-2 text-lg font-medium text-[var(--ink-ivory)] sm:text-xl">
                  {entry.title}
                </h3>
                <p className="mt-0.5 text-sm text-[var(--ink-pewter)]">
                  {entry.institution}
                </p>
                <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[var(--ink-pewter)]">
                  {entry.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
