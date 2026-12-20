/* Copyright (c) 2023 shadcn. MIT License. Modified for AiStack. See THIRD_PARTY_NOTICES.md */
"use client";

import { useEffect, useRef, useState } from "react";

import { ChartRadarGridCircleNoLines } from "@/registry/aistack/charts/chart-radar-grid-circle-no-lines";

/** Renders the chart card at 480px wide and scales it down if it is taller than the stage. */
export default function ChartRadarGridCircleNoLinesDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(Math.min(1, 372 / el.offsetHeight)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="flex h-[380px] w-[560px] max-w-full items-center justify-center">
      <div ref={ref} className="w-[480px] shrink-0" style={{ transform: `scale(${scale})` }}>
        <ChartRadarGridCircleNoLines />
      </div>
    </div>
  );
}
