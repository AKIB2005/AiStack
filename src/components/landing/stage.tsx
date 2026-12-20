"use client";

import { useEffect, useRef, useState } from "react";
import { LivePreview } from "@/components/live-preview";
import { cn } from "@/lib/utils";

/** A live component demo scaled to fit its box; mounts only when near the viewport. */
export function Stage({ id, className, width = 640, height = 400 }: { id: string; className?: string; width?: number; height?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [scale, setScale] = useState(0.6);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "200px" });
    const ro = new ResizeObserver(([e]) => setScale(Math.min(1, e.contentRect.width / width, e.contentRect.height / height)));
    io.observe(el);
    ro.observe(el);
    return () => {
      io.disconnect();
      ro.disconnect();
    };
  }, [width, height]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden [transform:translateZ(0)]", className)}>
      {near && (
        <div
          className="absolute left-1/2 top-1/2 flex items-center justify-center p-4"
          style={{ width, height, transform: `translate(-50%, -50%) scale(${scale})` }}
        >
          <LivePreview id={id} />
        </div>
      )}
    </div>
  );
}
