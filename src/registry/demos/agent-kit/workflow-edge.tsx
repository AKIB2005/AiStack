"use client";

import {
  type Edge as FlowEdge,
  type Node as FlowNode,
  type NodeProps,
  ReactFlowProvider,
} from "@xyflow/react";
import { Canvas } from "@/registry/aistack/agent-kit/workflow-canvas";
import { Edge } from "@/registry/aistack/agent-kit/workflow-edge";
import {
  Node,
  NodeContent,
  NodeDescription,
  NodeFooter,
  NodeHeader,
  NodeTitle,
} from "@/registry/aistack/agent-kit/workflow-node";
import { useState } from "react";

type StepData = {
  label: string;
  description: string;
  detail: string;
  status: string;
  handles: { target: boolean; source: boolean };
};

const StepNode = ({ data }: NodeProps<FlowNode<StepData>>) => (
  <Node className="w-56" handles={data.handles}>
    <NodeHeader>
      <NodeTitle className="text-sm">{data.label}</NodeTitle>
      <NodeDescription className="text-xs">{data.description}</NodeDescription>
    </NodeHeader>
    <NodeContent className="text-xs text-muted-foreground">{data.detail}</NodeContent>
    <NodeFooter className="text-[11px] text-muted-foreground">{data.status}</NodeFooter>
  </Node>
);

const nodes: FlowNode<StepData>[] = [
  { id: "a", type: "step", position: { x: 0, y: 60 }, data: { label: "Fetch page", description: "Tool", detail: "Downloads the article.", status: "done", handles: { target: false, source: true } } },
  { id: "b", type: "step", position: { x: 360, y: 60 }, data: { label: "Extract facts", description: "LLM step", detail: "Pulls names, dates and numbers.", status: "waiting", handles: { target: true, source: false } } },
];

const nodeTypes = { step: StepNode };
const edgeTypes = { animated: Edge.Animated, temporary: Edge.Temporary };

export default function WorkflowEdgeDemo() {
  const [type, setType] = useState<"animated" | "temporary">("animated");
  const edges: FlowEdge[] = [{ id: "ab", source: "a", target: "b", type }];
  return (
    <div className="flex w-full max-w-2xl flex-col gap-2">
      <div className="flex gap-2 text-xs">
        {(["animated", "temporary"] as const).map((t) => (
          <button
            className={`rounded-md border px-2.5 py-1 ${type === t ? "bg-foreground text-background" : "hover:bg-accent"}`}
            key={t}
            onClick={() => setType(t)}
            type="button"
          >
            {t === "animated" ? "Active edge" : "Pending edge"}
          </button>
        ))}
      </div>
      <div className="h-[280px] overflow-hidden rounded-lg border">
        <ReactFlowProvider>
          <Canvas edgeTypes={edgeTypes} edges={edges} nodeTypes={nodeTypes} nodes={nodes} />
        </ReactFlowProvider>
      </div>
    </div>
  );
}
