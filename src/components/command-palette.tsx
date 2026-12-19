"use client";

import { ArrowRight, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { SearchEntry } from "@/content";
import { cn } from "@/lib/utils";

const KIND = { components: "Component", prompts: "Prompt", skills: "Skill", agents: "Subagent", rules: "Rule", mcp: "MCP" } as const;

/** Header search box that opens a Cmd/Ctrl+K palette over every resource. */
export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState<SearchEntry[] | null>(null);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "/" && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    requestAnimationFrame(() => input.current?.focus());
    if (!index) {
      fetch("/search-index.json")
        .then((r) => r.json())
        .then(setIndex)
        .catch(() => setIndex([]));
    }
  }, [open, index]);

  const results = useMemo(() => {
    if (!index) return [];
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return index.filter((_, i) => i % 97 === 0).slice(0, 8);
    return index
      .map((e) => {
        const t = e.t.toLowerCase();
        const hay = `${t} ${e.d} ${e.c} ${e.k}`.toLowerCase();
        if (!terms.every((x) => hay.includes(x))) return null;
        return { e, s: terms.reduce((n, x) => n + (t.startsWith(x) ? 4 : t.includes(x) ? 2 : 1), 0) };
      })
      .filter((x): x is { e: SearchEntry; s: number } => !!x)
      .sort((a, b) => b.s - a.s)
      .slice(0, 12)
      .map((x) => x.e);
  }, [q, index]);

  const go = (e: SearchEntry) => {
    setOpen(false);
    setQ("");
    router.push(`/${e.k}/${e.s}`);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search"
        className="flex size-9 items-center justify-center rounded-lg text-dim hover:bg-surface-2 hover:text-fg md:hidden"
      >
        <Search className="size-[18px]" />
      </button>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="hidden h-10 w-full max-w-[420px] items-center gap-2 md:flex rounded-lg border border-line bg-surface px-3 text-sm text-subtle transition hover:border-subtle"
      >
        <Search className="size-4" />
        <span className="flex-1 text-left">Search components, prompts, skills…</span>
        <kbd className="hidden rounded border border-line bg-surface-2 px-1.5 font-mono text-[11px] sm:inline">⌘K</kbd>
      </button>

      {open &&
        createPortal(
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4 pt-[12vh] backdrop-blur-sm" onMouseDown={() => setOpen(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 border-b border-line px-4">
              <Search className="size-4 text-subtle" />
              <input
                ref={input}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setActive(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setOpen(false);
                  else if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActive((a) => Math.min(a + 1, results.length - 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActive((a) => Math.max(a - 1, 0));
                  } else if (e.key === "Enter" && results[active]) go(results[active]);
                }}
                placeholder="Search everything…"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-results"
                aria-activedescendant={results[active] ? `pr-${active}` : undefined}
                className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-subtle"
              />
              <kbd className="rounded border border-line px-1.5 font-mono text-[11px] text-subtle">esc</kbd>
            </div>
            <ul id="palette-results" role="listbox" className="scrollbar-thin max-h-[50vh] overflow-y-auto p-2">
              {!index && <li className="p-6 text-center text-sm text-dim">Loading…</li>}
              {index && results.length === 0 && <li className="p-6 text-center text-sm text-dim">No results for “{q}”.</li>}
              {results.map((e, i) => (
                <li
                  key={`${e.k}/${e.s}`}
                  id={`pr-${i}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(e)}
                  className={cn("flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2", i === active && "bg-surface-2")}
                >
                  <span className="w-20 shrink-0 text-[11px] font-medium uppercase tracking-wide text-subtle">{KIND[e.k]}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">{e.t}</span>
                    <span className="block truncate text-xs text-dim">{e.c} · {e.d}</span>
                  </span>
                  {i === active && <ArrowRight className="size-4 text-subtle" />}
                </li>
              ))}
            </ul>
          </div>
        </div>,
          document.body,
        )}
    </>
  );
}
