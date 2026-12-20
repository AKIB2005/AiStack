"use client";

import { useState } from "react";
import {
  Artifact,
  ArtifactAction,
  ArtifactActions,
  ArtifactClose,
  ArtifactContent,
  ArtifactDescription,
  ArtifactHeader,
  ArtifactTitle,
} from "@/registry/aistack/agent-kit/artifact-panel";
import { CheckIcon, CopyIcon, DownloadIcon, PlayIcon, RefreshCwIcon } from "lucide-react";

const code = `import heapq

def dijkstra(graph, start):
    distances = {node: float("inf") for node in graph}
    distances[start] = 0
    heap = [(0, start)]

    while heap:
        dist, node = heapq.heappop(heap)
        if dist > distances[node]:
            continue
        for neighbor, weight in graph[node].items():
            candidate = dist + weight
            if candidate < distances[neighbor]:
                distances[neighbor] = candidate
                heapq.heappush(heap, (candidate, neighbor))

    return distances`;

export default function ArtifactPanelDemo() {
  const [copied, setCopied] = useState(false);
  const [version, setVersion] = useState(1);
  const [open, setOpen] = useState(true);

  if (!open) {
    return (
      <button
        className="rounded-md border px-3 py-1.5 text-sm hover:bg-accent"
        onClick={() => setOpen(true)}
        type="button"
      >
        Reopen artifact
      </button>
    );
  }

  return (
    <Artifact className="w-full max-w-lg">
      <ArtifactHeader>
        <div>
          <ArtifactTitle>Shortest path (Dijkstra)</ArtifactTitle>
          <ArtifactDescription>Version {version} · updated just now</ArtifactDescription>
        </div>
        <div className="flex items-center gap-1">
          <ArtifactActions>
            <ArtifactAction icon={PlayIcon} label="Run" tooltip="Run code" />
            <ArtifactAction
              icon={copied ? CheckIcon : CopyIcon}
              label="Copy"
              onClick={() => {
                void navigator.clipboard?.writeText(code);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              tooltip="Copy to clipboard"
            />
            <ArtifactAction
              icon={RefreshCwIcon}
              label="Regenerate"
              onClick={() => setVersion((v) => v + 1)}
              tooltip="Regenerate"
            />
            <ArtifactAction icon={DownloadIcon} label="Download" tooltip="Download file" />
          </ArtifactActions>
          <ArtifactClose onClick={() => setOpen(false)} />
        </div>
      </ArtifactHeader>
      <ArtifactContent className="max-h-60 p-0">
        <pre className="p-4 font-mono text-xs leading-relaxed">
          <code>{code}</code>
        </pre>
      </ArtifactContent>
    </Artifact>
  );
}
