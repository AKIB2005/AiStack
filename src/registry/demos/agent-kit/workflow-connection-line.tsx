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
import { Connection } from "@/registry/aistack/agent-kit/workflow-connection-line";
import { addEdge, type Connection as FlowConnection, useEdgesState, useNodesState } from "@xyflow/react";
import { useCallback } from "react";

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
  { id: "search", type: "step", position: { x: 0, y: 0 }, data: { label: "Web search", description: "Tool", detail: "Drag from the right dot.", status: "source", handles: { target: false, source: true } } },
  { id: "rank", type: "step", position: { x: 360, y: -60 }, data: { label: "Rank results", description: "LLM step", detail: "Drop a connection here.", status: "target", handles: { target: true, source: false } } },
  { id: "cite", type: "step", position: { x: 360, y: 110 }, data: { label: "Cite sources", description: "LLM step", detail: "Or here.", status: "target", handles: { target: true, source: false } } },
];

const nodeTypes = { step: StepNode };
const edgeTypes = { animated: Edge.Animated };

export default function WorkflowConnectionLineDemo() {
  const [nodes, , onNodesChange] = useNodesState<FlowNode>(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState<FlowEdge>([]);
  const onConnect = useCallback(
    (c: FlowConnection) => setEdges((eds) => addEdge({ ...c, type: "animated" }, eds)),
    [setEdges]
  );
  return (
    <div className="h-[340px] w-full max-w-2xl overflow-hidden rounded-lg border">
      <ReactFlowProvider>
        <Canvas
          connectionLineComponent={Connection}
          edgeTypes={edgeTypes}
          edges={edges}
          nodeTypes={nodeTypes}
          nodes={nodes}
          onConnect={onConnect}
          onEdgesChange={onEdgesChange}
          onNodesChange={onNodesChange}
        />
      </ReactFlowProvider>
    </div>
  );
}
