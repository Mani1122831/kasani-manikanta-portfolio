"use client";

import React, { useState } from "react";
import type { ProjectCaseStudy } from "@/data/portfolio";

interface ProjectVisualProps {
  project: ProjectCaseStudy;
}

export function ProjectVisual({ project }: ProjectVisualProps) {
  switch (project.archetype) {
    case "agritrade":
      return <AgriTradeVisual accent={project.accentHex} />;
    case "foodova":
      return <FoodovaVisual accent={project.accentHex} />;
    case "resume":
      return <ResumeVisual accent={project.accentHex} />;
    case "support":
      return <SupportVisual accent={project.accentHex} />;
    case "coding":
      return <CodingVisual accent={project.accentHex} />;
    case "agentic-rag":
      return <AgenticRagVisual accent={project.accentHex} />;
  }
}

function AgriTradeVisual({ accent }: { accent: string }) {
  const [view, setView] = useState<"supply" | "sync">("supply");

  return (
    <div className="rounded-xl border border-[var(--hairline)] bg-[var(--bg-obsidian)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline)] pb-3">
        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: accent }}
          />
          <span className="font-mono-tech text-xs text-[var(--ink-ivory)]">
            SIH26033 · Farm-to-Buyer Corridor
          </span>
        </div>
        <div className="inline-flex rounded-md border border-[var(--hairline)] bg-[var(--bg-charcoal)] p-0.5 text-[11px] font-mono-tech">
          <button
            type="button"
            onClick={() => setView("supply")}
            className={`rounded px-2.5 py-1 transition-colors ${
              view === "supply"
                ? "bg-[var(--ink-ivory)] text-[var(--bg-obsidian)]"
                : "text-[var(--ink-pewter)]"
            }`}
          >
            Supply Route
          </button>
          <button
            type="button"
            onClick={() => setView("sync")}
            className={`rounded px-2.5 py-1 transition-colors ${
              view === "sync"
                ? "bg-[var(--ink-ivory)] text-[var(--bg-obsidian)]"
                : "text-[var(--ink-pewter)]"
            }`}
          >
            Partner Sync
          </button>
        </div>
      </div>

      {view === "supply" ? (
        <div className="mt-4 space-y-4">
          <svg
            viewBox="0 0 420 120"
            className="w-full"
            role="img"
            aria-label="AgriTrade agricultural supply route diagram from Farmer FPO to Marketplace Matching to Cold-Chain Dispatch"
          >
            <line
              x1="48"
              y1="56"
              x2="372"
              y2="56"
              stroke="rgba(242,239,233,0.16)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            {[
              { cx: 48, label: "Farmer / FPO", sub: "Produce Listing" },
              { cx: 156, label: "AI Matching", sub: "Gemini + Filters" },
              { cx: 264, label: "Email OTP", sub: "Auth & Order" },
              { cx: 372, label: "Logistics", sub: "Leaflet Route" },
            ].map((node, idx) => (
              <g key={node.label}>
                <circle
                  cx={node.cx}
                  cy="56"
                  r="14"
                  fill="#131317"
                  stroke={idx === 1 ? accent : "rgba(242,239,233,0.28)"}
                  strokeWidth="1.5"
                />
                <text
                  x={node.cx}
                  y="60"
                  textAnchor="middle"
                  fill="#F2EFE9"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  0{idx + 1}
                </text>
                <text
                  x={node.cx}
                  y="88"
                  textAnchor="middle"
                  fill="#F2EFE9"
                  fontSize="10"
                  fontWeight="500"
                >
                  {node.label}
                </text>
                <text
                  x={node.cx}
                  y="102"
                  textAnchor="middle"
                  fill="#A9A49B"
                  fontSize="8.5"
                  fontFamily="monospace"
                >
                  {node.sub}
                </text>
              </g>
            ))}
          </svg>
          <div className="grid grid-cols-2 gap-2.5 font-mono-tech text-xs">
            <div className="rounded-lg border border-[var(--hairline)] bg-[var(--bg-charcoal)] p-3">
              <span className="block text-[var(--ink-ash)]">Sample entry</span>
              <span className="mt-1 block text-[var(--ink-ivory)]">
                Guntur Teja Chillies
              </span>
            </div>
            <div className="rounded-lg border border-[var(--hairline)] bg-[var(--bg-charcoal)] p-3">
              <span className="block text-[var(--ink-ash)]">Voice & Search</span>
              <span className="mt-1 block text-[var(--ink-ivory)]">
                Natural-language query
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-2.5 font-mono-tech text-xs">
          {[
            { col: "authController", status: "JWT + Email OTP Guard" },
            { col: "buyerRequirementController", status: "Requirement Matching" },
            { col: "googleSheetsController", status: "Idempotent Partner Sync" },
            { col: "resilientStore", status: "Graceful Local Fallback" },
          ].map((row) => (
            <div
              key={row.col}
              className="flex items-center justify-between rounded-lg border border-[var(--hairline)] bg-[var(--bg-charcoal)] px-3.5 py-2.5"
            >
              <span className="text-[var(--ink-ivory)]">{row.col}</span>
              <span style={{ color: accent }}>{row.status}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function FoodovaVisual({ accent }: { accent: string }) {
  return (
    <div className="rounded-xl border border-[var(--hairline)] bg-[var(--bg-obsidian)] p-5">
      <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-3 font-mono-tech text-xs">
        <span className="text-[var(--ink-ivory)]">
          FOODOVA · Commerce & Multimodal Control
        </span>
        <span style={{ color: accent }}>MERN + Gemini</span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-[var(--hairline)] bg-[var(--bg-charcoal)] p-3.5">
          <p className="font-mono-tech text-[11px] text-[var(--ink-ash)]">
            Authentication & Order Flow
          </p>
          <ul className="mt-2.5 space-y-2 text-xs text-[var(--ink-pewter)]">
            <li className="flex justify-between">
              <span>bcrypt + JWT Auth</span>
              <span className="font-mono-tech text-[var(--ink-ivory)]">Active</span>
            </li>
            <li className="flex justify-between">
              <span>Forgot-Password OTP</span>
              <span className="font-mono-tech text-[var(--ink-ivory)]">SMTP</span>
            </li>
            <li className="flex justify-between">
              <span>Order Receipt Mail</span>
              <span className="font-mono-tech text-[var(--ink-ivory)]">Nodemailer</span>
            </li>
          </ul>
        </div>

        <div className="rounded-lg border border-[var(--hairline)] bg-[var(--bg-charcoal)] p-3.5">
          <p className="font-mono-tech text-[11px] text-[var(--ink-ash)]">
            Accessibility & AI Layer
          </p>
          <ul className="mt-2.5 space-y-2 text-xs text-[var(--ink-pewter)]">
            <li className="flex justify-between">
              <span>Chef Nova Assistant</span>
              <span className="font-mono-tech" style={{ color: accent }}>
                Catalog-grounded
              </span>
            </li>
            <li className="flex justify-between">
              <span>Voice Confirm Gate</span>
              <span className="font-mono-tech text-[var(--ink-ivory)]">Safety check</span>
            </li>
            <li className="flex justify-between">
              <span>AI Product Imagery</span>
              <span className="font-mono-tech text-[var(--ink-ivory)]">Gemini service</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function ResumeVisual({ accent }: { accent: string }) {
  return (
    <div className="rounded-xl border border-[var(--hairline)] bg-[var(--bg-obsidian)] p-5 font-mono-tech text-xs">
      <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-3">
        <span className="text-[var(--ink-ivory)]">
          app.py · Evidence-Only Extraction
        </span>
        <span style={{ color: accent }}>JSON Schema Output</span>
      </div>
      <div className="mt-4 space-y-2.5">
        <div className="rounded-lg border border-[var(--hairline)] bg-[var(--bg-charcoal)] p-3">
          <span className="text-[var(--ink-ash)]">1. Input Guard:</span>{" "}
          <span className="text-[var(--ink-ivory)]">
            pypdf max 10 MB · untrusted-text prompt isolation
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-[var(--hairline)] bg-[var(--bg-charcoal)] p-3">
            <span className="block text-[var(--ink-ash)]">matching_skills</span>
            <span className="mt-1 block text-[var(--ink-ivory)]">
              Python · SQL · Gemini
            </span>
          </div>
          <div className="rounded-lg border border-[var(--hairline)] bg-[var(--bg-charcoal)] p-3">
            <span className="block text-[var(--ink-ash)]">missing_skills</span>
            <span className="mt-1 block" style={{ color: accent }}>
              Evidenced gaps only
            </span>
          </div>
        </div>
        <div className="rounded-lg border border-[var(--hairline)] bg-[var(--bg-charcoal)] p-3 text-[var(--ink-pewter)]">
          Explicitly discloses holistic estimate (non-ATS simulation) + exportable report.
        </div>
      </div>
    </div>
  );
}

function SupportVisual({ accent }: { accent: string }) {
  return (
    <div className="rounded-xl border border-[var(--hairline)] bg-[var(--bg-obsidian)] p-5">
      <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-3 font-mono-tech text-xs">
        <span className="text-[var(--ink-ivory)]">
          Smartify AI · PDF Retrieval Pipeline
        </span>
        <span style={{ color: accent }}>NumPy Cosine Index</span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 font-mono-tech text-[11px]">
        {[
          { step: "Ingest", desc: "Page-by-page pypdf extraction" },
          { step: "Chunk & Embed", desc: "180-word chunks + Gemini vectors" },
          { step: "Ground Answer", desc: "Top-k cosine match + page cite" },
        ].map((item, i) => (
          <div
            key={item.step}
            className="rounded-lg border border-[var(--hairline)] bg-[var(--bg-charcoal)] p-3"
          >
            <span className="block text-[var(--ink-ash)]">0{i + 1}</span>
            <span className="mt-1 block font-medium text-[var(--ink-ivory)]">
              {item.step}
            </span>
            <span className="mt-1 block text-[var(--ink-pewter)]">
              {item.desc}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CodingVisual({ accent }: { accent: string }) {
  const modes = [
    "Generate",
    "Debug",
    "Explain",
    "Refactor",
    "Convert",
    "Test Gen",
    "Security",
  ] as const;
  const [selectedMode, setSelectedMode] =
    useState<(typeof modes)[number]>("Security");

  const modeNote: Record<(typeof modes)[number], string> = {
    Generate: "Produces idiomatic implementation plus required package list.",
    Debug: "Diagnoses root cause from stack traces and outputs guarded fixes.",
    Explain: "Breaks down execution flow into plain-English annotations.",
    Refactor: "Improves readability, modularity, and boundary validation.",
    Convert: "Translates logic cleanly across target programming languages.",
    "Test Gen": "Synthesizes unit test cases covering boundary conditions.",
    Security:
      "Audits vulnerabilities and redacts secrets before MongoDB history persistence.",
  };

  return (
    <div className="rounded-xl border border-[var(--hairline)] bg-[var(--bg-obsidian)] p-5 font-mono-tech text-xs">
      <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-3">
        <span className="text-[var(--ink-ivory)]">
          AI Coding Assistant · 7 Modules
        </span>
        <span style={{ color: accent }}>Secret Redaction On</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {modes.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setSelectedMode(m)}
            className={`rounded-md border px-2.5 py-1 transition-colors ${
              selectedMode === m
                ? "border-[var(--ink-ivory)] bg-[var(--ink-ivory)] text-[var(--bg-obsidian)]"
                : "border-[var(--hairline)] bg-[var(--bg-charcoal)] text-[var(--ink-pewter)] hover:text-[var(--ink-ivory)]"
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="mt-3 rounded-lg border border-[var(--hairline)] bg-[var(--bg-charcoal)] p-3.5 text-[var(--ink-pewter)]">
        <span className="text-[var(--ink-ivory)]">{selectedMode} Mode: </span>
        {modeNote[selectedMode]}
      </div>
    </div>
  );
}

function AgenticRagVisual({ accent }: { accent: string }) {
  return (
    <div className="rounded-xl border border-[var(--hairline)] bg-[var(--bg-obsidian)] p-5 font-mono-tech text-xs">
      <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-3">
        <span className="text-[var(--ink-ivory)]">
          Agentic Orchestration & Guardrails
        </span>
        <span style={{ color: accent }}>pgvector + BM25 + Redis</span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {[
          { k: "agents/", v: "router · planner · executor · policies" },
          { k: "retrieval/", v: "pgvector + BM25 hybrid reranking" },
          { k: "security/", v: "RBAC · PII redaction · injection check" },
          { k: "evaluation/", v: "RAG, safety & regression evaluators" },
        ].map((item) => (
          <div
            key={item.k}
            className="rounded-lg border border-[var(--hairline)] bg-[var(--bg-charcoal)] p-3"
          >
            <span className="block text-[var(--ink-ivory)]">{item.k}</span>
            <span className="mt-1 block text-[11px] text-[var(--ink-pewter)]">
              {item.v}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
