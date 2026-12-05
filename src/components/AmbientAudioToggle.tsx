"use client";

import React, { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export function AmbientAudioToggle() {
  const [enabled, setEnabled] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, []);

  const toggleAudio = async () => {
    try {
      if (!enabled) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return;

        if (!ctxRef.current) {
          const ctx = new AudioCtx();
          const master = ctx.createGain();
          master.gain.setValueAtTime(0.0001, ctx.currentTime);

          const filter = ctx.createBiquadFilter();
          filter.type = "lowpass";
          filter.frequency.setValueAtTime(360, ctx.currentTime);

          const osc1 = ctx.createOscillator();
          osc1.type = "sine";
          osc1.frequency.setValueAtTime(110, ctx.currentTime);

          const osc2 = ctx.createOscillator();
          osc2.type = "triangle";
          osc2.frequency.setValueAtTime(164.81, ctx.currentTime);

          const osc2Gain = ctx.createGain();
          osc2Gain.gain.setValueAtTime(0.35, ctx.currentTime);

          osc1.connect(filter);
          osc2.connect(osc2Gain);
          osc2Gain.connect(filter);
          filter.connect(master);
          master.connect(ctx.destination);

          osc1.start();
          osc2.start();

          ctxRef.current = ctx;
          gainRef.current = master;
        }

        if (ctxRef.current.state === "suspended") {
          await ctxRef.current.resume();
        }
        gainRef.current?.gain.exponentialRampToValueAtTime(
          0.035,
          ctxRef.current.currentTime + 0.6
        );
        setEnabled(true);
      } else {
        if (ctxRef.current && gainRef.current) {
          gainRef.current.gain.exponentialRampToValueAtTime(
            0.0001,
            ctxRef.current.currentTime + 0.4
          );
        }
        setEnabled(false);
      }
    } catch {
      setEnabled(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleAudio}
      aria-pressed={enabled}
      className="inline-flex min-h-[36px] items-center gap-2 rounded-lg border border-[var(--hairline)] bg-[var(--bg-charcoal)]/80 px-3 py-1.5 text-xs font-mono-tech text-[var(--ink-pewter)] transition-colors hover:border-[var(--hairline-strong)] hover:text-[var(--ink-ivory)]"
    >
      {enabled ? (
        <Volume2 className="h-3.5 w-3.5 text-[var(--accent-bronze)]" aria-hidden="true" />
      ) : (
        <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      <span>Ambient audio</span>
    </button>
  );
}
