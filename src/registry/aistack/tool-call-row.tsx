"use client";

import { useState } from "react";

/**
 * ToolCallRow: one tool call in an agent run. Shows the tool, a one-line
 * summary of its input, status and time. Click to expand the raw arguments.
 */
export interface ToolCallRowProps {
  tool: string;
  summary: string;
  status: "running" | "done" | "error";
  /** Milliseconds, shown when the call has finished. */
  durationMs?: number;
  args?: Record<string, unknown>;
  className?: string;
}

export function ToolCallRow({ tool, summary, status, durationMs, args, className = "" }: ToolCallRowProps) {
  const [open, setOpen] = useState(false);
  const icon =
    status === "running" ? (
      <span className="size-3.5 animate-spin rounded-full border-2 border-blue-500 border-t-transparent motion-reduce:animate-none" />
    ) : status === "done" ? (
      <svg viewBox="0 0 16 16" className="size-3.5 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M3.5 8.5l3 3 6-7" /></svg>
    ) : (
      <svg viewBox="0 0 16 16" className="size-3.5 text-red-500" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M4 4l8 8M12 4l-8 8" /></svg>
    );

  return (
    <div className={`w-full max-w-lg rounded-xl border border-neutral-200 bg-white text-sm dark:border-neutral-800 dark:bg-neutral-900 ${className}`}>
      <button
        type="button"
        onClick={() => args && setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center gap-3 px-3 py-2.5 text-left"
      >
        <span className="flex size-6 items-center justify-center rounded-md bg-neutral-100 dark:bg-neutral-800">{icon}</span>
        <code className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-xs text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">{tool}</code>
        <span className="min-w-0 flex-1 truncate text-neutral-600 dark:text-neutral-400">{summary}</span>
        <span className="tabular-nums text-xs text-neutral-400">
          {status === "running" ? "running" : durationMs != null ? `${(durationMs / 1000).toFixed(1)}s` : ""}
        </span>
      </button>
      {open && args && (
        <pre className="overflow-x-auto border-t border-neutral-200 bg-neutral-50 px-3 py-2 font-mono text-xs text-neutral-600 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400">
          {JSON.stringify(args, null, 2)}
        </pre>
      )}
    </div>
  );
}

export default ToolCallRow;
