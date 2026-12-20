"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function CopyButton({ value, src, label, className }: { value?: string; src?: string; label?: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async (e) => {
        e.preventDefault();
        e.stopPropagation();
        let text = value ?? "";
        if (value === undefined && src) text = await (await fetch(src)).text();
        await navigator.clipboard.writeText(text);
        // Picked up by ItemTracker on item pages (counts copies in the admin panel).
        window.dispatchEvent(new Event("aistack:copy"));
        setCopied(true);
        setTimeout(() => setCopied(false), 1400);
      }}
      aria-label={label ? `Copy ${label}` : "Copy"}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-dim transition hover:bg-surface-2 hover:text-fg",
        className,
      )}
    >
      {copied ? <Check className="size-3.5 text-emerald-500" /> : <Copy className="size-3.5" />}
      {label && <span>{copied ? "Copied" : label}</span>}
      <span className="sr-only" role="status">{copied ? "Copied to clipboard" : ""}</span>
    </button>
  );
}
