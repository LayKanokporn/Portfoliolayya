"use client";
import React, { useEffect, useRef } from "react";
import { FiX, FiArrowRight, FiCornerDownRight } from "react-icons/fi";
import { ToolLogo, BuiltWithChips } from "@/components/ToolLogo";
import type { FlowStep, ProjectFlow } from "@/data/projectFlows";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  badges: string[];
  isRpa: boolean;
  flow: ProjectFlow;
  stats: { v: string; l: string }[];
  footer?: React.ReactNode;
};

/** One flow node: logo tile, step number, label, optional note. */
function Node({ step, index, tone }: { step: FlowStep; index?: number; tone: "main" | "error" }) {
  const ring =
    tone === "error"
      ? "border-[#fecaca] dark:border-[#7f1d1d] bg-[#fef2f2] dark:bg-[#2a0f12]"
      : "border-[#e5e7eb] dark:border-[#1e293b] bg-white dark:bg-[#0f172a]";
  return (
    <div className="flex sm:flex-col items-center gap-3 sm:gap-0 text-left sm:text-center w-full sm:w-[88px] shrink-0">
      <div className={`relative w-12 h-12 shrink-0 rounded-xl border ${ring} flex items-center justify-center shadow-sm`}>
        <ToolLogo tool={step.tool} className="w-6 h-6 text-[24px]" />
        {index !== undefined && (
          <span className="absolute -top-1.5 -left-1.5 text-[9px] tabular-nums px-1 rounded bg-[#1a56db] text-white leading-[14px]">
            {String(index).padStart(2, "0")}
          </span>
        )}
      </div>
      <div className="min-w-0">
      <div className={`sm:mt-1.5 text-[12px] sm:text-[11px] font-medium leading-tight ${tone === "error" ? "text-[#b91c1c] dark:text-[#f87171]" : "text-[#111827] dark:text-[#f1f5f9]"}`}>
        {step.label}
      </div>
      {step.note && <div className="text-[10px] text-[#6b7280] dark:text-[#94a3b8] leading-tight mt-0.5">{step.note}</div>}
      </div>
    </div>
  );
}

/** Connector between nodes: moving dashes show the direction of data. */
function Connector({ tone }: { tone: "main" | "error" }) {
  return (
    <>
      <span aria-hidden="true" className={`sm:hidden block ml-[23px] w-[2px] h-5 flow-dash-v ${tone === "error" ? "flow-dash-v-error" : ""}`} />
      <div className="hidden sm:flex items-center self-start h-12 shrink-0" aria-hidden="true">
        <span className={`flow-dash ${tone === "error" ? "flow-dash-error" : ""} block w-6 h-[2px]`} />
        <FiArrowRight className={`-ml-1 text-[12px] ${tone === "error" ? "text-[#dc2626]" : "text-[#1a56db]"}`} />
      </div>
    </>
  );
}

function FlowRow({ steps, tone, numbered }: { steps: FlowStep[]; tone: "main" | "error"; numbered?: boolean }) {
  return (
    <div className="flex flex-col sm:flex-row items-start">
      {steps.map((s, i) => (
        <React.Fragment key={`${s.label}-${i}`}>
          {i > 0 && <Connector tone={tone} />}
          <Node step={s} index={numbered ? i + 1 : undefined} tone={tone} />
        </React.Fragment>
      ))}
    </div>
  );
}

