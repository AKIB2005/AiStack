"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Renders a pure HTML/CSS element in a sandboxed iframe, so its styles never
 * leak into the page (or the page's into it). Follows the site's dark mode.
 */
export function HtmlPreview({ html, css, className = "", page }: { html: string; css: string; className?: string; page?: boolean }) {
  const [dark, setDark] = useState(false);
  const ref = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const update = () => setDark(root.classList.contains("dark"));
    update();
    const obs = new MutationObserver(update);
    obs.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);

  const doc = `<!doctype html><html><head><meta charset="utf-8"><style>
html,body{height:100%;margin:0}
body{${page ? "display:block;overflow:auto;" : "display:flex;align-items:center;justify-content:center;overflow:hidden;"}font-family:ui-sans-serif,system-ui,sans-serif;background:${dark ? "#151517" : "#ffffff"};color:${dark ? "#f4f4f5" : "#1c1917"}}
${css}
</style></head><body>${html}</body></html>`;

  return (
    <iframe
      ref={ref}
      title="Element preview"
      srcDoc={doc}
      sandbox=""
      loading="lazy"
      className={`h-full min-h-[220px] w-full rounded-lg border-0 ${className}`}
    />
  );
}
