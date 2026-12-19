"use client";

import AnimatedBadge from "@/registry/aistack/glow/animated-badge";

export function AnimatedBadgeDemo() {
  return (
    <div className="relative" suppressHydrationWarning>
      <AnimatedBadge
        text="Introducing AiStack"
        color="#22d3ee"
        href="/docs/components/animated-badge"
      />
    </div>
  );
}

export default AnimatedBadgeDemo;
