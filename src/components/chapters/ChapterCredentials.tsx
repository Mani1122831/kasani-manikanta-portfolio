"use client";

import React, { useEffect, useRef, useState } from "react";
import { FileCheck2, Eye, X } from "lucide-react";
import { credentialsData, type CredentialItem } from "@/data/portfolio";

export function ChapterCredentials() {
  const [selected, setSelected] = useState<CredentialItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selected) {
      if (!dialog.open) dialog.showModal();
      window.dispatchEvent(new CustomEvent("kasani:lenis-pause", { detail: true }));
    } else {
      if (dialog.open) dialog.close();
      window.dispatchEvent(new CustomEvent("kasani:lenis-pause", { detail: false }));
    }
    return () => {
      window.dispatchEvent(new CustomEvent("kasani:lenis-pause", { detail: false }));
    };
  }, [selected]);

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="border-b border-[var(--hairline)] px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--hairline)] pb-4">
          <span className="font-mono-tech text-xs text-[var(--accent-bronze)]">
            [ 06 / 07 ] · CREDENTIALS
          </span>
          <span className="font-mono-tech text-xs text-[var(--ink-ash)]">
            Verified learning programs & internships
          </span>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <h2
            id="credentials-heading"
            className="font-display text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-[var(--ink-ivory)] sm:text-4xl lg:col-span-7 lg:text-5xl"
          >
            Verified programs,{" "}
            <span className="font-serif-editorial font-normal text-[var(--accent-bronze)]">
              zero fabricated numbers.
            </span>
          </h2>
          <p className="max-w-[52ch] text-sm leading-relaxed text-[var(--ink-pewter)] sm:text-base lg:col-span-5">
            Each credential reflects a confirmed program or internship. Where an
            official certificate scan or PDF has not yet been attached, it is
            explicitly marked as pending upload rather than invented.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {credentialsData.map((cred) => (
            <article
              key={cred.id}
              className="scroll-reveal-native flex flex-col justify-between rounded-xl border border-[var(--hairline)] bg-[var(--bg-charcoal)] p-5 transition-colors hover:border-[var(--hairline-strong)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11px] text-[var(--accent-bronze)]">
                    {cred.category}
                  </span>
                  <FileCheck2
                    className="h-4 w-4 text-[var(--ink-ash)]"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-3 text-base font-medium leading-snug text-[var(--ink-ivory)]">
                  {cred.title}
                </h3>
                <p className="mt-1 text-xs text-[var(--ink-pewter)]">
                  {cred.program}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[var(--ink-pewter)]">
                  {cred.focus}
                </p>
              </div>

              <div className="mt-5 border-t border-[var(--hairline)] pt-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11px] text-[var(--ink-ash)]">
                    File pending upload
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelected(cred)}
                    className="inline-flex min-h-[32px] items-center gap-1 rounded-md border border-[var(--hairline)] px-2.5 py-1 text-xs text-[var(--ink-ivory)] transition-colors hover:border-[var(--accent-bronze)] hover:text-[var(--accent-bronze)]"
                  >
                    <Eye className="h-3 w-3" aria-hidden="true" />
                    <span>Preview</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Native Dialog Preview for Credential Placeholder (Lenis-safe scrolling) */}
      <dialog
        ref={dialogRef}
        data-lenis-prevent
        onCancel={() => setSelected(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelected(null);
        }}
        aria-labelledby="cred-dialog-title"
        className="m-auto max-h-[88svh] w-[min(92vw,560px)] overflow-y-auto overscroll-contain rounded-2xl border border-[var(--hairline-strong)] bg-[var(--bg-charcoal)] p-6 text-[var(--ink-ivory)] shadow-2xl"
      >
        {selected && (
          <div>
            <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-[var(--hairline)] bg-[var(--bg-charcoal)] pb-4">
              <div>
                <p className="font-mono-tech text-xs text-[var(--accent-bronze)]">
                  {selected.category}
                </p>
                <h1
                  id="cred-dialog-title"
                  className="mt-1 text-xl font-medium text-[var(--ink-ivory)]"
                >
                  {selected.title}
                </h1>
                <p className="text-sm text-[var(--ink-pewter)]">
                  {selected.program}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close credential preview"
                className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-[var(--hairline)] text-[var(--ink-pewter)] hover:text-[var(--ink-ivory)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 rounded-xl border border-dashed border-[var(--hairline-strong)] bg-[var(--bg-obsidian)] p-6 text-center">
              <p className="font-mono-tech text-xs text-[var(--accent-bronze)]">
                AUTHENTIC DOCUMENT PLACEHOLDER
              </p>
              <p className="mt-2 text-sm text-[var(--ink-ivory)]">
                {selected.title}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-pewter)]">
                {selected.fileNote}
              </p>
              <p className="mt-3 font-mono-tech text-[11px] text-[var(--ink-ash)]">
                No certificate IDs, dates, or grades have been fabricated.
              </p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
