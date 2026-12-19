"use client";

import AnimatedBorderTrail from "@/registry/aistack/anim/border-trail";

export default function BorderTrailDemo() {
  return (
    <AnimatedBorderTrail duration="10s" trailColor="purple" trailSize="sm">
      <div className="max-w-sm text-balance p-4 text-center text-[15px] font-medium text-muted-foreground">
        No longer wasting hours 🕕 looking for the inspiration or trying to
        write everything from scratch 📝.
      </div>
    </AnimatedBorderTrail>
  );
}
