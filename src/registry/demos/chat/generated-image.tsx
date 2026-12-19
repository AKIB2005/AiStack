"use client";

import { Image } from "@/registry/aistack/chat/generated-image";

// A small generated SVG, base64-encoded the way image models return it.
const base64 =
  "PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxOTIiIGhlaWdodD0iMTkyIiB2aWV3Qm94PSIwIDAgNDggNDgiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iZyIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzdjM2FlZCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2VjNDg5OSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSI0OCIgaGVpZ2h0PSI0OCIgcng9IjEwIiBmaWxsPSJ1cmwoI2cpIi8+PGNpcmNsZSBjeD0iMTYiIGN5PSIyNCIgcj0iNCIgZmlsbD0iI2ZmZiIvPjxjaXJjbGUgY3g9IjI0IiBjeT0iMjQiIHI9IjQiIGZpbGw9IiNmZmYiLz48Y2lyY2xlIGN4PSIzMiIgY3k9IjI0IiByPSI0IiBmaWxsPSIjZmZmIi8+PC9zdmc+";

export default function GeneratedImageDemo() {
  return (
    <div className="flex flex-col items-center gap-3 p-4">
      <Image
        base64={base64}
        mediaType="image/svg+xml"
        alt="Generated chat icon with three dots"
        className="h-32 w-32 rounded-xl"
      />
      <span className="text-xs text-muted-foreground">Rendered from a base64 model output</span>
    </div>
  );
}
