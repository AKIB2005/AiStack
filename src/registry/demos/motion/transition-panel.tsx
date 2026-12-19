"use client";

import { useState } from "react";
import { TransitionPanel } from "@/registry/aistack/motion/transition-panel";

const ITEMS = [
  {
    title: "Overview",
    subtitle: "What the project does",
    content: "A small CLI that syncs design tokens from your design tool to CSS variables on every commit.",
  },
  {
    title: "Setup",
    subtitle: "Two minutes to first sync",
    content: "Add a config file, paste a read-only token and run the sync command once. CI handles the rest.",
  },
  {
    title: "Limits",
    subtitle: "Know before you adopt",
    content: "Only color, spacing and type tokens are supported today. Shadows and motion tokens are planned.",
  },
];

export default function TransitionPanelDemo() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="w-full max-w-md">
      <div className="mb-4 flex space-x-2">
        {ITEMS.map((item, index) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`rounded-md px-3 py-1 text-sm font-medium ${
              activeIndex === index ? "bg-accent text-foreground" : "bg-muted text-muted-foreground"
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>
      <div className="overflow-hidden border-t border-border">
        <TransitionPanel
          activeIndex={activeIndex}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          variants={{
            enter: { opacity: 0, y: -50, filter: "blur(4px)" },
            center: { opacity: 1, y: 0, filter: "blur(0px)" },
            exit: { opacity: 0, y: 50, filter: "blur(4px)" },
          }}
        >
          {ITEMS.map((item) => (
            <div key={item.title} className="py-2">
              <h3 className="mb-2 font-medium text-foreground">{item.subtitle}</h3>
              <p className="text-sm text-muted-foreground">{item.content}</p>
            </div>
          ))}
        </TransitionPanel>
      </div>
    </div>
  );
}
