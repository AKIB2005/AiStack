"use client";

import { useActionState, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { unlockAdmin, type UnlockState } from "../pin-actions";

const LENGTH = 4;

/** Four single-digit boxes; submits on its own when the last digit is typed. */
export function PinForm() {
  const [state, action, pending] = useActionState<UnlockState, FormData>(unlockAdmin, null);
  const [digits, setDigits] = useState<string[]>(Array(LENGTH).fill(""));
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const form = useRef<HTMLFormElement>(null);

  const set = (i: number, v: string) => {
    const d = v.replace(/\D/g, "");
    if (d.length > 1) {
      // pasted the whole PIN
      const all = d.slice(0, LENGTH).split("");
      const next = Array.from({ length: LENGTH }, (_, k) => all[k] ?? "");
      setDigits(next);
      if (all.length === LENGTH) requestAnimationFrame(() => form.current?.requestSubmit());
      return;
    }
    const next = [...digits];
    next[i] = d;
    setDigits(next);
    if (d && i < LENGTH - 1) inputs.current[i + 1]?.focus();
    if (d && next.every(Boolean)) requestAnimationFrame(() => form.current?.requestSubmit());
  };

  return (
    <form
      ref={form}
      action={(fd) => {
        action(fd);
        setDigits(Array(LENGTH).fill(""));
        requestAnimationFrame(() => inputs.current[0]?.focus());
      }}
      className="mt-6"
    >
      <input type="hidden" name="pin" value={digits.join("")} />
      <div className="flex justify-center gap-2.5">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              inputs.current[i] = el;
            }}
            value={d}
            onChange={(e) => set(i, e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !d && i > 0) inputs.current[i - 1]?.focus();
            }}
            type="password"
            inputMode="numeric"
            autoComplete="off"
            autoFocus={i === 0}
            maxLength={LENGTH}
            disabled={pending || state?.locked}
            aria-label={`PIN digit ${i + 1}`}
            className={cn(
              "size-14 rounded-xl border bg-bg text-center text-2xl font-bold outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20 disabled:opacity-50",
              state?.error ? "border-red-500/60" : "border-line",
            )}
          />
        ))}
      </div>
      <p role="status" className={cn("mt-4 min-h-5 text-sm", state?.error ? "text-red-600 dark:text-red-400" : "text-dim")}>
        {pending ? "Checking…" : state?.error ?? ""}
      </p>
    </form>
  );
}
