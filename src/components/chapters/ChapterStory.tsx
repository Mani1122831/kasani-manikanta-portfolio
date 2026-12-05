import React from "react";
import { educationEntries, personalIdentity } from "@/data/portfolio";

export function ChapterStory() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="border-b border-[var(--hairline)] px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--hairline)] pb-4">
          <span className="font-mono-tech text-xs text-[var(--accent-bronze)]">
            [ 02 / 07 ] · MY STORY
          </span>
          <span className="font-mono-tech text-xs text-[var(--ink-ash)]">
            Academic foundation & engineering intent
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Lead */}
          <div className="scroll-reveal-native lg:col-span-5">
            <h2
              id="story-heading"
              className="font-display text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-[var(--ink-ivory)] sm:text-4xl lg:text-5xl"
            >
              Learning by building{" "}
              <span className="font-serif-editorial font-normal text-[var(--accent-bronze)]">
                practical intelligence
              </span>{" "}
              from first principles.
            </h2>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[var(--hairline)] pt-6">
              <div>
                <p className="font-mono-tech text-xs text-[var(--ink-ash)]">
                  Experience level
                </p>
                <p className="mt-1 text-base font-medium text-[var(--ink-ivory)]">
                  {personalIdentity.experienceLevel} · Class of{" "}
                  {personalIdentity.graduationYear}
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-xs text-[var(--ink-ash)]">
                  Languages spoken
                </p>
                <p className="mt-1 text-base font-medium text-[var(--ink-ivory)]">
                  {personalIdentity.languages.join(" · ")}
                </p>
              </div>
            </div>
          </div>

          {/* Narrative + Education Ledger */}
          <div className="space-y-10 lg:col-span-7">
            <div className="scroll-reveal-native space-y-5 text-base leading-[1.7] text-[var(--ink-pewter)] sm:text-[17px]">
              {personalIdentity.storyParagraphs.map((para, i) => (
                <p key={i} className="max-w-[65ch]">
                  {para}
                </p>
              ))}
            </div>

            {/* Focus Areas */}
            <div className="scroll-reveal-native rounded-xl border border-[var(--hairline)] bg-[var(--bg-charcoal)] p-6">
              <h3 className="font-mono-tech text-xs text-[var(--ink-pewter)]">
                Core areas of engineering interest
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {personalIdentity.interests.map((interest) => (
                  <li
                    key={interest}
                    className="rounded-md border border-[var(--hairline)] bg-[var(--bg-obsidian)] px-3 py-1.5 text-sm text-[var(--ink-ivory)]"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </div>

            {/* Education Summary Ledger */}
            <div className="scroll-reveal-native space-y-3">
              <h3 className="font-mono-tech text-xs text-[var(--ink-pewter)]">
                Academic record
              </h3>
              <div className="divide-y divide-[var(--hairline)] rounded-xl border border-[var(--hairline)] bg-[var(--bg-charcoal)]">
                {educationEntries.map((edu) => (
                  <div
                    key={edu.degree}
                    className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-base font-medium text-[var(--ink-ivory)]">
                        {edu.degree}
                      </p>
                      <p className="mt-0.5 text-sm text-[var(--ink-pewter)]">
                        {edu.institution}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 sm:text-right">
                      <span className="font-mono-tech text-xs text-[var(--ink-ash)]">
                        {edu.period}
                      </span>
                      <span className="rounded-md border border-[var(--hairline-strong)] bg-[var(--bg-obsidian)] px-2.5 py-1 font-mono-tech text-xs text-[var(--accent-bronze)]">
                        {edu.metricLabel}: {edu.metricValue}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
