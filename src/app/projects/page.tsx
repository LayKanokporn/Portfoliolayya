"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowRight, FiChevronDown, FiFileText, FiLock } from "react-icons/fi";
import { PageShell } from "@/components/PageShell";
import { ProjectArt } from "@/components/ProjectArt";
import { GatedDoc } from "@/components/GatedDoc";
import { ProjectFlowModal } from "@/components/ProjectFlowModal";
import { PROJECT_FLOWS } from "@/data/projectFlows";
import { BuiltWithChips } from "@/components/ToolLogo";
import { PROJECTS, AUTOMATIONS, PROJECT_DOCS, ROLE_OPTIONS, type HiringRole } from "@/data/portfolio";

// ── Keyword highlight ─────────────────────────────────────────────────
const ROLE_KEYWORDS: Record<HiringRole, string[]> = {
  rpa: ["UiPath", "Blue Prism", "Power Automate", "RPA", "bot", "webhook", "idempotent", "automation", "Automation", "flow", "dedup", "defer queue"],
  ai: ["AI Builder", "OCR", "YOLOv5", "computer vision", "LLM", "document", "confidence gate", "machine learning", "intelligence"],
  sap: ["SAP S/4HANA", "SAP", "OB83", "BTP", "ERP", "IBOR", "THOR", "SOFR", "audit trail", "finance", "compliance"],
};

const ROLE_MARK_CLASS: Record<HiringRole, { on: string; dim: string }> = {
  rpa: {
    on:  "bg-[#fef3c7] dark:bg-[#78350f]/50 text-[#92400e] dark:text-[#fbbf24] rounded px-0.5 font-medium not-italic",
    dim: "bg-[#fef9ec] dark:bg-[#78350f]/20 text-[#b45309] dark:text-[#d97706]/60 rounded px-0.5 not-italic opacity-50",
  },
  ai: {
    on:  "bg-[#ede9fe] dark:bg-[#4c1d95]/50 text-[#6d28d9] dark:text-[#a78bfa] rounded px-0.5 font-medium not-italic",
    dim: "bg-[#f5f3ff] dark:bg-[#4c1d95]/20 text-[#7c3aed] dark:text-[#a78bfa]/60 rounded px-0.5 not-italic opacity-50",
  },
  sap: {
    on:  "bg-[#dcfce7] dark:bg-[#14532d]/50 text-[#15803d] dark:text-[#4ade80] rounded px-0.5 font-medium not-italic",
    dim: "bg-[#f0fdf4] dark:bg-[#14532d]/20 text-[#16a34a] dark:text-[#4ade80]/60 rounded px-0.5 not-italic opacity-50",
  },
};

// Build a flat list of { keyword, role } sorted longest-first to avoid partial matches
const ALL_KEYWORDS: { kw: string; role: HiringRole }[] = (
  Object.entries(ROLE_KEYWORDS) as [HiringRole, string[]][]
).flatMap(([role, kws]) => kws.map((kw) => ({ kw, role })))
 .sort((a, b) => b.kw.length - a.kw.length);

