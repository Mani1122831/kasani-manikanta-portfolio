"use client";

import React, { useState } from "react";
import { skillGroups } from "@/data/portfolio";

export function ChapterCapabilities() {
  const [activeId, setActiveId] = useState<string>(skillGroups[0].id);
  const activeGroup =
    skillGroups.find((g) => g.id === activeId) ?? skillGroups[0];

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-b border-[var(--hairline)] bg-[var(--bg-charcoal)]/40 px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--hairline)] pb-4">
          <span className="font-mono-tech text-xs text-[var(--accent-bronze)]">
            [ 03 / 07 ] · CAPABILITIES
          </span>
          <span className="font-mono-tech text-xs text-[var(--ink-ash)]">
            Technical stack across 7 engineering domains
          </span>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <h2
            id="capabilities-heading"
            className="font-display text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-[var(--ink-ivory)] sm:text-4xl lg:col-span-7 lg:text-5xl"
          >
            Tools and foundations,{" "}
            <span className="font-serif-editorial font-normal text-[var(--accent-bronze)]">
              without inflated percentages.
            </span>
          </h2>
          <p className="max-w-[50ch] text-sm leading-relaxed text-[var(--ink-pewter)] sm:text-base lg:col-span-5">
            Select any capability domain to inspect the exact languages,
            frameworks, cloud tools, and computer science principles applied
            across my projects.
          </p>
        </div>

        {/* Interactive Domain Selector + Detail Stage */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Rail: Interactive Domain Tabs */}
          <div
            role="tablist"
            aria-label="Capability domains"
            className="flex flex-col divide-y divide-[var(--hairline)] rounded-xl border border-[var(--hairline)] bg-[var(--bg-obsidian)] lg:col-span-5"
          >
            {skillGroups.map((group) => {
              const selected = group.id === activeGroup.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`panel-${group.id}`}
                  id={`tab-${group.id}`}
                  onClick={() => setActiveId(group.id)}
                  className={`flex min-h-[54px] items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors ${
                    selected
                      ? "bg-[var(--bg-elevated)] text-[var(--ink-ivory)]"
                      : "text-[var(--ink-pewter)] hover:bg-[var(--bg-charcoal)] hover:text-[var(--ink-ivory)]"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`font-mono-tech text-xs ${
                        selected
                          ? "text-[var(--accent-bronze)]"
                          : "text-[var(--ink-ash)]"
                      }`}
                    >
                      {group.index}
                    </span>
                    <span className="text-sm font-medium sm:text-base">
                      {group.title}
                    </span>
                  </div>
                  <span className="font-mono-tech text-xs text-[var(--ink-ash)]">
                    {group.items.length} items
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Stage: Architectural Node Matrix */}
          <div
            role="tabpanel"
            id={`panel-${activeGroup.id}`}
            aria-labelledby={`tab-${activeGroup.id}`}
            className="flex flex-col justify-between rounded-xl border border-[var(--hairline)] bg-[var(--bg-charcoal)] p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-4">
                <span className="font-mono-tech text-xs text-[var(--accent-bronze)]">
                  Domain {activeGroup.index}
                </span>
                <span className="font-mono-tech text-xs text-[var(--ink-ash)]">
                  Verified stack
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-medium tracking-tight text-[var(--ink-ivory)]">
                {activeGroup.title}
              </h3>
              <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-[var(--ink-pewter)] sm:text-base">
                {activeGroup.summary}
              </p>

              <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {activeGroup.items.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-center justify-between rounded-lg border border-[var(--hairline)] bg-[var(--bg-obsidian)] px-4 py-3 text-sm text-[var(--ink-ivory)]"
                  >
                    <span>{item}</span>
                    <span className="font-mono-tech text-[11px] text-[var(--ink-ash)]">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Complete 7-Domain Compact Index below active panel */}
            <div className="mt-8 border-t border-[var(--hairline)] pt-5">
              <p className="font-mono-tech text-xs text-[var(--ink-ash)]">
                All domains remain immediately scannable in Quick View (press Q)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
