"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/** dev.to's "Relevant / Latest / Top" switcher. Both panels render on the server. */
export function HomeTabs({ tabs }: { tabs: { id: string; label: string; content: React.ReactNode }[] }) {
  const [active, setActive] = useState(tabs[0].id);
  return (
    <div>
      <div role="tablist" aria-label="Feed" className="mb-3 flex gap-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={active === t.id}
            aria-controls={`panel-${t.id}`}
            onClick={() => setActive(t.id)}
            className={cn(
              "rounded-lg px-3 py-2 text-base transition",
              active === t.id ? "bg-surface font-bold text-fg shadow-sm" : "text-muted hover:bg-surface hover:text-accent",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t) => (
        <div key={t.id} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} hidden={active !== t.id}>
          {t.content}
        </div>
      ))}
    </div>
  );
}