function HighlightText({ text, role }: { text: string; role: HiringRole | null }) {
  const escaped = ALL_KEYWORDS.map(({ kw }) => kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const pattern = new RegExp(`(${escaped.join("|")})`, "gi");
  const parts = text.split(pattern);

  return (
    <>
      {parts.map((part, i) => {
        const match = ALL_KEYWORDS.find(({ kw }) => kw.toLowerCase() === part.toLowerCase());
        if (!match) return <React.Fragment key={i}>{part}</React.Fragment>;

        const isActive = !role || role === match.role;
        const cls = isActive
          ? ROLE_MARK_CLASS[match.role].on
          : ROLE_MARK_CLASS[match.role].dim;

        return <mark key={i} className={cls}>{part}</mark>;
      })}
    </>
  );
}

// ── Collapsible automation card ───────────────────────────────────────
function AutomationCard({ a, role }: { a: typeof AUTOMATIONS[0]; role: HiringRole | null }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-lg border border-[#e5e7eb] dark:border-[#1e293b] bg-white dark:bg-[#0f172a] hover:border-[#1a56db]/40 dark:hover:border-[#3b82f6]/40 hover:shadow-md transition-all">
      {/* Always-visible header */}
      <button onClick={() => setOpen((v) => !v)} className="w-full text-left p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[13px] font-medium text-[#111827] dark:text-[#f1f5f9] truncate">
              <HighlightText text={a.title} role={role} />
            </div>
            <div className="text-[10px] text-[#6b7280] dark:text-[#64748b] mt-0.5">{a.tag}</div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            {/* Compact result chips */}
            <div className="hidden sm:flex gap-2">
              {a.results.map((r) => (
                <span key={r.l} className="text-[11px] font-medium text-[#1a56db] dark:text-[#60a5fa] tabular-nums">
                  {r.v}
                </span>
              ))}
            </div>
            <FiChevronDown className={`text-[#9ca3af] transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
          </div>
        </div>
        {/* Result chips on mobile */}
        <div className="flex gap-3 mt-2 sm:hidden">
          {a.results.map((r) => (
            <div key={r.l}>
              <div className="text-[12px] font-medium text-[#1a56db] dark:text-[#60a5fa] leading-none">{r.v}</div>
              <div className="text-[9px] text-[#6b7280] dark:text-[#64748b] mt-0.5">{r.l}</div>
            </div>
          ))}
        </div>
      </button>

      {/* Expandable detail */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="detail"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 border-t border-[#e5e7eb] dark:border-[#1e293b] pt-3 space-y-2">
              <div className="text-[13px]">
                <span className="text-[10px] uppercase tracking-wide text-[#6b7280] dark:text-[#64748b] mr-2">Challenge</span>
                <span className="text-[#374151] dark:text-[#cbd5e1]">
                  <HighlightText text={a.challenge} role={role} />
                </span>
              </div>
              <div className="text-[13px]">
                <span className="text-[10px] uppercase tracking-wide text-[#6b7280] dark:text-[#64748b] mr-2">Solution</span>
                <span className="text-[#374151] dark:text-[#cbd5e1]">
                  <HighlightText text={a.solution} role={role} />
                </span>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wide text-[#6b7280] dark:text-[#64748b] mb-1.5">Process flow</div>
                <div className="flex flex-wrap items-center gap-1">
                  {a.flow.map((step, idx) => (
                    <React.Fragment key={step}>
                      <span className="text-[10px] px-2 py-1 bg-[#f8faff] dark:bg-[#1e293b] border border-[#e5e7eb] dark:border-[#334155] rounded text-[#374151] dark:text-[#cbd5e1]">{step}</span>
                      {idx < a.flow.length - 1 && <span className="text-[#1a56db] text-xs">→</span>}
                    </React.Fragment>
                  ))}
                </div>
              </div>
              <div className="flex gap-4 border-t border-[#e5e7eb] dark:border-[#1e293b] pt-2.5 mt-1">
                {a.results.map((r) => (
                  <div key={r.l}>
                    <div className="text-[13px] font-medium text-[#1a56db] dark:text-[#60a5fa] leading-none">{r.v}</div>
                    <div className="text-[10px] text-[#6b7280] dark:text-[#64748b] mt-1">{r.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────
export default function ProjectsPage() {
  const [hiringRole, setHiringRole] = useState<HiringRole | null>(null);
  const [flowOpen, setFlowOpen] = useState<string | null>(null);
  const closeFlow = React.useCallback(() => setFlowOpen(null), []);
  const activeProject = flowOpen ? PROJECTS.find((p) => p.name === flowOpen) : undefined;
  const activeFlow = flowOpen ? PROJECT_FLOWS[flowOpen] : undefined;

  const sortedProjects = React.useMemo(
    () =>
      hiringRole
        ? [...PROJECTS].sort((a, b) => Number(b.roles.includes(hiringRole)) - Number(a.roles.includes(hiringRole)))
        : PROJECTS,
    [hiringRole]
  );

  return (
    <PageShell>
      {/* Page header */}
      <div className="border-b border-[#e5e7eb] dark:border-[#1e293b] bg-[#f8faff] dark:bg-[#060c18]">
        <div className="max-w-6xl mx-auto px-4 sm:px-7 py-6 flex items-end justify-between gap-4 flex-wrap">
          <div>
            <span className="text-[10px] tabular-nums tracking-wider text-[#9ca3af] dark:text-[#64748b]">02 / 04</span>
            <h1 className="text-[24px] sm:text-[28px] font-medium tracking-tight text-[#111827] dark:text-[#f1f5f9] mt-1">Projects</h1>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] uppercase tracking-wider text-[#6b7280] dark:text-[#64748b]">I&apos;m hiring for:</span>
            {ROLE_OPTIONS.map((r) => (
              <button
                key={r.id}
                onClick={() => setHiringRole(hiringRole === r.id ? null : r.id)}
                aria-pressed={hiringRole === r.id}
                className={`text-[11.5px] px-3 py-1.5 rounded-full border transition-all ${
                  hiringRole === r.id
                    ? "bg-[#1a56db] border-[#1a56db] text-white shadow-sm"
                    : "bg-white dark:bg-[#0f172a] border-[#e5e7eb] dark:border-[#334155] text-[#374151] dark:text-[#cbd5e1] hover:border-[#1a56db]/50"
                }`}
              >
                {r.label}
              </button>
            ))}
            {hiringRole && (
              <button onClick={() => setHiringRole(null)} className="text-[11px] text-[#6b7280] hover:text-[#1a56db] underline underline-offset-2">
                Clear
              </button>
            )}
          </div>
        </div>
        {hiringRole && (
          <div className="max-w-6xl mx-auto px-4 sm:px-7 pb-3">
            <p className="text-[11px] text-[#6b7280] dark:text-[#64748b]">
              <span className="inline-block w-2 h-2 rounded-full bg-[#fbbf24] mr-1.5 align-middle" />
              Keywords matching <span className="font-medium text-[#111827] dark:text-[#f1f5f9]">{ROLE_OPTIONS.find(r => r.id === hiringRole)?.label}</span> are highlighted
            </p>
          </div>
        )}
      </div>

      {/* Projects grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-7 py-9 sm:py-12">
        <div className="grid sm:grid-cols-2 gap-3 mb-12">
          {sortedProjects.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`rounded-lg border bg-white dark:bg-[#0f172a] overflow-hidden hover:shadow-md transition-all group relative ${
                hiringRole && p.roles.includes(hiringRole)
                  ? "border-[#1a56db]/60 ring-1 ring-[#1a56db]/30"
                  : hiringRole
                    ? "border-[#e5e7eb] dark:border-[#1e293b] opacity-45 saturate-50 hover:opacity-100 hover:saturate-100"
                    : "border-[#e5e7eb] dark:border-[#1e293b] hover:border-[#1a56db]/40 dark:hover:border-[#3b82f6]/40"
              }`}
            >
              <div className={`h-1 ${p.accent}`} />
              <div className={`relative w-full bg-[#f8faff] dark:bg-[#0a0f1e] border-b border-[#e5e7eb] dark:border-[#1e293b] overflow-hidden ${p.art === "pipeline" || p.imageFit === "contain" ? "h-56" : "h-40"}`}>
                <ProjectArt theme={p.art} ariaLabel={p.name} />
                {PROJECT_FLOWS[p.name]?.builtWith && (
                  <div className="absolute top-2 right-2 z-10 flex flex-col items-end gap-1" aria-label="Built with">
                    <BuiltWithChips items={PROJECT_FLOWS[p.name].builtWith} />
                  </div>
                )}
                {p.image && (
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={
                      p.imageFit === "contain"
                        ? "object-contain bg-white p-1"
                        : p.art === "pipeline"
                          ? "object-contain bg-[#0c2463]"
                          : "object-cover"
                    }
                    onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                  />
                )}
                {p.liveEvent && (
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#1a0040]/90 to-transparent px-3 py-2 flex items-end gap-2">
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#fbbf24] bg-[#fbbf24]/15 border border-[#fbbf24]/40 rounded px-1.5 py-0.5">
                      🎤 Live Presentation
                    </span>
                    <span className="text-[10px] text-white/70 truncate">{p.liveEvent.eventName} · {p.liveEvent.org}</span>
                  </div>
                )}
              </div>
              <div className="p-4">
                <div className="flex flex-wrap gap-1.5 mb-2.5">
                  {p.badges.map((b) => (
                    <span key={b} className={`text-[10px] px-2 py-0.5 rounded border ${b === "Featured" ? "bg-[#e0e7ff] text-[#1a56db] border-[#c7d2fe]" : "bg-[#f8faff] text-[#6b7280] border-[#e5e7eb]"}`}>{b}</span>
                  ))}
                </div>
                <h3 className="text-[14px] font-medium mb-2 leading-snug text-[#111827] dark:text-[#f1f5f9]">
                  <HighlightText text={p.name} role={hiringRole} />
                </h3>
                <p className="text-[13px] text-[#6b7280] dark:text-[#94a3b8] leading-relaxed mb-3 line-clamp-2">
                  <HighlightText text={p.desc} role={hiringRole} />
                </p>
                <div className="flex gap-4 border-t border-[#e5e7eb] dark:border-[#1e293b] pt-2.5 items-end justify-between">
                  <div className="flex gap-4">
                    {p.stats.map((s) => (
                      <div key={s.l}>
                        <div className="text-[13px] font-medium text-[#1a56db] leading-none">{s.v}</div>
                        <div className="text-[10px] text-[#6b7280] dark:text-[#64748b] mt-1">{s.l}</div>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    {p.links?.filter((l) => l.kind === "doc").map((l) =>
                      l.gatedSlug ? (
                        <GatedDoc key={l.gatedSlug} slug={l.gatedSlug} />
                      ) : (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[10px] px-2 py-1 rounded-md border border-[#e5e7eb] dark:border-[#1e293b] text-[#6b7280] dark:text-[#94a3b8] hover:text-[#1a56db] hover:border-[#1a56db]/40 hover:bg-[#f8faff] dark:hover:bg-[#1e293b] transition-colors"
                        >
                          <FiFileText /> Document
                        </a>
                      )
                    )}
                    {PROJECT_FLOWS[p.name] && (
                      <button
                        type="button"
                        onClick={() => setFlowOpen(p.name)}
                        className="inline-flex items-center gap-1 text-[10px] font-medium text-[#1a56db] dark:text-[#60a5fa] px-2 py-1 -mr-2 rounded-md hover:bg-[#e0e7ff] dark:hover:bg-[#1e3a5f] transition-colors"
                      >
                        {p.roles.includes("rpa") ? "View flow" : "View details"}
                        <FiArrowRight className="group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {activeProject && activeFlow && (
          <ProjectFlowModal
            open
            onClose={closeFlow}
            title={activeProject.name}
            badges={activeProject.badges}
            isRpa={activeProject.roles.includes("rpa")}
            flow={activeFlow}
            stats={activeProject.stats}
            footer={activeProject.links
              ?.filter((l) => l.kind === "doc")
              .map((l) =>
                l.gatedSlug ? (
                  <GatedDoc key={l.gatedSlug} slug={l.gatedSlug} />
                ) : (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-md border border-[#e5e7eb] dark:border-[#1e293b] text-[#6b7280] hover:text-[#1a56db] hover:border-[#1a56db]/40 transition-colors">
                    <FiFileText /> Project document
                  </a>
                )
              )}
          />
        )}

        {/* Project documents — public PDFs */}
        <h2 className="text-[19px] sm:text-[21px] font-medium tracking-tight text-[#111827] dark:text-[#f1f5f9] mb-1">Project documents</h2>
        <div className="h-[3px] w-10 rounded-full bg-[#1a56db] mb-2" />
        <p className="text-[11px] text-[#6b7280] dark:text-[#64748b] mb-5">Full write-ups and slide decks — opens as PDF in a new tab</p>
        <div className="grid sm:grid-cols-2 gap-3 mb-12">
          {PROJECT_DOCS.map((d) => {
            const cardClass =
              "group w-full text-left flex items-start gap-3 p-3.5 rounded-lg border border-[#e5e7eb] dark:border-[#1e293b] bg-white dark:bg-[#0f172a] hover:border-[#1a56db]/40 hover:bg-[#f8faff] dark:hover:bg-[#1e293b] transition-colors";
            const inner = (
              <>
                <span className="shrink-0 mt-0.5 w-7 h-7 rounded-md bg-[#e0e7ff] dark:bg-[#1e3a5f] text-[#1a56db] dark:text-[#60a5fa] flex items-center justify-center">
                  {d.gatedSlug ? <FiLock className="text-[13px]" /> : <FiFileText className="text-[13px]" />}
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-medium text-[#111827] dark:text-[#f1f5f9] group-hover:text-[#1a56db] transition-colors leading-snug">
                    {d.name}
                  </span>
                  <span className="block text-[10px] uppercase tracking-wider text-[#9ca3af] dark:text-[#64748b] mt-0.5">
                    {d.org}
                    {d.gatedSlug && " · Passcode required"}
                  </span>
                  <span className="block text-[11px] text-[#6b7280] dark:text-[#94a3b8] mt-1 leading-relaxed">{d.note}</span>
                </span>
              </>
            );
            return d.gatedSlug ? (
              <GatedDoc key={d.gatedSlug} slug={d.gatedSlug} className={cardClass}>
                {inner}
              </GatedDoc>
            ) : (
              <a key={d.href} href={d.href} target="_blank" rel="noopener noreferrer" className={cardClass}>
                {inner}
              </a>
            );
          })}
        </div>

        {/* Automation portfolio — collapsible */}
        <h2 className="text-[19px] sm:text-[21px] font-medium tracking-tight text-[#111827] dark:text-[#f1f5f9] mb-1">Automation portfolio</h2>
        <div className="h-[3px] w-10 rounded-full bg-[#1a56db] mb-2" />
        <p className="text-[11px] text-[#6b7280] dark:text-[#64748b] mb-5">Click any card to expand challenge → solution → flow</p>
        <div className="flex flex-col gap-2">
          {AUTOMATIONS.map((a) => (
            <AutomationCard key={a.title} a={a} role={hiringRole} />
          ))}
        </div>
      </section>
    </PageShell>
  );
}
