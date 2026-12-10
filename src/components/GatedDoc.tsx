"use client";
import { useState } from "react";
import { FiFileText, FiLock } from "react-icons/fi";

/**
 * Passcode gate for company project documents.
 * The button never holds the file — it asks the API to check the code,
 * and only then opens the document in a new tab.
 */
export function GatedDoc({
  slug,
  className,
  children,
}: {
  slug: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    e.stopPropagation();
    setChecking(true);
    setError(null);
    try {
      const url = `/api/docs/${slug}?code=${encodeURIComponent(code)}`;
      const res = await fetch(url, { method: "HEAD" });
      if (res.ok) {
        window.open(url, "_blank", "noopener,noreferrer");
        setOpen(false);
        setCode("");
      } else {
        setError("Wrong passcode");
      }
    } catch {
      setError("Could not reach the server");
    } finally {
      setChecking(false);
    }
  }

  return (
    <span className="relative inline-block">
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className={
          className ??
          "inline-flex items-center gap-1 text-[10px] px-2 py-1 rounded-md border border-[#e5e7eb] dark:border-[#1e293b] text-[#6b7280] dark:text-[#94a3b8] hover:text-[#1a56db] hover:border-[#1a56db]/40 hover:bg-[#f8faff] dark:hover:bg-[#1e293b] transition-colors"
        }
      >
        {children ?? (
          <>
            <FiLock /> Document
          </>
        )}
      </button>

      {open && (
        <span
          className="absolute right-0 bottom-full mb-1.5 z-20 w-[210px] rounded-lg border border-[#e5e7eb] dark:border-[#1e293b] bg-white dark:bg-[#0f172a] p-2.5 shadow-md"
          onClick={(e) => e.stopPropagation()}
        >
          <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#6b7280] dark:text-[#64748b] mb-1.5">
            <FiLock className="text-[11px]" /> Passcode required
          </span>
          <form onSubmit={submit} className="flex gap-1.5">
            <input
              type="password"
              inputMode="numeric"
              autoFocus
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="••••"
              className="min-w-0 flex-1 text-[12px] px-2 py-1 rounded-md border border-[#e5e7eb] dark:border-[#334155] bg-white dark:bg-[#0a0f1e] text-[#111827] dark:text-[#f1f5f9] outline-none focus:border-[#1a56db]"
            />
            <button
              type="submit"
              disabled={checking || !code}
              className="text-[11px] px-2.5 py-1 rounded-md bg-[#1a56db] text-white disabled:opacity-40 hover:bg-[#1e40af] transition-colors"
            >
              {checking ? "…" : "Open"}
            </button>
          </form>
          {error && <span className="block text-[10px] text-[#b91c1c] mt-1.5">{error}</span>}
          <span className="block text-[10px] text-[#9ca3af] dark:text-[#64748b] mt-1.5 leading-snug">
            <FiFileText className="inline mr-1" />
            Contains client and employer material
          </span>
        </span>
      )}
    </span>
  );
}
