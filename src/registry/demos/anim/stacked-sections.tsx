"use client";

import { cn } from "@/lib/utils";
import StackedSections from "@/registry/aistack/anim/stacked-sections";

const STACK_OFFSET = 48;

const PAD_X = "px-6 sm:px-7";

const PAD_Y = "py-6 sm:py-7";

const typeDisplay = "font-sans font-semibold tracking-[-0.04em]";

const typeCopy = "font-sans font-medium tracking-[-0.01em]";

const typeBody = "font-sans font-normal tracking-normal";

const paneLight =
  "bg-[#f4f0e8] text-[#1a1a1a] dark:bg-[#1a1a1a] dark:text-[#f4f0e8]";

const paneDark =
  "bg-[#1a1a1a] text-[#f4f0e8] dark:bg-[#f4f0e8] dark:text-[#1a1a1a]";

function Pane({
  label,
  title,
  tone,
}: {
  label: string;
  title: string;
  tone: "light" | "dark";
}) {
  return (
    <section
      className={cn(
        "flex flex-col overflow-hidden rounded-2xl ring-1 ring-black/8 dark:ring-white/10",
        tone === "light" ? paneLight : paneDark,
      )}
    >
      <div
        style={{ height: STACK_OFFSET }}
        className={cn(
          "flex items-center border-b border-current/12 text-[11px] uppercase tracking-[0.22em] opacity-70",
          PAD_X,
          typeCopy,
        )}
      >
        {label}
      </div>
      <div className={cn("flex flex-col gap-2", PAD_X, PAD_Y)}>
        <h2
          className={cn(typeDisplay, "text-2xl tracking-[-0.02em] sm:text-3xl")}
        >
          {title}
        </h2>
        <p
          className={cn("max-w-xs text-sm leading-[1.6] opacity-75", typeBody)}
        >
          Pins here, then the next pane stacks on top.
        </p>
      </div>
    </section>
  );
}

export default function StackedSectionsDemo() {
  return (
    <div
      className={cn(
        "w-full overflow-y-auto text-[#1a1a1a] dark:text-[#f4f0e8]",
      )}
      style={{ height: "min(720px, 100svh)" }}
    >
      <p
        className={cn(
          "py-6 text-center text-[11px] uppercase tracking-[0.22em] text-[#1a1a1a]/50 dark:text-[#f4f0e8]/50",
          typeCopy,
        )}
      >
        Scroll
      </p>
      <div className="w-full px-4">
        <StackedSections
          withDramaEffect
          stackOffset={STACK_OFFSET}
          scrollRunway="min(75vh, 32rem)"
        >
          <Pane label="01" title="First" tone="light" />
          <Pane label="02" title="Second" tone="dark" />
          <Pane label="03" title="Third" tone="light" />
          <Pane label="04" title="Fourth" tone="dark" />
        </StackedSections>
      </div>
      <p
        className={cn(
          "py-6 text-center text-[11px] uppercase tracking-[0.22em] text-[#1a1a1a]/50 dark:text-[#f4f0e8]/50",
          typeCopy,
        )}
      >
        End
      </p>
    </div>
  );
}
