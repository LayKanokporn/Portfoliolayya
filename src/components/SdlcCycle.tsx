"use client";
import React, { useState } from "react";
import Image from "next/image";

export type SdlcPhase = {
  n: string;
  phase: string;
  icon: React.ReactNode;
  /** 2–3 word keyword shown under the node. */
  short: string;
  does: string;
  output: string;
  proof: string;
  /** Screenshot from a real project that proves the phase. */
  image?: string;
};

const RING = 150; // node orbit radius in px (sm+ layout)

/** SDLC as a loop: phase nodes on a ring, one detail panel for the selected phase. */
export function SdlcCycle({ phases }: { phases: SdlcPhase[] }) {
  const [active, setActive] = useState(0);
  const p = phases[active];

  const node = (ph: SdlcPhase, i: number, compact = false) => {
    const on = i === active;
    return (
      <button
        type="button"
        onClick={() => setActive(i)}
        aria-pressed={on}
        aria-label={`${ph.n} ${ph.phase}`}
        className="group flex flex-col items-center text-center focus:outline-none"
      >
        <span
          className={`relative w-12 h-12 rounded-xl border flex items-center justify-center text-[19px] shadow-sm transition-all ${
            on
              ? "bg-[#1a56db] border-[#1a56db] text-white scale-110"
              : "bg-white dark:bg-[#0f172a] border-[#c7d2fe] dark:border-[#1e40af] text-[#1a56db] dark:text-[#60a5fa] group-hover:border-[#1a56db]"
          }`}
        >
          {ph.icon}
          <span className={`absolute -top-1.5 -left-1.5 text-[9px] tabular-nums px-1 rounded leading-[14px] ${on ? "bg-white text-[#1a56db]" : "bg-[#1a56db] text-white"}`}>
            {ph.n}
          </span>
        </span>
        <span className={`mt-1.5 text-[11.5px] font-medium leading-tight ${on ? "text-[#1a56db] dark:text-[#60a5fa]" : "text-[#111827] dark:text-[#f1f5f9]"}`}>
          {ph.phase}
        </span>
        {!compact && <span className="text-[10px] text-[#6b7280] dark:text-[#94a3b8] leading-tight whitespace-nowrap">{ph.short}</span>}
      </button>
    );
  };

  return (
    <div className="grid lg:grid-cols-[440px_1fr] gap-6 items-center">
      {/* Ring (sm+) */}
      <div className="hidden sm:block relative mx-auto w-[440px] h-[440px]">
        <svg viewBox="0 0 440 440" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <circle cx="220" cy="220" r={RING} fill="none" className="sdlc-ring" strokeWidth="2" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[150px] text-center">
            <div className="text-[10px] uppercase tracking-wider text-[#6b7280] dark:text-[#94a3b8]">SDLC</div>
            <div className="text-[15px] font-medium text-[#111827] dark:text-[#f1f5f9] leading-snug mt-0.5">
              One owner,
              <br />
              all {phases.length} phases
            </div>
          </div>
        </div>
        {phases.map((ph, i) => {
          const a = (-90 + (360 / phases.length) * i) * (Math.PI / 180);
          return (
            <div
              key={ph.n}
              className="absolute -translate-x-1/2 -translate-y-[24px] w-[104px] flex justify-center"
              style={{ left: 220 + RING * Math.cos(a), top: 220 + RING * Math.sin(a) }}
            >
              {node(ph, i)}
            </div>
          );
        })}
      </div>

      {/* Icon grid (phones) */}
      <div className="sm:hidden grid grid-cols-4 gap-y-4 gap-x-2">
        {phases.map((ph, i) => (
          <div key={ph.n} className="flex justify-center">{node(ph, i, true)}</div>
        ))}
      </div>

      {/* Detail panel for the selected phase */}
      <div className="rounded-xl border border-[#e5e7eb] dark:border-[#1e293b] bg-white dark:bg-[#0f172a] overflow-hidden" aria-live="polite">
        <div className="relative h-44 sm:h-52 bg-[#f8faff] dark:bg-[#0a0f1e] border-b border-[#e5e7eb] dark:border-[#1e293b] flex items-center justify-center">
          {p.image ? (
            <Image key={p.image} src={p.image} alt={`${p.phase} — ${p.proof}`} fill sizes="(max-width: 1024px) 100vw, 560px" className="object-contain p-2" />
          ) : (
            <span className="w-20 h-20 rounded-2xl bg-[#e0e7ff] dark:bg-[#1e3a5f] text-[#1a56db] dark:text-[#60a5fa] flex items-center justify-center text-[38px]">
              {p.icon}
            </span>
          )}
        </div>
        <div className="p-4">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-[11px] tabular-nums text-[#9ca3af] dark:text-[#64748b]">{p.n}</span>
            <h3 className="text-[16px] font-medium text-[#111827] dark:text-[#f1f5f9]">{p.phase}</h3>
            <span className="ml-auto text-[10.5px] px-2 py-0.5 rounded-full bg-[#e0e7ff] dark:bg-[#1e3a5f] text-[#1a56db] dark:text-[#60a5fa]">{p.output}</span>
          </div>
          <p className="text-[12.5px] text-[#374151] dark:text-[#cbd5e1] leading-relaxed">{p.does}</p>
          <div className="mt-2.5 pt-2.5 border-t border-[#e5e7eb] dark:border-[#1e293b] flex items-start gap-2">
            <span className="text-[10px] uppercase tracking-wider text-[#1a56db] dark:text-[#60a5fa] mt-[2px] shrink-0">Proof</span>
            <span className="text-[12px] text-[#111827] dark:text-[#e2e8f0] leading-snug">{p.proof}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
