"use client";

import Rings from "@/registry/aistack/anim/activity-rings";

export default function ActivityRingsDemo() {
  return (
    <Rings
      size={96}
      gap={4}
      width={20}
      rings={[
        {
          progress: 10,
          trackClassName: "text-rose-600/10",
          progressClassName: "text-rose-600",
        },
        {
          progress: 60,
          trackClassName: "text-lime-500/20",
          progressClassName: "text-lime-500",
        },
        {
          progress: 40,
          trackClassName: "text-teal-400/30",
          progressClassName: "text-teal-400",
        },
      ]}
    />
  );
}
