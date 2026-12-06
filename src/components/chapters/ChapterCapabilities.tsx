"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { skillGroups } from "@/data/portfolio";

const SkillsStage3D = dynamic(
  () => import("../SkillsStage3D").then((m) => m.SkillsStage3D),
  { ssr: false }
);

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
            Interactive 3D topology across 7 engineering domains
          </span>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <h2
            id="capabilities-heading"
            className="chapter-heading font-display text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-[var(--ink-ivory)] sm:text-4xl lg:col-span-7 lg:text-5xl"
          >
            Tools and foundations,{" "}
            <span className="font-serif-editorial font-normal text-[var(--accent-bronze)]">
              without inflated percentages.
            </span>
          </h2>
          <p className="max-w-[50ch] text-sm leading-relaxed text-[var(--ink-pewter)] sm:text-base lg:col-span-5">
            Select any capability domain to morph the 3D technical topology and
            inspect the exact languages, frameworks, and CS principles applied
            across my projects.
          </p>
        </div>

        {/* Interactive Domain Selector + 3D Stage */}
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

          {/* Right Stage: 3D Object + Node Matrix */}
          <div
            role="tabpanel"
            id={`panel-${activeGroup.id}`}
            aria-labelledby={`tab-${activeGroup.id}`}
            className="flex flex-col justify-between gap-6 rounded-xl border border-[var(--hairline)] bg-[var(--bg-charcoal)] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-6">
              <SkillsStage3D
                activeDomainId={activeGroup.id}
                domainIndex={activeGroup.index}
                domainTitle={activeGroup.title}
                itemCount={activeGroup.items.length}
              />

              <div>
                <h3 className="text-2xl font-medium tracking-tight text-[var(--ink-ivory)]">
                  {activeGroup.title}
                </h3>
                <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-[var(--ink-pewter)] sm:text-base">
                  {activeGroup.summary}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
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
            </div>

            <div className="border-t border-[var(--hairline)] pt-4">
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
