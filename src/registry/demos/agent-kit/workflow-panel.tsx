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
import { Panel } from "@/registry/aistack/agent-kit/workflow-panel";
import { useNodesState } from "@xyflow/react";
import { PlusIcon, RotateCcwIcon } from "lucide-react";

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

export default function WorkflowPanelDemo() {
  const [nodes, setNodes, onNodesChange] = useNodesState<FlowNode>(initialNodes);
  const add = () =>
    setNodes((ns) => [
      ...ns,
      {
        id: `note-${ns.length}`,
        type: "step",
        position: { x: 320, y: 260 + (ns.length - 4) * 40 },
        data: { label: `Step ${ns.length + 1}`, description: "New step", detail: "Configure me.", status: "draft", handles: { target: true, source: true } },
      },
    ]);
  return (
    <div className="h-[340px] w-full max-w-2xl overflow-hidden rounded-lg border">
      <ReactFlowProvider>
        <Canvas defaultEdges={initialEdges} edgeTypes={edgeTypes} nodeTypes={nodeTypes} nodes={nodes} onNodesChange={onNodesChange}>
          <Panel className="flex gap-1" position="top-right">
            <button className="flex items-center gap-1 rounded px-2 py-1 text-xs hover:bg-secondary" onClick={add} type="button">
              <PlusIcon className="size-3.5" /> Add step
            </button>
            <button className="flex items-center gap-1 rounded px-2 py-1 text-xs hover:bg-secondary" onClick={() => setNodes(initialNodes)} type="button">
              <RotateCcwIcon className="size-3.5" /> Reset
            </button>
          </Panel>
        </Canvas>
      </ReactFlowProvider>
    </div>
  );
}
