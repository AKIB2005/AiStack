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
import { NodeAction } from "@/registry/aistack/agent-kit/workflow-node";
import { MoreHorizontalIcon } from "lucide-react";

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

const AnatomyNode = ({ data }: NodeProps<FlowNode<StepData>>) => (
  <Node className="w-64" handles={data.handles}>
    <NodeHeader>
      <NodeTitle className="text-sm">{data.label}</NodeTitle>
      <NodeDescription className="text-xs">{data.description}</NodeDescription>
      <NodeAction>
        <button aria-label="More" className="rounded p-1 hover:bg-background" type="button">
          <MoreHorizontalIcon className="size-4" />
        </button>
      </NodeAction>
    </NodeHeader>
    <NodeContent className="space-y-1 text-xs">
      <div className="flex justify-between"><span className="text-muted-foreground">Model</span><span>fast-small</span></div>
      <div className="flex justify-between"><span className="text-muted-foreground">Temperature</span><span>0.2</span></div>
    </NodeContent>
    <NodeFooter className="text-[11px] text-muted-foreground">{data.status}</NodeFooter>
  </Node>
);

const initialNodes: FlowNode<StepData>[] = [
  { id: "input", type: "step", position: { x: 0, y: 40 }, data: { label: "Webhook", description: "Trigger", detail: "POST /ingest", status: "Listening", handles: { target: false, source: true } } },
  { id: "summarize", type: "anatomy", position: { x: 330, y: 10 }, data: { label: "Summarize", description: "LLM step", detail: "", status: "Last run 2m ago", handles: { target: true, source: false } } },
];

const initialEdges: FlowEdge[] = [{ id: "e1", source: "input", target: "summarize", type: "animated" }];

const nodeTypes = { step: StepNode, anatomy: AnatomyNode };
const edgeTypes = { animated: Edge.Animated };

export default function WorkflowNodeDemo() {
  return (
    <div className="h-[300px] w-full max-w-2xl overflow-hidden rounded-lg border">
      <ReactFlowProvider>
        <Canvas defaultEdges={initialEdges} defaultNodes={initialNodes} edgeTypes={edgeTypes} nodeTypes={nodeTypes} />
      </ReactFlowProvider>
    </div>
  );
}
