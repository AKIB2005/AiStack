"use client";

import { useEffect } from "react";
import type { Kind } from "@/content/types";

function send(kind: Kind, slug: string, type: "view" | "copy") {
  fetch("/api/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind, slug, type }),
    keepalive: true,
  }).catch(() => {});
}

/** Reports a view of this item, and every copy made on its page, for the admin panel's activity stats. */
export function ItemTracker({ kind, slug }: { kind: Kind; slug: string }) {
  useEffect(() => {
    send(kind, slug, "view");
    const onCopy = () => send(kind, slug, "copy");
    window.addEventListener("aistack:copy", onCopy);
    return () => window.removeEventListener("aistack:copy", onCopy);
  }, [kind, slug]);
  return null;
}
