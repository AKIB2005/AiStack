"use client";

import { useEffect, useRef, useState } from "react";
import type { CardPreview as Preview } from "@/content/card";
import { LivePreview } from "./live-preview";

/**
 * The preview strip at the top of every card, so people can see what an item
 * is before opening it. Live demos and iframes mount only while the card is
 * near the viewport and unmount when it scrolls far away, so long lists stay fast.
 */
export function CardPreview({ slug, preview, htmlBase = "/preview/elements" }: { slug: string; preview: Preview; htmlBase?: string }) {
  if (preview.type === "text") return <TextPreview {...preview} />;
  if (preview.type === "video") return <VideoPreview src={preview.src} poster={preview.poster} />;
  return <VisualPreview slug={slug} kind={preview.type} page={preview.type === "html" && preview.page} htmlBase={htmlBase} />;
}

function useNearViewport<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: "300px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, near] as const;
}

function useDarkMode() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    const update = () => setDark(root.classList.contains("dark"));
    update();
    const obs = new MutationObserver(update);
    obs.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);
  return dark;
}

/** A skill's demo video: plays muted on a loop while the card is on screen; the poster shows until then. */
function VideoPreview({ src, poster }: { src: string; poster?: string }) {
  const [ref, near] = useNearViewport<HTMLDivElement>();
  return (
    <div ref={ref} className="relative z-10 aspect-[16/10] overflow-hidden border-b border-line bg-black">
      {near &&
        (/\.gif$/i.test(src) ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt="Sample animation" className="size-full object-cover" loading="lazy" />
        ) : (
          <video src={src} poster={poster} className="size-full object-cover" autoPlay muted loop playsInline preload="metadata" aria-label="Demo video" />
        ))}
      {!near && poster && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={poster} alt="" className="absolute inset-0 size-full object-cover" loading="lazy" />
      )}
      <span className="absolute bottom-2 left-2 rounded-md bg-black/60 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">Demo video</span>
    </div>
  );
}

/** Demos are designed for roughly 640×400; the card shows them scaled down. */
const STAGE_W = 640;
const STAGE_H = 400;
/** Full-width page sections render at desktop width, then scale down like a screenshot. */
const PAGE_W = 1280;
const PAGE_H = 800;

function VisualPreview({ slug, kind, page, htmlBase }: { slug: string; kind: "live" | "html"; page?: boolean; htmlBase: string }) {
  const [ref, near] = useNearViewport<HTMLDivElement>();
  const [scale, setScale] = useState(0.6);
  const dark = useDarkMode();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / (page ? PAGE_W : STAGE_W))));
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref, page]);

  return (
    <div
      ref={ref}
      className="relative z-10 aspect-[16/10] overflow-hidden border-b border-line bg-background [transform:translateZ(0)]"
      style={{ backgroundImage: "radial-gradient(var(--line) 1px, transparent 1px)", backgroundSize: "16px 16px" }}
    >
      {near &&
        (kind === "html" && page ? (
          <iframe
            title="Preview"
            src={`${htmlBase}/${slug}/${dark ? "dark" : "light"}`}
            sandbox=""
            loading="lazy"
            tabIndex={-1}
            className="absolute left-0 top-0 origin-top-left border-0"
            style={{ width: PAGE_W, height: PAGE_H, transform: `scale(${scale})` }}
          />
        ) : kind === "html" ? (
          <iframe
            title="Preview"
            src={`${htmlBase}/${slug}/${dark ? "dark" : "light"}`}
            sandbox=""
            loading="lazy"
            tabIndex={-1}
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <div
            className="absolute left-1/2 top-1/2 flex items-center justify-center p-6"
            style={{ width: STAGE_W, height: STAGE_H, transform: `translate(-50%, -50%) scale(${scale})` }}
          >
            <LivePreview id={slug} />
          </div>
        ))}
    </div>
  );
}

function TextPreview({ label, body, mono }: { label: string; body: string; mono: boolean }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-surface-2 p-4">
      <div className="mb-2 flex items-center gap-1.5">
        <span className="size-2 rounded-full bg-red-400/70" />
        <span className="size-2 rounded-full bg-amber-400/70" />
        <span className="size-2 rounded-full bg-emerald-400/70" />
        <span className="ml-2 font-mono text-[11px] text-subtle">{label}</span>
      </div>
      <p className={mono ? "whitespace-pre-wrap break-words font-mono text-[12px] leading-relaxed text-dim" : "text-[13px] leading-relaxed text-dim"}>{body}</p>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-surface-2 to-transparent" />
    </div>
  );
}
