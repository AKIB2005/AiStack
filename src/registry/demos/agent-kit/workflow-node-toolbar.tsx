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
import { Toolbar } from "@/registry/aistack/agent-kit/workflow-node-toolbar";
import { CopyIcon, PlayIcon, Trash2Icon } from "lucide-react";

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

const ToolbarNode = (props: NodeProps<FlowNode<StepData>>) => (
  <>
    <Toolbar isVisible={props.selected || props.data.status === "selected"}>
      <button aria-label="Run" className="rounded p-1 hover:bg-secondary" type="button"><PlayIcon className="size-3.5" /></button>
      <button aria-label="Duplicate" className="rounded p-1 hover:bg-secondary" type="button"><CopyIcon className="size-3.5" /></button>
      <button aria-label="Delete" className="rounded p-1 hover:bg-secondary" type="button"><Trash2Icon className="size-3.5" /></button>
    </Toolbar>
    <StepNode {...props} />
  </>
);

const initialNodes: FlowNode<StepData>[] = [
  { id: "a", type: "tool", position: { x: 0, y: 40 }, data: { label: "Translate", description: "LLM step", detail: "Click a node to show its toolbar.", status: "selected", handles: { target: false, source: true } } },
  { id: "b", type: "tool", position: { x: 340, y: 40 }, data: { label: "Publish", description: "Action", detail: "Posts to the blog.", status: "idle", handles: { target: true, source: false } } },
];
const initialEdges: FlowEdge[] = [{ id: "ab", source: "a", target: "b", type: "animated" }];

const nodeTypes = { tool: ToolbarNode };
const edgeTypes = { animated: Edge.Animated };

export default function WorkflowNodeToolbarDemo() {
  return (
    <div className="h-[300px] w-full max-w-2xl overflow-hidden rounded-lg border">
      <ReactFlowProvider>
        <Canvas defaultEdges={initialEdges} defaultNodes={initialNodes} edgeTypes={edgeTypes} nodeTypes={nodeTypes} />
      </ReactFlowProvider>
    </div>
  );
}