export function ProjectFlowModal({ open, onClose, title, badges, isRpa, flow, stats, footer }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      returnFocus.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const errorFrom = flow.error ? flow.steps[flow.error.at - 1] : undefined;

  const flowSection = (
    <section>
      <div className="flex items-baseline justify-between gap-2 mb-1">
        <h3 className="text-[15px] font-medium text-[#111827] dark:text-[#f1f5f9]">
          {isRpa ? "Automation flow" : "How it works"}
        </h3>
        <span className="text-[10px] text-[#9ca3af] dark:text-[#64748b] tabular-nums">{flow.steps.length} steps</span>
      </div>
      <div className="h-[3px] w-10 rounded-full bg-[#1a56db] mb-4" />

      {/* Scrolls sideways inside the dialog on narrow screens, never the page. */}
      <div className="flow-scroll overflow-x-auto -mx-1 px-1 pb-2">
        <div className="inline-block min-w-full rounded-lg border border-[#e5e7eb] dark:border-[#1e293b] bg-[#f8faff] dark:bg-[#0a0f1e] bg-dots flow-canvas p-4">
          <FlowRow steps={flow.steps} tone="main" numbered />

          {flow.error && errorFrom && (
            <div className="mt-4 pt-3 border-t border-dashed border-[#fecaca] dark:border-[#7f1d1d]">
              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#b91c1c] dark:text-[#f87171] mb-2.5">
                <FiCornerDownRight />
                Error path · from step {String(flow.error.at).padStart(2, "0")} {errorFrom.label}
              </div>
              <FlowRow steps={flow.error.steps} tone="error" />
            </div>
          )}
        </div>
      </div>
    </section>
  );

  const beforeAfter = (
    <section className="grid sm:grid-cols-2 gap-3">
      <div className="rounded-lg border border-[#e5e7eb] dark:border-[#1e293b] bg-white dark:bg-[#0f172a] p-3.5">
        <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#6b7280] dark:text-[#94a3b8] mb-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#b91c1c]" /> As-is · the problem
        </div>
        <p className="text-[12.5px] text-[#374151] dark:text-[#cbd5e1] leading-relaxed">{flow.asIs}</p>
      </div>
      <div className="rounded-lg border border-[#c7d2fe] dark:border-[#1e40af] bg-[#f8faff] dark:bg-[#0f172a] p-3.5">
        <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#1a56db] dark:text-[#60a5fa] mb-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#1a56db]" /> To-be · now
        </div>
        <p className="text-[12.5px] text-[#374151] dark:text-[#cbd5e1] leading-relaxed">{flow.toBe}</p>
      </div>
    </section>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6" role="presentation">
      <div className="absolute inset-0 bg-[#0a0f1e]/55 backdrop-blur-[2px]" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="flow-modal-title"
        className="relative w-full sm:max-w-4xl max-h-[92vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-white dark:bg-[#0a0f1e] border border-[#e5e7eb] dark:border-[#1e293b] shadow-xl"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 px-5 pt-4 pb-3 bg-white/95 dark:bg-[#0a0f1e]/95 backdrop-blur border-b border-[#e5e7eb] dark:border-[#1e293b]">
          <div className="min-w-0">
            <div className="flex flex-wrap gap-1.5 mb-1.5">
              {badges.map((b) => (
                <span key={b} className="text-[10px] px-2 py-0.5 rounded border bg-[#f8faff] dark:bg-[#1e293b] text-[#6b7280] dark:text-[#94a3b8] border-[#e5e7eb] dark:border-[#334155]">{b}</span>
              ))}
            </div>
            <h2 id="flow-modal-title" className="text-[17px] sm:text-[19px] font-medium tracking-tight text-[#111827] dark:text-[#f1f5f9] leading-snug">
              {title}
            </h2>
            <div className="flex flex-wrap items-center gap-1.5 mt-2">
              <span className="text-[10px] uppercase tracking-wider text-[#9ca3af] dark:text-[#64748b] mr-0.5">Built with</span>
              <BuiltWithChips items={flow.builtWith} size="md" />
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 w-8 h-8 rounded-md border border-[#e5e7eb] dark:border-[#334155] flex items-center justify-center text-[#6b7280] hover:text-[#111827] dark:hover:text-[#f1f5f9] hover:bg-[#f8faff] dark:hover:bg-[#1e293b] transition-colors"
          >
            <FiX />
          </button>
        </div>

        <div className="px-5 py-5 space-y-6">
          {/* RPA work leads with the flow; other projects lead with the problem. */}
          {isRpa ? (<>{flowSection}{beforeAfter}</>) : (<>{beforeAfter}{flowSection}</>)}

          {stats.length > 0 && (
            <section className="flex flex-wrap gap-x-6 gap-y-3 pt-4 border-t border-[#e5e7eb] dark:border-[#1e293b]">
              {stats.map((s) => (
                <div key={s.l}>
                  <div className="text-[16px] font-medium text-[#1a56db] dark:text-[#60a5fa] leading-none">{s.v}</div>
                  <div className="text-[10px] text-[#6b7280] dark:text-[#64748b] mt-1">{s.l}</div>
                </div>
              ))}
            </section>
          )}

          {footer && <div className="flex justify-end">{footer}</div>}
        </div>
      </div>
    </div>
  );
}
