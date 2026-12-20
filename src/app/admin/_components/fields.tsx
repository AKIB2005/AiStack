"use client";

import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export const inputCls =
  "h-9 w-full rounded-lg border border-line bg-bg px-3 text-sm text-fg outline-none transition placeholder:text-subtle focus:border-brand focus:ring-2 focus:ring-brand/20";

export function Field({ label, hint, error, children, className }: { label: string; hint?: ReactNode; error?: string; children: ReactNode; className?: string }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-xs font-semibold text-fg">{label}</span>
      {children}
      {error ? <span className="mt-1 block text-xs text-red-500">{error}</span> : hint ? <span className="mt-1 block text-xs text-dim">{hint}</span> : null}
    </label>
  );
}

export function TextInput(props: ComponentProps<"input">) {
  return <input {...props} className={cn(inputCls, props.className)} />;
}

export function TextArea(props: ComponentProps<"textarea">) {
  return <textarea {...props} className={cn(inputCls, "h-auto min-h-24 py-2 font-mono text-[13px] leading-relaxed", props.className)} />;
}

export function Select({ className, ...props }: ComponentProps<"select">) {
  return <select {...props} className={cn(inputCls, "pr-8", className)} />;
}

export function Toggle({ checked, onChange, label, hint }: { checked: boolean; onChange: (v: boolean) => void; label: string; hint?: string }) {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn("relative mt-0.5 h-5 w-9 shrink-0 rounded-full transition", checked ? "bg-brand" : "bg-line")}
      >
        <span className={cn("absolute top-0.5 size-4 rounded-full bg-white shadow transition", checked ? "left-[18px]" : "left-0.5")} />
      </button>
      <span>
        <span className="block text-sm font-medium">{label}</span>
        {hint && <span className="block text-xs text-dim">{hint}</span>}
      </span>
    </label>
  );
}

export function Btn({ variant = "default", className, ...props }: ComponentProps<"button"> & { variant?: "default" | "primary" | "danger" | "ghost" }) {
  return (
    <button
      type="button"
      {...props}
      className={cn(
        "inline-flex h-9 items-center justify-center gap-1.5 rounded-lg px-3.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" && "bg-brand text-white hover:opacity-90",
        variant === "danger" && "bg-red-600 text-white hover:bg-red-700",
        variant === "default" && "border border-line bg-surface hover:border-brand hover:text-brand",
        variant === "ghost" && "text-dim hover:bg-surface-2 hover:text-fg",
        className,
      )}
    />
  );
}

export function Badge({ tone = "neutral", children }: { tone?: "neutral" | "brand" | "green" | "amber" | "red"; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-1.5 py-0.5 text-[11px] font-semibold",
        tone === "neutral" && "bg-surface-2 text-dim",
        tone === "brand" && "bg-brand-soft text-brand",
        tone === "green" && "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
        tone === "amber" && "bg-amber-500/10 text-amber-600 dark:text-amber-400",
        tone === "red" && "bg-red-500/10 text-red-600 dark:text-red-400",
      )}
    >
      {children}
    </span>
  );
}
