"use client";

import { useRef } from "react";
import { ScrollProgress } from "@/registry/aistack/motion/scroll-progress-bar";

const PARAGRAPHS = [
  "Release notes, week 51. The team shipped a new onboarding flow that cuts setup from eight steps to three.",
  "Search now indexes attachments, so a PDF you uploaded last month shows up next to the thread it belongs to.",
  "Dark mode got a contrast pass: every text color now meets AA on every surface it can appear on.",
  "Exports run in the background. Close the tab and you will get an email when the file is ready.",
  "We removed the legacy API keys page. Existing keys keep working and now live under Settings, Developers.",
  "Keyboard shortcuts are listed in the command menu, and you can rebind any of them.",
  "Thanks to everyone who sent feedback this month. Keep it coming.",
];

export default function ScrollProgressBarDemo() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative w-full max-w-md overflow-hidden rounded-lg border border-border">
      <div className="pointer-events-none absolute top-0 left-0 z-10 w-full">
        <div className="absolute top-0 left-0 h-1 w-full bg-sky-100 dark:bg-sky-950" />
        <ScrollProgress containerRef={containerRef} className="absolute top-0 bg-sky-500" />
      </div>
      <div className="h-[320px] overflow-auto px-6 pt-8 pb-12" ref={containerRef}>
        {PARAGRAPHS.concat(PARAGRAPHS).map((text, i) => (
          <p key={i} className="pb-4 text-sm text-muted-foreground">
            {text}
          </p>
        ))}
      </div>
    </div>
  );
}
