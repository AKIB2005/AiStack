"use client";

import { useEffect, useRef, useState } from "react";

/** A template rendered at desktop width (1280px) and scaled to fit; it scrolls inside like a browser window. */
export function TemplateFrame({ src, title, height = 620 }: { src: string; title: string; height?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.6);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(Math.min(1, e.contentRect.width / 1280)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="relative overflow-hidden bg-white" style={{ height }}>
      <iframe
        src={src}
        title={title}
        loading="lazy"
        sandbox="allow-scripts"
        className="absolute left-0 top-0 origin-top-left border-0"
        style={{ width: 1280, height: height / scale, transform: `scale(${scale})` }}
      />
    </div>
  );
}
