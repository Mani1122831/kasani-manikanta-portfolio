"use client";

import React, { useState } from "react";
import {
  Check,
  Copy,
  FileDown,
  Github,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import { personalIdentity } from "@/data/portfolio";
import { MonogramMark } from "../MonogramMark";
import { MagneticWrap } from "../MagneticButton";

export function ChapterConnect() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalIdentity.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="connect"
      aria-labelledby="connect-heading"
      className="px-4 pb-16 pt-20 sm:px-6 lg:px-10 lg:pb-24 lg:pt-28"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--hairline)] pb-4">
          <span className="font-mono-tech text-xs text-[var(--accent-bronze)]">
            [ 07 / 07 ] · LET&apos;S CONNECT
          </span>
          <span className="font-mono-tech text-xs text-[var(--ink-ash)]">
            Open to AI Engineering & Full-Stack internships and roles
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-sm text-[var(--ink-pewter)]">
              {personalIdentity.fullName}
            </p>
            <h2
              id="connect-heading"
              className="mt-3 font-display text-[clamp(2.25rem,5.5vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.03em] text-[var(--ink-ivory)]"
            >
              Let&apos;s build{" "}
              <span className="font-serif-editorial font-normal text-[var(--accent-bronze)]">
                something meaningful.
              </span>
            </h2>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticWrap>
                <a
                  href={`mailto:${personalIdentity.email}`}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[var(--ink-ivory)] px-5 py-2.5 text-sm font-medium text-[var(--bg-obsidian)] transition-colors hover:bg-[var(--accent-bronze)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send an email</span>
                </a>
              </MagneticWrap>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[var(--hairline-strong)] bg-[var(--bg-charcoal)] px-4 py-2.5 text-sm font-medium text-[var(--ink-ivory)] transition-colors hover:border-[var(--accent-bronze)] hover:text-[var(--accent-bronze)]"
              >
                {copied ? (
                  <>
                    <Check
                      className="h-4 w-4 text-[var(--accent-bronze)]"
                      aria-hidden="true"
                    />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>

              <a
                href="/resume/Kasani_Manikanta_Resume.pdf"
                download="Kasani_Manikanta_Resume.pdf"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[var(--hairline)] px-4 py-2.5 text-sm font-medium text-[var(--ink-pewter)] transition-colors hover:border-[var(--hairline-strong)] hover:text-[var(--ink-ivory)]"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>Download resume</span>
              </a>
            </div>

            <div aria-live="polite" className="sr-only">
              {copied ? `${personalIdentity.email} copied to clipboard` : ""}
            </div>
          </div>

          {/* Direct Channels Ledger */}
          <div className="divide-y divide-[var(--hairline)] rounded-xl border border-[var(--hairline)] bg-[var(--bg-charcoal)] lg:col-span-5">
            <a
              href={`mailto:${personalIdentity.email}`}
              className="flex min-h-[58px] items-center justify-between gap-3 px-4 py-4 transition-colors hover:bg-[var(--bg-elevated)] sm:px-5"
            >
              <span className="inline-flex shrink-0 items-center gap-2.5 text-sm text-[var(--ink-pewter)]">
                <Mail className="h-4 w-4 text-[var(--accent-bronze)]" aria-hidden="true" />
                Email
              </span>
              <span className="min-w-0 break-all text-right font-mono-tech text-xs text-[var(--ink-ivory)] sm:break-normal sm:text-sm">
                {personalIdentity.email}
              </span>
            </a>

            <a
              href={personalIdentity.phoneHref}
              className="flex min-h-[58px] items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[var(--bg-elevated)]"
            >
              <span className="inline-flex items-center gap-3 text-sm text-[var(--ink-pewter)]">
                <Phone className="h-4 w-4 text-[var(--accent-bronze)]" aria-hidden="true" />
                Phone
              </span>
              <span className="font-mono-tech text-xs text-[var(--ink-ivory)] sm:text-sm">
                {personalIdentity.phone}
              </span>
            </a>

            <a
              href={personalIdentity.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[58px] items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[var(--bg-elevated)]"
            >
              <span className="inline-flex items-center gap-3 text-sm text-[var(--ink-pewter)]">
                <Github className="h-4 w-4 text-[var(--accent-bronze)]" aria-hidden="true" />
                GitHub
              </span>
              <span className="font-mono-tech text-xs text-[var(--ink-ivory)] sm:text-sm">
                github.com/Mani1122831
              </span>
            </a>

            <a
              href={personalIdentity.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[58px] items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[var(--bg-elevated)]"
            >
              <span className="inline-flex items-center gap-3 text-sm text-[var(--ink-pewter)]">
                <Linkedin className="h-4 w-4 text-[var(--accent-bronze)]" aria-hidden="true" />
                LinkedIn
              </span>
              <span className="font-mono-tech text-xs text-[var(--ink-ivory)] sm:text-sm">
                kasani-manikanta-377a99336
              </span>
            </a>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 flex flex-col justify-between gap-4 border-t border-[var(--hairline)] pt-8 text-xs text-[var(--ink-ash)] sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <MonogramMark size={28} />
            <span className="font-mono-tech">
              © {new Date().getFullYear()} {personalIdentity.fullName} ·{" "}
              {personalIdentity.location}
            </span>
          </div>
          <div className="flex items-center gap-5 font-mono-tech">
            <a href="#top" className="hover:text-[var(--ink-ivory)]">
              Back to top ↑
            </a>
            <a href="/resume" className="hover:text-[var(--ink-ivory)]">
              Printable resume
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
