"use client";

import React from "react";
import dynamic from "next/dynamic";
import {
  ArrowDownRight,
  FastForward,
  FileDown,
  MapPin,
  RotateCcw,
} from "lucide-react";
import { personalIdentity } from "@/data/portfolio";
import { MonogramMark } from "../MonogramMark";
import { MagneticWrap } from "../MagneticButton";
import { AmbientAudioToggle } from "../AmbientAudioToggle";

const HeroLightField = dynamic(
  () => import("../HeroLightField").then((mod) => mod.HeroLightField),
  { ssr: false }
);

interface ChapterHeroProps {
  introSkipped: boolean;
  onSkipIntro: () => void;
  onReplayIntro: () => void;
  onOpenQuickView: () => void;
}

export function ChapterHero({
  introSkipped,
  onSkipIntro,
  onReplayIntro,
  onOpenQuickView,
}: ChapterHeroProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100svh-68px)] flex-col justify-between overflow-hidden border-b border-[var(--hairline)] px-4 pb-10 pt-8 sm:px-6 lg:px-10 lg:pb-14 lg:pt-12"
    >
      {/* Dynamic Three.js 3D Prism + GLSL Shader Light Field */}
      <HeroLightField paused={introSkipped} />

      {/* Optical Frame Hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[1360px] items-center justify-between border-b border-[var(--hairline)] pb-4 font-mono-tech text-xs text-[var(--ink-pewter)]"
      >
        <span>[ 01 / 07 ] · BEYOND THE FRAME</span>
        <span className="hidden sm:inline">GUNTUR, ANDHRA PRADESH · INDIA</span>
        <span>CLASS OF 2027</span>
      </div>

      {/* Main Optical Stage */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1360px] grid-cols-1 items-end gap-10 py-10 lg:grid-cols-12 lg:gap-8 lg:py-16">
        <div className="lg:col-span-8">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <MonogramMark
              size={46}
              animated={!introSkipped}
              className="text-[var(--ink-ivory)]"
            />
            <div className="border-l border-[var(--hairline-strong)] pl-3">
              <p className="overflow-hidden text-sm font-medium tracking-wide text-[var(--ink-ivory)]">
                {personalIdentity.fullName
                  .toUpperCase()
                  .split("")
                  .map((ch, idx) => (
                    <span
                      key={idx}
                      className={introSkipped ? "inline-block" : "hero-char-animate inline-block"}
                      style={{
                        animationDelay: introSkipped ? "0ms" : `${idx * 18}ms`,
                      }}
                    >
                      {ch === " " ? "\u00A0" : ch}
                    </span>
                  ))}
              </p>
              <p className="font-mono-tech text-xs text-[var(--ink-pewter)]">
                {personalIdentity.roleLine}
              </p>
            </div>
          </div>

          <h1
            id="hero-heading"
            className="hero-reveal font-display text-[clamp(2.1rem,7vw,6.25rem)] font-semibold leading-[0.96] tracking-[-0.03em] text-[var(--ink-ivory)]"
          >
            <span className="block overflow-hidden pb-1">
              <span
                className={`inline-block ${
                  introSkipped ? "" : "hero-line-animate"
                }`}
              >
                AI ENGINEER
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span
                className={`font-serif-editorial inline-block font-normal text-[var(--accent-bronze)] ${
                  introSkipped ? "" : "hero-line-animate-delay"
                }`}
              >
                in the making.
              </span>
            </span>
          </h1>

          <p className="hero-reveal mt-6 max-w-[54ch] text-base leading-relaxed text-[var(--ink-pewter)] sm:text-lg">
            {personalIdentity.heroSubheadline}
          </p>

          {/* Primary Actions */}
          <div className="hero-reveal mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticWrap>
              <a
                href="#work"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[var(--ink-ivory)] px-5 py-2.5 text-sm font-medium text-[var(--bg-obsidian)] transition-colors hover:bg-[var(--accent-bronze)]"
              >
                <span>Explore projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </MagneticWrap>

            <MagneticWrap>
              <a
                href="/resume/Kasani_Manikanta_Resume.pdf"
                download="Kasani_Manikanta_Resume.pdf"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[var(--hairline-strong)] bg-[var(--bg-charcoal)]/80 px-5 py-2.5 text-sm font-medium text-[var(--ink-ivory)] transition-colors hover:border-[var(--accent-bronze)] hover:text-[var(--accent-bronze)]"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>Download resume</span>
              </a>
            </MagneticWrap>

            <a
              href="#connect"
              className="inline-flex min-h-[46px] items-center px-3 py-2 text-sm text-[var(--ink-pewter)] underline decoration-[var(--hairline-strong)] underline-offset-4 transition-colors hover:text-[var(--ink-ivory)]"
            >
              Contact me
            </a>

            <button
              type="button"
              onClick={onOpenQuickView}
              className="inline-flex min-h-[46px] items-center px-3 py-2 text-sm text-[var(--ink-pewter)] underline decoration-[var(--hairline-strong)] underline-offset-4 transition-colors hover:text-[var(--ink-ivory)]"
            >
              Quick View
            </button>
          </div>
        </div>

        {/* Interactive Identity & Calibration Frame */}
        <aside
          aria-label="Profile status and controls"
          className="hero-reveal flex flex-col justify-between gap-6 rounded-xl border border-[var(--hairline)] bg-[var(--bg-charcoal)]/85 p-6 lg:col-span-4"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-3">
              <span className="font-mono-tech text-xs text-[var(--ink-pewter)]">
                Identity dossier
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--accent-bronze)]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[var(--accent-bronze)]"
                />
                Fresher · 2027
              </span>
            </div>

            <dl className="space-y-3 text-sm">
              <div className="flex items-start justify-between gap-4">
                <dt className="text-[var(--ink-ash)]">Focus</dt>
                <dd className="text-right text-[var(--ink-ivory)]">
                  Generative AI, Agents & Full-Stack
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-[var(--ink-ash)]">Degree</dt>
                <dd className="text-right font-mono-tech text-[var(--ink-ivory)]">
                  B.Tech CSE · KHIT / JNTU
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-[var(--ink-ash)]">Standing</dt>
                <dd className="text-right font-mono-tech text-[var(--ink-ivory)]">
                  CGPA 8.04 / 10
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-[var(--ink-ash)]">Location</dt>
                <dd className="inline-flex items-center gap-1 text-right text-[var(--ink-pewter)]">
                  <MapPin
                    className="h-3.5 w-3.5 text-[var(--accent-bronze)]"
                    aria-hidden="true"
                  />
                  <span>Guntur, AP, India</span>
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--hairline)] pt-4">
            <AmbientAudioToggle />

            {!introSkipped ? (
              <button
                type="button"
                onClick={onSkipIntro}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[var(--hairline)] px-3 py-1.5 font-mono-tech text-xs text-[var(--ink-pewter)] transition-colors hover:border-[var(--hairline-strong)] hover:text-[var(--ink-ivory)]"
              >
                <FastForward className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Skip intro</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[var(--hairline)] px-3 py-1.5 font-mono-tech text-xs text-[var(--ink-pewter)] transition-colors hover:border-[var(--hairline-strong)] hover:text-[var(--ink-ivory)]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Enable motion</span>
              </button>
            )}
          </div>
        </aside>
      </div>

      {/* Bottom Scroll Anchor */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] items-center justify-between pt-4 font-mono-tech text-xs text-[var(--ink-ash)]">
        <span>Scroll to inspect chapters</span>
        <a
          href="#story"
          className="text-[var(--ink-pewter)] transition-colors hover:text-[var(--accent-bronze)]"
        >
          Chapter 02 · My Story ↓
        </a>
      </div>
    </section>
  );
}
