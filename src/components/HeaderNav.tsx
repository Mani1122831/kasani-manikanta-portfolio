"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, FileDown, Zap, Compass } from "lucide-react";
import { MonogramMark } from "./MonogramMark";

export type ViewMode = "explore" | "quick";

interface HeaderNavProps {
  mode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
}

const chapterLinks = [
  { href: "#story", label: "Story" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#work", label: "Selected Work" },
  { href: "#journey", label: "Journey" },
  { href: "#credentials", label: "Credentials" },
  { href: "#connect", label: "Connect" },
];

export function HeaderNav({ mode, onModeChange }: HeaderNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>("#story");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (mode !== "explore") return;

    const sectionIds = chapterLinks.map((c) => c.href.slice(1));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHash(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));

    const onScroll = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [mode]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
      }
      if (
        (e.key === "q" || e.key === "Q") &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey
      ) {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
        onModeChange(mode === "explore" ? "quick" : "explore");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, mode, onModeChange]);

  const isQuick = mode === "quick";

  return (
    <header
      className={`no-print sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-300 ${
        isQuick
          ? "border-[var(--paper-hairline)] bg-[var(--paper-bg)]/95 text-[var(--paper-ink)]"
          : "border-[var(--hairline)] bg-[var(--bg-obsidian)]/88 text-[var(--ink-ivory)]"
      }`}
    >
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10">
        {/* Identity Mark */}
        <a
          href="#top"
          onClick={() => {
            if (isQuick) onModeChange("explore");
          }}
          className="inline-flex min-h-[40px] items-center gap-3 rounded-lg focus-visible:outline-2"
        >
          <MonogramMark size={34} />
          <div className="hidden sm:block">
            <span className="block text-sm font-medium tracking-tight">
              Kasani Manikanta
            </span>
            <span
              className={`block font-mono-tech text-[11px] ${
                isQuick ? "text-[var(--paper-muted)]" : "text-[var(--ink-pewter)]"
              }`}
            >
              AI Engineer · Class of 2027
            </span>
          </div>
          <span className="sr-only">Kasani Manikanta — Return to top</span>
        </a>

        {/* Desktop Chapter Links (Explore Mode) */}
        {!isQuick ? (
          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-6 lg:flex"
          >
            {chapterLinks.map((item) => {
              const active = activeHash === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "location" : undefined}
                  className={`text-sm transition-colors duration-150 ${
                    active
                      ? "text-[var(--accent-bronze)]"
                      : "text-[var(--ink-pewter)] hover:text-[var(--ink-ivory)]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        ) : (
          <div className="hidden items-center gap-2 font-mono-tech text-xs text-[var(--paper-muted)] lg:flex">
            <span>Recruiter Quick View</span>
            <span aria-hidden="true">·</span>
            <span>Press Q to switch to Explore Mode</span>
          </div>
        )}

        {/* Right Controls: Mode Switcher + Resume + Mobile Menu */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* Dual Mode Switcher */}
          <div
            role="group"
            aria-label="Portfolio viewing mode"
            className={`inline-flex rounded-lg border p-0.5 ${
              isQuick
                ? "border-[var(--paper-hairline)] bg-white"
                : "border-[var(--hairline)] bg-[var(--bg-charcoal)]"
            }`}
          >
            <button
              type="button"
              onClick={() => onModeChange("explore")}
              aria-pressed={mode === "explore"}
              className={`inline-flex min-h-[34px] items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors sm:gap-1.5 sm:px-3 sm:text-xs ${
                mode === "explore"
                  ? "bg-[var(--ink-ivory)] text-[var(--bg-obsidian)]"
                  : isQuick
                    ? "text-[var(--paper-muted)] hover:text-[var(--paper-ink)]"
                    : "text-[var(--ink-pewter)] hover:text-[var(--ink-ivory)]"
              }`}
            >
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Explore</span>
            </button>
            <button
              type="button"
              onClick={() => onModeChange("quick")}
              aria-pressed={mode === "quick"}
              className={`inline-flex min-h-[34px] items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition-colors sm:gap-1.5 sm:px-3 sm:text-xs ${
                mode === "quick"
                  ? "bg-[var(--paper-ink)] text-white"
                  : "text-[var(--ink-pewter)] hover:text-[var(--ink-ivory)]"
              }`}
            >
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Quick View</span>
            </button>
          </div>

          <a
            href="/resume/Kasani_Manikanta_Resume.pdf"
            download="Kasani_Manikanta_Resume.pdf"
            className={`hidden min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors sm:inline-flex ${
              isQuick
                ? "border-[var(--paper-hairline)] bg-[var(--paper-ink)] text-white hover:bg-[#2a2a30]"
                : "border-[var(--hairline)] bg-transparent text-[var(--ink-ivory)] hover:border-[var(--accent-bronze)] hover:text-[var(--accent-bronze)]"
            }`}
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>

          {!isQuick && (
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-chapter-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[var(--hairline)] bg-[var(--bg-charcoal)] text-[var(--ink-ivory)] lg:hidden"
            >
              {menuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && !isQuick && (
        <nav
          id="mobile-chapter-drawer"
          aria-label="Mobile sections"
          className="border-t border-[var(--hairline)] bg-[var(--bg-obsidian)] px-4 py-4 lg:hidden"
        >
          <ul className="grid gap-1">
            {chapterLinks.map((item, idx) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm text-[var(--ink-ivory)] transition-colors hover:bg-[var(--bg-charcoal)]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono-tech text-xs text-[var(--ink-ash)]">
                    0{idx + 2}
                  </span>
                </a>
              </li>
            ))}
            <li className="mt-2 border-t border-[var(--hairline)] pt-2">
              <a
                href="/resume/Kasani_Manikanta_Resume.pdf"
                download="Kasani_Manikanta_Resume.pdf"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center gap-2 rounded-lg px-3 text-sm font-medium text-[var(--accent-bronze)] hover:bg-[var(--bg-charcoal)]"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume PDF</span>
              </a>
            </li>
          </ul>
        </nav>
      )}

      {!isQuick && (
        <div
          aria-hidden="true"
          className="h-[1.5px] w-full bg-transparent"
        >
          <div
            className="h-full origin-left bg-[var(--accent-bronze)] transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      )}
    </header>
  );
}
