"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";

import { SidePanel } from "@/registry/aistack/studio/side-panel";

export default function SidePanelDemo() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex w-full max-w-xl items-center gap-4 rounded-3xl bg-neutral-950 p-3">
      <SidePanel
        panelOpen={open}
        handlePanelOpen={() => setOpen((o) => !o)}
        renderButton={(toggle) => (
          <button
            type="button"
            onClick={toggle}
            className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-sm text-white hover:bg-white/20"
          >
            {open ? "Close" : "Release notes"}
            <ChevronRight
              className={`size-4 transition-transform ${open ? "rotate-180" : ""}`}
            />
          </button>
        )}
      >
        <div className="space-y-3 p-4 text-sm text-neutral-300">
          <p className="font-semibold text-white">v2.4 is live</p>
          <ul className="list-disc space-y-1 pl-4">
            <li>Streaming answers render 40% faster</li>
            <li>New approval cards for agent tool calls</li>
            <li>Keyboard shortcuts for every action</li>
          </ul>
        </div>
      </SidePanel>
      {!open && (
        <p className="pr-4 text-sm text-neutral-400">
          Open the panel to see what changed this week.
        </p>
      )}
    </div>
  );
}
