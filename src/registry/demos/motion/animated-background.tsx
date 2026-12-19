"use client";

import { Home, PhoneCall, Settings, User } from "lucide-react";
import { AnimatedBackground } from "@/registry/aistack/motion/animated-background";

const TABS = [
  { label: "Home", icon: <Home className="h-5 w-5" /> },
  { label: "Profile", icon: <User className="h-5 w-5" /> },
  { label: "Settings", icon: <Settings className="h-5 w-5" /> },
  { label: "Contact", icon: <PhoneCall className="h-5 w-5" /> },
];

export default function AnimatedBackgroundDemo() {
  return (
    <div className="flex space-x-2 rounded-xl border border-border bg-background p-2">
      <AnimatedBackground
        defaultValue={TABS[0].label}
        className="rounded-lg bg-muted"
        transition={{ type: "spring", bounce: 0.2, duration: 0.3 }}
      >
        {TABS.map((tab) => (
          <button
            key={tab.label}
            data-id={tab.label}
            type="button"
            aria-label={tab.label}
            className="inline-flex h-9 w-9 items-center justify-center text-muted-foreground transition-colors duration-100 focus-visible:outline-2 data-[checked=true]:text-foreground"
          >
            {tab.icon}
          </button>
        ))}
      </AnimatedBackground>
    </div>
  );
}
