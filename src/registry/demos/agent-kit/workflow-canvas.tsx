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
import { Controls } from "@/registry/aistack/agent-kit/workflow-controls";
import { Panel } from "@/registry/aistack/agent-kit/workflow-panel";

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

const initialNodes: FlowNode<StepData>[] = [
  { id: "trigger", type: "step", position: { x: 0, y: 80 }, data: { label: "New ticket", description: "Trigger", detail: "Fires when a support email arrives.", status: "12 runs today", handles: { target: false, source: true } } },
  { id: "classify", type: "step", position: { x: 320, y: 80 }, data: { label: "Classify", description: "LLM step", detail: "Tags intent and urgency.", status: "avg 0.8s", handles: { target: true, source: true } } },
  { id: "reply", type: "step", position: { x: 640, y: 0 }, data: { label: "Draft reply", description: "LLM step", detail: "Writes an answer from the docs.", status: "92% accepted", handles: { target: true, source: false } } },
  { id: "escalate", type: "step", position: { x: 640, y: 200 }, data: { label: "Escalate", description: "Handoff", detail: "Routes to the on-call human.", status: "3 today", handles: { target: true, source: false } } },
];

const initialEdges: FlowEdge[] = [
  { id: "e1", source: "trigger", target: "classify", type: "animated" },
  { id: "e2", source: "classify", target: "reply", type: "animated" },
  { id: "e3", source: "classify", target: "escalate", type: "temporary" },
];

const nodeTypes = { step: StepNode };
const edgeTypes = { animated: Edge.Animated, temporary: Edge.Temporary };

export default function WorkflowCanvasDemo() {
  return (
    <div className="h-[360px] w-full max-w-2xl overflow-hidden rounded-lg border">
      <ReactFlowProvider>
        <Canvas
          defaultEdges={initialEdges}
          defaultNodes={initialNodes}
          edgeTypes={edgeTypes}
          fitViewOptions={{ padding: 0.15 }}
          nodeTypes={nodeTypes}
        >
          <Controls />
          <Panel position="top-left">
            <span className="px-2 text-xs font-medium">Support triage</span>
          </Panel>
        </Canvas>
      </ReactFlowProvider>
    </div>
  );
}
