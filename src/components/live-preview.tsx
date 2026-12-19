"use client";

import dynamic from "next/dynamic";

/**
 * Live component demos run in the browser only: they use timers, the current
 * date and layout measurements that make no sense during prerendering, and
 * loading them lazily keeps the demo code out of every page's first load.
 */
export const LivePreview = dynamic(() => import("@/registry/previews").then((m) => m.Preview), {
  ssr: false,
  loading: () => <div className="h-24 w-full max-w-md animate-pulse rounded-xl bg-surface-2" aria-label="Loading preview" />,
});
